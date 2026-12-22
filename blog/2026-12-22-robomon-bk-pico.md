---
slug: robomon-bk-pico
title: "A BK7258 inside PicoCalc and the mystery of the silent speaker"
description: "Tracing two audio paths on RoboMon BK Pico, updating the display and testing a dual-mic voice client."
authors: [peterpan]
tags: [ai, iot]
---

I pressed fire on the PicoCalc. The scene moved, but the speaker on J9 stayed silent. Turning the wheel on the left changed nothing. Drawing the two audio paths side by side finally gave me a useful test.

I documented RoboMon BK Pico from the first soldered board to a Chinese-language XiaoZhi terminal on a stock PicoCalc. If you have a board in hand, open the [developer guide](/docs/projects/2026/bk-pico) and the [40-pin diagram](/docs/projects/2026/bk-pico/pinout).

<!-- truncate -->

## Which speaker does that wheel control?

I wanted to read each click in software. On the [factory schematic](https://github.com/clockworkpi/PicoCalc/blob/master/clockwork_Mainboard_V2.0_Schematic.pdf), SW501 turned out to be a dual analog potentiometer. It changes the level along the carrier audio path. No rotation event reaches the keyboard controller.

| Output | Signal path | Isolated test |
| --- | --- | --- |
| Carrier speakers | GP26/27, carrier wheel and amplifier | Diagnostic F3 / F4 for left and right |
| BK J9 | I²S on P6, P7, P9 and NS4168 enable on P29 | Diagnostic F8 then T, or F3 in XiaoZhi |

Later the phone paired and music was still silent. I listened for two local tones, then checked packet counts, decoded frames and output peaks. Music became audible after adjusting both gain controls. I kept that sequence in the [audio and radio tests](/docs/projects/2026/bk-pico/wireless).

## Another habit from the first board

On USB alone I once measured 5.1 V on input capacitor C30 and 0.1 V on C32. Watching USB enumeration would have missed the charger path. I now start with header pins 40, 39, 38 and 36 before looking at serial output. There was never enough evidence to blame a specific part. Here are the [measurements and sequence](/docs/projects/2026/bk-pico/hardware).

The same habit helped with performance. A separate DOOM test moved from 4.27 to 20.47 FPS during two different play paths. I learned more from two short windows at the same starting position, 20.54 FPS with audio and 20.59 FPS muted. I²S still carried zeroes during mute. The [bench notes](/docs/projects/2026/bk-pico/validation) show exactly what was counted.

## Send only what changes

A 320 × 320 RGB666 update costs 307,200 bytes on the wire. One volume key might change only two digits at bottom right. The XiaoZhi UI compares eight rows at a time against its previous frame. It opens a window around changed columns and sends those pixels with DMA, leaving more time for speech processing.

![Idle screen](/img/bk-pico/idle.png) ![Caption example](/img/bk-pico/subtitle-demo.png)

These previews come from the display code. The first unit showed the idle page and its volume indicator responded to V/B. The caption uses simulated data. My next measurements are false cuts across ten quiet replays and missed interruptions across ten spoken trials in the enclosure. The [dual-mic procedure](/docs/projects/2026/bk-pico/xiaozhi) gives the settings to hold constant.

## Try it

The [GitHub repository](https://github.com/peterpanstechland/RoboMon-BK-Pico) contains the pin and probe tables, board diagnostics, XiaoZhi client and desktop tests. Start with the [build guide](/docs/projects/2026/bk-pico/build) even without hardware. With a factory PicoCalc, read the [carrier and key guide](/docs/projects/2026/bk-pico/picocalc). Get the SDK separately. Game assets, flash images and private design files are excluded.
