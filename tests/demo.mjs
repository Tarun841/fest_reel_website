import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const base = process.env.DEMO_URL || 'http://127.0.0.1:4173/'
  const click = name => page.getByRole('button', { name, exact: true }).click()

  for (const [width, height] of [[320, 568], [390, 844], [430, 932], [844, 390], [1440, 900]]) {
    await page.setViewportSize({ width, height })
    await page.goto(base)
    assert.equal(await page.locator('footer, #reg').count(), 0)
    assert.equal(await page.getByRole('button', { name: /play demo/i }).count(), 0)

    async function checkScene(step) {
      await page.locator(`.step-${step}`).waitFor()
      await page.locator('.scene').evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)))
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
      if (height >= 568) {
        assert(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1),
          `Scene ${step} exceeds the viewport at ${width}×${height}`)
      }
    }

    await checkScene(0)
    await click('Enter the experience')
    await checkScene(1)
    await click('Count me in')
    await checkScene(2)
    assert.equal(await page.locator('#reg').count(), 0)
    await click('Let’s make it memorable')
    assert.equal(await page.locator('#name:invalid').count(), 1)
    await page.getByLabel('YOUR NAME', { exact: true }).fill('Tarun')
    await click('Let’s make it memorable')
    await checkScene(3)
    await page.getByText('THE SPOTLIGHT', { exact: true }).click()
    await click('This is my moment')
    await checkScene(4)
    assert.match(await page.locator('main').innerText(), /Tarun, welcome/)
    assert.match(await page.locator('.pass').innerText(), /THE SPOTLIGHT/)
    await click('Let’s celebrate')
    await checkScene(5)
    const poster = page.locator('.poster-link img')
    await poster.evaluate(img => img.decode())
    const box = await poster.boundingBox()
    assert(box.y >= -1 && Math.abs(box.height - height) <= 1 && Math.abs(box.width - width) <= 1, 'Poster frame covers the viewport')
    assert.equal(await page.getByRole('link', { name: /register for zeitgeist/i }).getAttribute('href'), 'https://zeitgeist2k26.tech')
    assert.equal(await page.locator('.confetti').isVisible(), false)
    await page.getByRole('link', { name: /restart zeitgeist/i }).click()
    await checkScene(0)
    await page.keyboard.press('ArrowRight')
    await checkScene(1)
    assert.equal(await page.evaluate(() => localStorage.length), 0)
  }

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto(base)
  await page.locator('.star-layer i').first().waitFor({ state: 'attached' })
  assert.equal(await page.locator('.star-layer i').first().evaluate(el => getComputedStyle(el).animationName), 'star-drift')
  await page.waitForFunction(() => [...document.querySelectorAll('.star-layer i')].some(star => {
    const box = star.getBoundingClientRect()
    return box.width > 0 && box.y > 0 && box.y < innerHeight && Number(getComputedStyle(star).opacity) > .3
  }))
  await page.setViewportSize({ width: 390, height: 844 })
  await click('Enter the experience')
  await page.locator('.step-1').waitFor()
  const scene = await page.locator('.scene').boundingBox()
  assert(scene.height > 700, 'Mobile scene uses the available viewport height')
  assert.equal(await page.locator('.scene').evaluate(el => getComputedStyle(el).animationName), 'scene-in')
  assert.equal(await page.locator('.scene').evaluate(el => getComputedStyle(el).animationDuration), '0.16s')
  assert.deepEqual(errors, [])
  console.log('PASS: six scenes at five viewport sizes, poster fit, restart, keyboard navigation, and motion preferences.')
} finally {
  await browser.close()
}
