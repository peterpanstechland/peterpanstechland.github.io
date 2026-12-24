---
slug: robomon-bk-pico
title: "A BK7258 inside PicoCalc and the mystery of the silent speaker"
description: "Two speaker paths explained, with a PicoCalc test of XiaoZhi PC2.1, Bluetooth phone audio and dual-mic replay."
authors: [peterpan]
tags: [ai, iot]
---

I pressed fire on the PicoCalc. The scene moved, but the speaker on J9 stayed silent. Turning the wheel on the left changed nothing. Drawing the two audio paths side by side finally gave me a useful test.

I documented RoboMon BK Pico from the first soldered board to XiaoZhi PC2.1 on a stock PicoCalc. I can now press F5 to play phone audio through both built-in speakers, turn the wheel, then go back to the microphones without moving a cable. If you have a board in hand, open the [developer guide](/docs/projects/2026/bk-pico) and the [40-pin diagram](/docs/projects/2026/bk-pico/pinout).

<!-- truncate -->

## Which speaker does that wheel control?

I wanted to read each click in software. On the [factory schematic](https://github.com/clockworkpi/PicoCalc/blob/master/clockwork_Mainboard_V2.0_Schematic.pdf), SW501 turned out to be a dual analog potentiometer. It changes the level along the carrier audio path. No rotation event reaches the keyboard controller.

| Output | Signal path | Isolated test |
| --- | --- | --- |
| Carrier speakers | GP26/27, carrier wheel and amplifier | Diagnostic F3 / F4 for left and right, or XiaoZhi PC2 / PC2.1 F3 for both in order |
| BK J9 | I²S on P6, P7, P9 and NS4168 enable on P29 | Diagnostic F8 then T |

In an earlier test of the board diagnostic, the phone paired and music was still silent. I listened for two local tones, then checked packet counts, decoded frames and output peaks. Music became audible after adjusting both gain controls. I kept that sequence in the [audio and radio tests](/docs/projects/2026/bk-pico/wireless).

## Can a phone and a voice assistant share the speakers? {#pc21}

My phone still sees **RoboMon Audio**. To find out where the sound will come out, I need to know which program is running. The board diagnostic sends Bluetooth audio to J9. [XiaoZhi PC2.1](/docs/projects/2026/bk-pico/xiaozhi#bluetooth) sends it to the PicoCalc speakers. I left J9 empty for this test.

![Pairing screen in PC2.1](/img/bk-pico/xz-pc21-pair.png) ![Playback and frame counters in PC2.1](/img/bk-pico/xz-pc21-playing.png)

*These previews use the firmware renderer and example counters. Here is what happened on the first board.*

1. With the wheel low, I pressed F5 on the home screen and paired my phone within the two-minute window. I played a voice clip. `FRAMES` advanced and I heard the clip through the PicoCalc.
2. I paused the phone, left speaker mode and pressed F2. I spoke for three seconds. I could make out my words in CH1 and again in CH2.
3. I pressed F5 again. Speaker mode reopened without a reboot.

The phone sends SBC over Classic Bluetooth. The firmware mixes the channels down to 16 kHz mono and feeds the same signal to both speakers. F3 still tests left and right separately. The wheel acts on the analog signal. V/B changes digital gain.

Speaker mode pauses Wi-Fi and leaves both mics off. Back in XiaoZhi, F4 opens settings and F9 opens Wi-Fi setup. The BK7258 supports 2.4 GHz Wi-Fi 6. This test covered scanning and local audio. Negotiating an 802.11ax link, activating the service and interrupting a live reply still need a separate test.

**Before flashing**, check the [partition table and recovery procedure](/docs/projects/2026/bk-pico/build#pc21-usb). The [tested revision](https://github.com/peterpanstechland/RoboMon-BK-Pico/commit/4c137268f31bbfdfd2e28ee9b9fec8b0e1c875bb) uses `--bt` and takes 544 KiB from the old OTA staging area. Update this build over USB only. A legacy OTA write could overwrite the application.

## Another habit from the first board

On USB alone I once measured 5.1 V on input capacitor C30 and 0.1 V on C32. Watching USB enumeration would have missed the charger path. I now start with header pins 40, 39, 38 and 36 before looking at serial output. There was never enough evidence to blame a specific part. Here are the [measurements and sequence](/docs/projects/2026/bk-pico/hardware).

The same habit helped with performance. A separate DOOM test moved from 4.27 to 20.47 FPS during two different play paths. I learned more from two short windows at the same starting position, 20.54 FPS with audio and 20.59 FPS muted. I²S still carried zeroes during mute. The [bench notes](/docs/projects/2026/bk-pico/validation) show exactly what was counted.

## Send only what changes

A 320 × 320 RGB666 update costs 307,200 bytes on the wire. One volume key might change only two digits at bottom right. The XiaoZhi UI compares eight rows at a time against its previous frame. It opens a window around changed columns and sends those pixels with DMA, leaving more time for speech processing.

![Idle screen](/img/bk-pico/idle.png) ![Caption example](/img/bk-pico/subtitle-demo.png)

These earlier LCD1 previews come from the display code. The first unit showed the idle page and its volume indicator responded to V/B. The caption uses simulated data. My next measurements are false cuts across ten quiet replays and missed interruptions across ten spoken trials in the enclosure. I’ll keep the wheel position and distance fixed and record the [interruption setting](/docs/projects/2026/bk-pico/xiaozhi#offline) for each run.

## Try it

The [GitHub repository](https://github.com/peterpanstechland/RoboMon-BK-Pico) contains the pin and probe tables, board diagnostics, XiaoZhi client and desktop tests. Start with the [build guide](/docs/projects/2026/bk-pico/build) even without hardware. With a factory PicoCalc, read the [carrier and key guide](/docs/projects/2026/bk-pico/picocalc). Get the SDK separately. Game assets, flash images and private design files are excluded.
