# Spiral motion specification

[Visual QR Codes](https://visualcodes.aleksandra.design/) · Spiral mode · 15 December 2026

**Start with 12 cards per turn and one foreground card every 6.4 seconds.** This matches the opening of the supplied desktop recording. The live browser ran more slowly. The estimates below describe rendered motion, not the original source code.

## Timing the front crossing

Count one card when its center passes the vertical centerline from left to right on the near side. Ignore the smaller cards moving in the opposite direction on the far side. Cards per second measures how quickly the next design arrives, independent of the display frame rate.

| Target from desktop recording | Value |
| --- | ---: |
| Cards per second | about 0.156 |
| Seconds per card | about 6.4 |
| Angular gap | 30° |
| Rotation speed | 4.69°/s |
| Time for 360° at steady speed | 76.8 s |
| Advance per frame at 60 fps | 0.078° |
| Time for 48 designs at one crossing | 307.2 s if uninterrupted |

The last two duration estimates assume constant speed. The recording does not show a complete cycle.

### Evidence from the desktop recording

Frames sampled once per second from the supplied 1920 × 1020 recording. Coordinates here use 433 × 230 thumbnails with the centerline at x = 216.5. The mint card leads and the blue mountain follows.

| Time | Mint center x | Mountain center x |
| ---: | ---: | ---: |
| 0 s | 203 | 138 |
| 1 s | 216 | 146 |
| 2 s | 230 | 154 |
| 4 s | 257 | 174 |
| 6 s | 281 | 198 |
| 7 s | 290 | 210 |
| 8 s | 302 | 226 |

Linear interpolation puts crossings near 1.04 s and 7.41 s. Their difference gives 6.37 s per card, or about 0.157 cards/s. Use 0.15–0.17 as a practical tuning range. This is one adjacent pair. A large change of scene position between 8 and 9 seconds was excluded.

### Live browser cross-check

At 742 × 686 CSS pixels, I measured transformed image rectangles and tracked the repeating peak in width across 12 positions. I counted only the first 60 positions because the next set repeated the same geometry. The peak shifted 0.477 card intervals in 14.04 s and 0.611 in 22.46 s, about 0.034 and 0.027 cards/s respectively. Some readings repeated unchanged. The cause of the slower live rate is unconfirmed. Keep the video target for desktop matching and remeasure on a foreground device before treating either rate as universal.

## Card dimensions and spacing

Widths include the white frame and exclude shadows. Live values are axis-aligned bounds. Slight rotation can add a few pixels. Desktop values are visual estimates scaled from the recording, not CSS measurements.

| Position | Live 742 × 686 CSS px | Recording 1920 px wide, estimated video px |
| --- | ---: | ---: |
| Front | 170–184 | 275–295 |
| Near shoulder | 144–150 | 235–255 |
| Side | 113–119 | 170–205 |
| Far shoulder | 78–95 | 120–155 |
| Rear | 70–74 | 105–120 |

At the live width the front is roughly 2.45 times the rear. Avoid using a single percentage of viewport width across all breakpoints. The largest card is about 24% of the live width and 15% of the recorded desktop width.

### One turn of measured geometry

The following 12 consecutive centers use the top-left of the 742 × 686 viewport as origin. These are simultaneous positions. Reading down the table follows card order, not elapsed time.

| Slot | x | y | Width |
| ---: | ---: | ---: | ---: |
| 0 | 614 | 504 | 145 |
| 1 | 662 | 437 | 114 |
| 2 | 577 | 391 | 93 |
| 3 | 511 | 357 | 79 |
| 4 | 422 | 328 | 72 |
| 5 | 325 | 313 | 72 |
| 6 | 237 | 300 | 80 |
| 7 | 157 | 281 | 94 |
| 8 | 96 | 260 | 116 |
| 9 | 119 | 225 | 147 |
| 10 | 259 | 182 | 175 |
| 11 | 476 | 125 | 176 |

- Front slots 10 and 11 were 217 px apart horizontally, leaving about 42 px between their horizontal edges. Rear slots 4 and 5 were 97 px apart with about 25 px clear.
- The next turn at slot 10 was centered at (241, 656), a 474 px vertical shift. At slot 4 it was (418, 529), a 201 px shift. Perspective changes vertical pitch as well as size.
- In the first live sample 30 centers were inside the viewport and 35 boxes touched it. Across samples about 33–38 boxes intersected the viewport, including clipped and overlapping cards. This count applies only to the measured viewport.
- Near cards pass in front of the headline. Distant cards pass behind it. The path bends at both sides, where overlap is natural.

## Scroll and implementation notes

One downward browser page gesture moved a near card from y = 104 to −142 and a rear card from y = 360 to 253 in about 2.48 s including input latency. Angular phase changed by about 0.24 of a slot. Treat this as a displacement example. Gesture distance, peak speed and the original easing curve were not measured precisely.

The current project uses 0.19 radians/s at idle with 12 slots on desktop, about 0.363 cards/s or 2.76 seconds per card. That is roughly 2.3 times the recorded speed. Its narrow layout uses 10 slots. The following is a proposed desktop adjustment for app.js. It does not change the website by itself.

~~~js
const slots = 12
const step = 2 * Math.PI / slots
const secondsPerCard = 6.4
const idleRadiansPerSecond = step / secondsPerCard
// dt is elapsed milliseconds from requestAnimationFrame
if (!still && !hovering) target += idleRadiansPerSecond * dt / 1000
~~~

Check direction against the centerline test. Reverse the sign if the closest card travels left. Keep scroll displacement separate from idle rotation. Use depth to project card size and vertical spacing together. Preserve the existing reduced-motion option.

## Acceptance test

1. Use a foreground desktop tab with Spiral selected and the pointer off the cards. Wait for the intro to finish.
2. Record at least five front crossings. Divide the time from crossing one to crossing five by four. Aim for 6.0–6.8 seconds per interval.
3. Compare the largest and smallest visible frames at the same viewport. Verify the depth ratio, overlap at the turns and readable gaps through the center.
4. Scroll once, then release. Check that cards continue smoothly, with no sudden reset or jump when a design wraps.
