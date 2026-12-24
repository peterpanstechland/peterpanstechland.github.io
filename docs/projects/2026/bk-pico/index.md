---
title: "RoboMon BK Pico developer guide"
description: "From first power and diagnostics to a dual-mic voice terminal on PicoCalc."
sidebar_position: 1
slug: /projects/2026/bk-pico
---

**RoboMon BK Pico · A9.5 EVT R1** combines a BK7258 module, two microphones, a digital amplifier and a single-cell power path on a 21 × 72 mm board. Two rows of holes follow the Pico header positions. Plug it into a ClockworkPi PicoCalc to reuse the factory keyboard and 320 × 320 panel. The speaker example uses the built-in pair and volume wheel. J9 is available for an external speaker.

**[PicoCalc drivers](/docs/projects/2026/bk-pico/picocalc)** · [Quick start](/docs/projects/2026/bk-pico/picocalc/start) · [Display](/docs/projects/2026/bk-pico/picocalc/display) · [Keys](/docs/projects/2026/bk-pico/picocalc/keyboard) · [Battery](/docs/projects/2026/bk-pico/picocalc/battery) · [Speakers](/docs/projects/2026/bk-pico/picocalc/speakers) · [Mics](/docs/projects/2026/bk-pico/picocalc/microphones)

![Offline home screen](/img/bk-pico/idle.png) ![Caption example](/img/bk-pico/subtitle-demo.png)

These are desktop renders of the LCD1 drawing code. Battery, volume and captions are sample values. The first board displayed the idle panel and responded to V/B. Live captions still need a server test.

## Pick a starting point

| Equipment | Route | What to look for |
| --- | --- | --- |
| Fresh assembly | [First power](/docs/projects/2026/bk-pico/hardware) → [pin diagram](/docs/projects/2026/bk-pico/pinout) | VSYS present, stable 3V3 and boot output |
| Computer only | [SDK and host tests](/docs/projects/2026/bk-pico/build) | Mapping, buses, gauge and 14 UI states pass |
| Factory PicoCalc | [Carrier diagnostics](/docs/projects/2026/bk-pico/picocalc) → [audio and radio](/docs/projects/2026/bk-pico/wireless) | Check color bars, key codes, BAT and the built-in speakers |
| Voice terminal | [XiaoZhi LCD1](/docs/projects/2026/bk-pico/xiaozhi) → [bench checks](/docs/projects/2026/bk-pico/validation) | Start with local playback, then try a controlled server |

## Choose one application

The **speaker example** accepts `ap_cmd spk`. P tests each side, V replays both microphone takes and the wheel adjusts analog volume.

The **diagnostic app** accepts `ap_cmd robo`. It exercises carrier peripherals, Wi-Fi, a BLE status service and a Classic Bluetooth speaker. **XiaoZhi LCD1** accepts `ap_cmd xz`. It reuses the buses and audio code, disables Bluetooth on the application CPU and adds a Chinese UI, dual-mic capture and voice sessions. Build them separately. Keep a restorable backup before switching.

Use one supply for initial tests. Check orientation, header height, antenna clearance and tail length first. The shared hole pattern does not establish enclosure, electrical or binary compatibility with a Raspberry Pi Pico.

## Downloads

[Source](https://github.com/peterpanstechland/RoboMon-BK-Pico) · [Header CSV](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/hardware/Pinout.csv) · [Probe CSV](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/hardware/TestPoints.csv) · [Module pad map](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/firmware/picocalc_bk7258/Module.csv)

Evidence covers one engineering sample. Battery qualification, thermals, production repeatability, enclosed acoustics and live conversations remain open. Obtain the SDK separately. Our software uses [MIT](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/LICENSE). See the [OFL notice](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/firmware/xiaozhi_bk7258/FONT-LICENSE.txt) for the font.

## Chapters

- [01 · Hardware and first power](/docs/projects/2026/bk-pico/hardware) · Trace the power path and identify the battery, carrier supply and speaker connections.
- [02 · 40 pins and 11 test points](/docs/projects/2026/bk-pico/pinout) · Cross-reference physical pins, Pico names, BK GPIOs and probe coordinates.
- [03 · Build, flash and recover](/docs/projects/2026/bk-pico/build) · Pin the SDK, run host tests, distinguish full and application images and verify readback.
- [04 · PicoCalc](/docs/projects/2026/bk-pico/picocalc) · Check SPI and I²C with color bars and key events, then test storage and audio.
- [05 · Audio, Bluetooth and Wi-Fi](/docs/projects/2026/bk-pico/wireless) · Follow the signal from a local tone to phone audio, read GATT status and test Wi-Fi.
- [06 · XiaoZhi LCD1 and barge-in](/docs/projects/2026/bk-pico/xiaozhi) · Exercise offline playback, captions, echo cancellation, speech gating and the LAN protocol.
- [07 · Bench notes and troubleshooting](/docs/projects/2026/bk-pico/validation) · First-board power faults, display measurements, audio clocks and a retest checklist.
