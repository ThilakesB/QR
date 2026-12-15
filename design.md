# Visual QR Codes – design and motion audit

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
