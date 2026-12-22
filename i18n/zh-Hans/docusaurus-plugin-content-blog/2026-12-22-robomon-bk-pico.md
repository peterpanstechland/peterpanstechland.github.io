---
slug: robomon-bk-pico
title: "给 PicoCalc 换上 BK7258，为什么音量滚轮管不到我的喇叭？"
description: "RoboMon BK Pico 首件开发记录，沿着两条声音路径排查无声、优化屏幕并接入双麦小智。"
authors: [peterpan]
tags: [ai, iot]
---

在 PicoCalc 上按下开火键，画面动了，J9 上的喇叭却一点声音都没有。转了几次左侧滚轮也没用。直到把手上的两条音频路径画在一起，我才知道该从哪里查。

这次把 RoboMon BK Pico 从第一块焊好的样机、原厂 PicoCalc 底板适配，一直整理到能显示中文的小智终端。想边看边接线，可以先打开[中文版开发指南](/zh-Hans/docs/projects/2026/bk-pico)和[四十针引脚图](/zh-Hans/docs/projects/2026/bk-pico/pinout)。

<!-- truncate -->

## 滚轮到底在调谁

我原本想给滚轮写个驱动，读出每一格的变化。翻开 [ClockworkPi 的原厂原理图](https://github.com/clockworkpi/PicoCalc/blob/master/clockwork_Mainboard_V2.0_Schematic.pdf)，答案就在 SW501。它是双联模拟电位器，转动时改变底板音频通路的信号幅度。键盘控制器不会收到旋转事件。

| 听声音的位置 | 信号经过哪里 | 怎样单独测试 |
| --- | --- | --- |
| PicoCalc 自带喇叭 | GP26/27、底板滚轮和功放 | 自检程序 F3 / F4 分别试左右 |
| BK 板 J9 | P6、P7、P9 的 I²S，P29 使能 NS4168 | 自检程序 F8 再按 T，小智按 F3 |

后来，手机已经配对，音乐也一度听不见。我先听两声本地短音，然后查音频包数、解码帧和输出峰值。等到两端音量都调到合适的范围，音乐才从 J9 出来。这个顺序现在留在了[无线和音频测试](/zh-Hans/docs/projects/2026/bk-pico/wireless)里。

## 第一块板教我的另一个习惯

最早只插 USB，输入电容 C30 上有 5.1 V，输出电容 C32 上却只有 0.1 V。如果只盯着 USB 有没有枚举，就会漏掉充电电源路径。现在我的第一轮检查固定从 40、39、38 和 36 这几个排针开始，然后才看串口。那次故障最后没有足够证据锁定某一颗元件，所以我保留了[读数和排查顺序](/zh-Hans/docs/projects/2026/bk-pico/hardware)。

同样的习惯也用在性能测试上。一次独立的 DOOM 实验里，第一关从早期实玩约 4.27 FPS 到后来的 20.47 FPS。两次走的路线不同。更有意思的是同一个起点，开声音约 20.54 FPS，静音约 20.59 FPS。当时静音仍在向 I²S 发零值。要看这两个数字能说明什么，可以看[逐帧统计方法](/zh-Hans/docs/projects/2026/bk-pico/validation)。

## 让屏幕只发变化的部分

320 × 320 的 RGB666 画面，线上传完整一帧要 307,200 字节。按一下音量键，实际变化的可能只有右下角两个数字。小智界面把画面按每 8 行分组，与上一帧比较，只给变化过的区间开窗口，再交给 DMA 发送。这样就能给语音处理多留一点时间。

![小智待机画面](/img/bk-pico/idle.png) ![字幕绘制样例](/img/bk-pico/subtitle-demo.png)

这是同一套绘图代码生成的预览。首件上已经看到待机页面，按 V 和 B 能看到音量变化。字幕图来自模拟数据。接下来最想量的是，装进外壳后，安静回放十次会误切几次，真人插话十次又会漏掉几次。[双麦实验步骤](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi)写了怎样固定条件和记录结果。

## 从哪里开始复现

[GitHub 仓库](https://github.com/peterpanstechland/RoboMon-BK-Pico)里有引脚与测试点表、板级自检、小智客户端和主机测试。手里没板也能先按[构建指南](/zh-Hans/docs/projects/2026/bk-pico/build)跑一遍。已经有原厂 PicoCalc 的话，先看[底板安装和按键表](/zh-Hans/docs/projects/2026/bk-pico/picocalc)。第三方 SDK 单独获取，游戏资源、固件镜像和私有设计工程都没有放进仓库。
