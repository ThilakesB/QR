# Visual QR Codes — Blue Print, edition 01

The gallery is a collection of 48 moving prints. The studio is a quiet work surface. A selected print opens like a cream event ticket. Keep the existing spiral motion intact.

## Reference decisions

| Supplied reference | Detail carried into the design |
| --- | --- |
| ただ、無念な.webp | Cobalt strips, tight typography and a pale modular grid |
| Do not disturb.webp | Grayscale artwork, a blue focal point and generous paper margins |
| X.webp | Black cutouts, editorial serif lettering and small registration details |
| download (9).webp | Blue flowers, fine grid lines, a barcode and a numbered series |
| download (8).webp | Cream ticket, blue frame, star, perforation and an isolated QR print |

The originals guide the composition. The site draws its artwork locally and includes no reference files. Keep the artwork inside the code area and the white scanning margin clear.

## Visual system

- Paper #f4f5f0, ink #141415, cobalt #1845ff, ticket #fff6d8.
- Use tight Arial for the headline, italic Georgia for the last word and ticket title, and monospace for tools and numbering.
- Keep the headline on one line. Draw a loose double underline under “art.” Hide the vertical labels at 800 px and below.
- The series combines mountains, flowers and concentric circles. Alternate grayscale and cobalt, with a numbered paper strip, halftone dots and a four-point star.
- In the studio keep the QR on white. Put the form on cool gray paper and use cobalt for selected actions. Preserve the existing export sizes and mobile tabs.

## Motion cues

| Trigger | Choreography |
| --- | --- |
| Select a print | The ticket image rises 30 px over 470 ms. Caption and actions follow at 45 ms intervals. |
| Make yours | A thick cobalt SVG stroke covers the viewport in 520 ms. Switch pages under the ink, then erase the stroke over 550 ms. |
| Make one like this | Lift the gallery by 40% of viewport height over 310 ms. Expand a rounded clip into the studio over 620 ms. |
| Studio entry | Preview, form and download tools rise after 65, 130 and 210 ms respectively. |
| Return to gallery | Fade the studio for 390 ms under a soft ink gradient. Sweep the gradient away over 500 ms. |

Use cubic-bezier(.2,.78,.19,1). Cancel stale transitions on rapid navigation. With reduced motion, switch views immediately. A direct #studio visit skips the transition.

## Protected behavior

Keep the layout and motion logic in app.js from the grid creation onward unchanged. See [spiral.md](spiral.md) for measurements. Preserve the 12 positions per turn, 6.4-second nominal interval, depth, winding direction, automatic rotation, touch, wheel, keyboard and Orbit. The transition layer must never modify a moving card transform.

## Release checks

Check the gallery at wide and narrow widths, open a print, remix, return, start a blank design, test browser Back and reduced motion. Check that no overlay blocks clicks after navigation. Scan exported PNGs on physical devices before printing.

---
### Earlier audit, retained for comparison

#### Initial motion study

Compared https://visualcodes.aleksandra.design/ at 742 × 684 with https://thilakesb.github.io/QR/ at 1280 × 720 and the supplied desktop recording. Sizes below are visual estimates. Animation curves are implementation choices.

| Area | Reference | Previous QR site | Revision |
| --- | --- | --- | --- |
| Spiral | A winding ribbon of white cards. At tablet width front cards are about 170 px wide, distant cards about 70 px. | 48 cards, 16 per turn, only 35% viewport height between turns. Three heavy rows hid the headline. | Spread turns vertically, reduce simultaneous cards, fade the rear and leave the middle clear at rest. |
| Orbit | A near-spherical cloud with small faded cards behind larger ones. | All 48 cards shared one ellipse. | Distribute points over a rotating sphere. Keep a clear band for the title. |
| Typography | Tight black sans headline, small uppercase mono labels, active underline. Mode switch moves down on tablet. | White active pill, labels competed with cards. | Move switch to bottom on narrow screens and reserve space for navigation. |
| Studio | 29 × 29 example. Black corner markers with separated small dots and lighter subject. Three tabs under the tablet preview. | Solid modules without an image, up to 84% width over a photo. | Keep matrix size and functional markers. Reduce data dot width, offer full protection, add compact tabs. |
| Detail | Soft blurred gallery behind a centered card, caption, counter and remix action. | Plain dialog with immediate entry. | Ease in the card and pause background motion. |

## Motion

The reference briefly gathers cards before Orbit settles. This version blends positions directly to avoid a dense pile. Wheel, swipe and arrow keys change phase. Smooth time-based interpolation prevents jumps on fast screens. Foreground cards travel faster across the center than the edges. Reduced motion disables drift and switches layouts immediately.

## Differences and limits

The reference uses illustrated works and a scrambling headline. This edition keeps original procedural artwork and a stable title for readability. Small dots can reduce scanner reliability. Check exported images at intended size on multiple cameras. Use maximum scan protection for difficult images.
