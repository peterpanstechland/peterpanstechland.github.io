---
title: "RoboMon BK Pico 开发指南"
description: "从首件上电、板级自检到 PicoCalc 上的小智 PC2.1 双麦终端和蓝牙音箱。"
sidebar_position: 1
slug: /projects/2026/bk-pico
---

**RoboMon BK Pico · A9.5 EVT R1** 把一块 BK7258 模组、双麦克风、数字功放和单节锂电电源放在 21 × 72 mm 的板上。两排通孔沿用 Pico 的位置。装进 ClockworkPi PicoCalc 后，可以直接用原装键盘和 320 × 320 屏，还能用底板的两只喇叭和音量轮。J9 供外接喇叭使用。

**[PicoCalc 驱动中心](/zh-Hans/docs/projects/2026/bk-pico/picocalc)**　[快速构建](/zh-Hans/docs/projects/2026/bk-pico/picocalc/start) · [屏幕](/zh-Hans/docs/projects/2026/bk-pico/picocalc/display) · [键盘](/zh-Hans/docs/projects/2026/bk-pico/picocalc/keyboard) · [电量](/zh-Hans/docs/projects/2026/bk-pico/picocalc/battery) · [内置喇叭](/zh-Hans/docs/projects/2026/bk-pico/picocalc/speakers) · [双麦](/zh-Hans/docs/projects/2026/bk-pico/picocalc/microphones)

**[小智 PC2.1](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi)** · 主页按 F5，让手机声音从两只内置喇叭播放。按 Esc 返回，再按 F2 回听双麦。此模式需要[只用 USB 更新的扩展版](/zh-Hans/docs/projects/2026/bk-pico/build#pc21-usb)。

![小智离线待机](/img/bk-pico/xz-pc2-home.png) ![小智设置](/img/bk-pico/xz-pc2-settings.png)

PC2 主机渲染图，电量、音量等数值为示例。F2 回听双麦，F3 试内置喇叭，F4 设置，F9 配网。

## 先选一条路线

| 手边有什么 | 从哪里开始 | 验收信号 |
| --- | --- | --- |
| 一块刚焊好的板 | [断电检查和单板上电](/zh-Hans/docs/projects/2026/bk-pico/hardware) → [引脚图](/zh-Hans/docs/projects/2026/bk-pico/pinout) | VSYS 有电，3V3 正常，有启动日志 |
| 电脑，还没拿到板 | [源码、SDK 与主机测试](/zh-Hans/docs/projects/2026/bk-pico/build) | 引脚、总线、电量计和 14 个界面状态测试通过 |
| 一套原厂 PicoCalc | [底板自检](/zh-Hans/docs/projects/2026/bk-pico/picocalc) → [无线和音频](/zh-Hans/docs/projects/2026/bk-pico/wireless) | 彩条、键码、BAT 和底板左右喇叭 |
| 想做语音终端 | [小智 PC2 / PC2.1](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi) → [验证和排障](/zh-Hans/docs/projects/2026/bk-pico/validation) | 先做离线录放，再接自己的服务测试打断 |

## 如何选择应用

**内置喇叭示例**使用 `ap_cmd spk`。按 P 试音、V 双麦回听，滚轮实时调音量。

**板级自检**使用 `ap_cmd robo`，可测底板、Wi-Fi、BLE 和接在 J9 的蓝牙音箱。

**小智**使用 `ap_cmd xz`，支持中文界面、双麦采集、内置喇叭和语音会话。PC2 保留原分区。PC2.1 通过 `--bt` 构建，扩大应用分区后可用 F5 切换蓝牙音箱。各应用独立构建，切换前先保留能恢复的备份。

首次上电只用一处供电。安装前核对 USB-C 朝向、排针高度、天线净空和板尾长度。相同孔距不能保证适配原 Pico 外壳、所有电气功能或固件。

## 资料入口

[源码仓库](https://github.com/peterpanstechland/RoboMon-BK-Pico) · [40 针 CSV](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/hardware/Pinout.csv) · [测试点 CSV](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/hardware/TestPoints.csv) · [模组焊盘表](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/firmware/picocalc_bk7258/Module.csv)

这份记录覆盖一块工程样机。电池充放电、安全和温升、量产一致性、带壳声学与在线对话仍需验证。公开范围包括自研程序及对照表，第三方 SDK 需单独取得。自研代码按 [MIT](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/LICENSE) 发布，字体见 [OFL](https://github.com/peterpanstechland/RoboMon-BK-Pico/blob/main/firmware/xiaozhi_bk7258/FONT-LICENSE.txt)。

## 章节目录

- [01 · 首次上电和硬件](/zh-Hans/docs/projects/2026/bk-pico/hardware) · 沿电源路径定位测点，区分板载电池、底板供电与喇叭输出。
- [02 · 40 针和 11 个测试点](/zh-Hans/docs/projects/2026/bk-pico/pinout) · 核对物理脚号、Pico 标记和 BK GPIO，按探测面查找测试点。
- [03 · 构建、下载与恢复](/zh-Hans/docs/projects/2026/bk-pico/build) · 固定 SDK 版本，运行主机测试，区分完整包与应用分区，并验证读回。
- [04 · PicoCalc](/zh-Hans/docs/projects/2026/bk-pico/picocalc) · 用彩条与按键事件检验 SPI 和 I²C，排查背光、存储与滚轮。
- [05 · 板载音频、蓝牙和 Wi-Fi](/zh-Hans/docs/projects/2026/bk-pico/wireless) · 从一声测试音到手机音乐，读取 BLE 状态并逐步验证网络。
- [06 · 小智 PC2.1 与蓝牙音箱](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi) · 双麦回听、F5 蓝牙音箱、内置喇叭、音量与背光设置、2.4 GHz 配网和语音会话。
- [07 · 实测记录和排障](/zh-Hans/docs/projects/2026/bk-pico/validation) · 首件的供电故障、显示性能、音频时钟与复测清单。
