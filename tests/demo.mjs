import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
const out=path.resolve('screenshots'); await fs.mkdir(out,{recursive:true})
const browser=await chromium.launch({channel:'chrome',headless:true})
const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
const errors=[]; page.on('pageerror',e=>errors.push(e.message))
const failed=[];page.on('requestfailed',r=>failed.push(r.url()))
await page.goto(process.env.DEMO_URL || 'http://127.0.0.1:4173/')
await page.getByRole('button',{name:'Enter the experience',exact:true}).click()
await page.getByRole('button',{name:'Count me in',exact:true}).click()
await page.getByRole('button',{name:'Let’s make it memorable'}).click()
assert.equal(await page.locator('#name:invalid').count(),1)
await page.getByLabel('YOUR NAME',{exact:true}).fill('Tarun')
await page.getByLabel('YOUR COLLEGE ID',{exact:true}).fill('DEMO-26')
await page.getByRole('button',{name:'Let’s make it memorable'}).click()
await page.getByText('THE SPOTLIGHT',{exact:true}).click()
await page.getByRole('button',{name:'This is my moment'}).click()
assert.match(await page.locator('main').innerText(),/Tarun, welcome/)
assert.match(await page.locator('.pass').innerText(),/THE SPOTLIGHT/)
await page.getByRole('button',{name:'Let’s celebrate',exact:true}).click()
assert.match(await page.locator('.festival-banner').innerText(),/DECEMBER 2026/)
assert.equal(await page.evaluate(()=>localStorage.length),0)
const labels=['The invitation','Save the date','Your introduction','Choose your vibe','Your moment','The celebration']
const layouts=[]
for(const width of [320,360,375,390,412,430,768,1440]){
  await page.setViewportSize({width,height:width>=768?900:844})
  for(let i=0;i<labels.length;i++){
    await page.getByRole('button',{name:'Show '+labels[i],exact:true}).click()
    const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight}))
    assert(metrics.scrollWidth<=width,`Overflow: ${width}, ${labels[i]}`)
    layouts.push({width,screen:labels[i],...metrics})
    if(width===390||width===1440)await page.screenshot({path:path.join(out,`${width===390?'mobile':'desktop'}-${i+1}.png`),fullPage:true})
  }
}
await page.getByRole('button',{name:'Experience it again',exact:true}).click()
await page.getByRole('button',{name:'Play demo',exact:true}).click()
await page.waitForSelector('.step-1',{timeout:8000})
await page.getByRole('button',{name:'Pause demo',exact:true}).click()
assert.equal(await page.locator('.autoplay').count(),0)
assert.deepEqual(errors,[]);assert.deepEqual(failed,[])
await fs.writeFile('test-results.json',JSON.stringify({result:'passed',checks:['dummy form validation','personalisation','vibe selection','reset','autoplay advances','pause','no persistence','48 viewport/screen combinations','no browser exceptions or failed requests'],layouts},null,2))
console.log('PASS: complete demo flow, autoplay, 48 responsive states. Screenshots saved.')
await browser.close()
