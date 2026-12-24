---
title: "RoboMon BK Pico developer guide"
description: "Build and test RoboMon BK Pico, from board bring-up to XiaoZhi PC2.1 and Bluetooth audio on PicoCalc."
sidebar_position: 1
slug: /projects/2026/bk-pico
---

**RoboMon BK Pico · A9.5 EVT R1** combines a BK7258 module, two microphones, a digital amplifier and a single-cell power path on a 21 × 72 mm board. Two rows of holes follow the Pico header positions. Plug it into a ClockworkPi PicoCalc to reuse the factory keyboard and 320 × 320 panel. The speaker example uses the built-in pair and volume wheel. J9 is available for an external speaker.

**[PicoCalc drivers](/docs/projects/2026/bk-pico/picocalc)** · [Quick start](/docs/projects/2026/bk-pico/picocalc/start) · [Display](/docs/projects/2026/bk-pico/picocalc/display) · [Keys](/docs/projects/2026/bk-pico/picocalc/keyboard) · [Battery](/docs/projects/2026/bk-pico/picocalc/battery) · [Speakers](/docs/projects/2026/bk-pico/picocalc/speakers) · [Mics](/docs/projects/2026/bk-pico/picocalc/microphones)

**[XiaoZhi PC2.1](/docs/projects/2026/bk-pico/xiaozhi)** · From the home screen press F5 to play phone audio through both speakers. Exit with Esc and press F2 to check both microphones. Use the [USB-only build](/docs/projects/2026/bk-pico/build#pc21-usb) for this mode.

![Offline home screen](/img/bk-pico/xz-pc2-home.png) ![Settings example](/img/bk-pico/xz-pc2-settings.png)

PC2 desktop renders use sample values. F2 replays both microphones, F3 tests carrier speakers, F4 opens settings and F9 opens Wi-Fi setup.

## Pick a starting point

| Equipment | Route | What to look for |
| --- | --- | --- |
| Fresh assembly | [First power](/docs/projects/2026/bk-pico/hardware) → [pin diagram](/docs/projects/2026/bk-pico/pinout) | VSYS present, stable 3V3 and boot output |
| Computer only | [SDK and host tests](/docs/projects/2026/bk-pico/build) | Mapping, buses, gauge and 14 UI states pass |
| Factory PicoCalc | [Carrier diagnostics](/docs/projects/2026/bk-pico/picocalc) → [audio and radio](/docs/projects/2026/bk-pico/wireless) | Check color bars, key codes, BAT and the built-in speakers |
| Voice terminal | [XiaoZhi PC2 / PC2.1](/docs/projects/2026/bk-pico/xiaozhi) → [bench checks](/docs/projects/2026/bk-pico/validation) | Start with local playback, then try a controlled server |

## Choose one application

The **speaker example** accepts `ap_cmd spk`. P tests each side, V replays both microphone takes and the wheel adjusts analog volume.

The **diagnostic app** (`ap_cmd robo`) covers the carrier, Wi-Fi, BLE and a Bluetooth speaker on J9.

**XiaoZhi** (`ap_cmd xz`) uses the built-in speakers and both microphones. PC2 retains the original layout. PC2.1 adds Bluetooth playback on F5 with `--bt` and an extended application partition. Build each application separately and keep a restorable backup.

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
- [06 · XiaoZhi PC2.1 and Bluetooth audio](/docs/projects/2026/bk-pico/xiaozhi) · Test both mics, play phone audio on the built-in speakers, adjust settings and set up 2.4 GHz Wi-Fi.
- [07 · Bench notes and troubleshooting](/docs/projects/2026/bk-pico/validation) · First-board power faults, display measurements, audio clocks and a retest checklist.
