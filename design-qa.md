# Demo visual and functional QA

final result: passed

Scope: a lightweight promotional frontend inspired by the supplied mobile screenshots, with Zeitgeist content and assets. It is not a pixel-perfect clone of the other college's registration site.

## Evidence

- Source: five mobile reel screenshots attached in chat (720 × 1600, including Instagram and an angled physical phone). Their usable website viewport is perspective-distorted, so exact pixel alignment is not meaningful.
- Implementation: `screenshots/mobile-1.png` through `mobile-5.png` at a 390 × 844 CSS viewport, and `desktop-1.png` through `desktop-5.png` at 1440 × 900. Browser screenshots are at device scale 1.
- State: invitation, date, populated dummy form, vibe selection, final personalised pass.
- Interactive browser inspection confirmed the form and personalised Spotlight pass, with no console errors.

## Visual review

The dark cosmic setting, purple-to-cyan display type, magenta/purple actions, centered composition and one-task-per-screen flow follow the supplied reference. Space Grotesk provides similar compact, heavy display typography. The original Zeitgeist shield and ribbon replace the unrelated college's artwork. Dates, location and event names are grounded in the supplied Zeitgeist sources. The dummy flow is labelled and makes no actual registration claim.

Spacing, image sharpness, text wrapping, controls and visual hierarchy were checked in rendered screenshots. The final-screen layout initially exceeded the portrait recording height; emblem and card spacing were reduced and the title simplified, followed by a rebuild and recapture. No horizontal overflow appeared in any of the 40 viewport/screen combinations.

Intentional differences: no meal choice, college-fresher copy, real registration backend, persistent data, full event catalogue, or deployment. The reference's emojis are replaced by consistent Lucide icons. The 3D appearance is a CSS perspective animation of the supplied brand asset, avoiding a large WebGL runtime for this demo.

## Remaining limits

Very short windows or an open mobile keyboard may scroll. Browser rendering was checked; recording quality and performance on the user's physical phone have not been measured. Desktop leaves generous negative space because portrait recording is the primary use.
