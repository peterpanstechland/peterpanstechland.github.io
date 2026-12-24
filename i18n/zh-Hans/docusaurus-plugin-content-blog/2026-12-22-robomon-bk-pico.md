---
slug: robomon-bk-pico
title: "给 PicoCalc 换上 BK7258，为什么音量滚轮管不到我的喇叭？"
description: "从 J9 无声到小智 PC2.1，用 PicoCalc 内置喇叭测试蓝牙音箱、音量滚轮和双麦回听。"
authors: [peterpan]
tags: [ai, iot]
---

在 PicoCalc 上按下开火键，画面动了，J9 上的喇叭却一点声音都没有。转了几次左侧滚轮也没用。直到把手上的两条音频路径画在一起，我才知道该从哪里查。

这次把 RoboMon BK Pico 从第一块焊好的样机一路写到跑在原厂 PicoCalc 上的小智 PC2.1。现在按 F5 能把手机声音送到两只内置喇叭，转动滚轮就能调音量，退出后还能直接回听板上的两颗麦克风。想边看边接线，可以先打开[中文版开发指南](/zh-Hans/docs/projects/2026/bk-pico)和[四十针引脚图](/zh-Hans/docs/projects/2026/bk-pico/pinout)。

<!-- truncate -->

## 滚轮到底在调谁

我原本想给滚轮写个驱动，读出每一格的变化。翻开 [ClockworkPi 的原厂原理图](https://github.com/clockworkpi/PicoCalc/blob/master/clockwork_Mainboard_V2.0_Schematic.pdf)，答案就在 SW501。它是双联模拟电位器，转动时改变底板音频通路的信号幅度。键盘控制器不会收到旋转事件。

| 听声音的位置 | 信号经过哪里 | 怎样单独测试 |
| --- | --- | --- |
| PicoCalc 自带喇叭 | GP26/27、底板滚轮和功放 | 自检程序 F3 / F4 分别试左右，小智 PC2 和 PC2.1 按 F3 依次试左右 |
| BK 板 J9 | P6、P7、P9 的 I²S，P29 使能 NS4168 | 自检程序 F8 再按 T |

早期用板级自检时，手机已经配对，音乐也一度听不见。我先听两声本地短音，然后查音频包数、解码帧和输出峰值。等到两端音量都调到合适的范围，音乐才从 J9 出来。这个顺序现在留在了[无线和音频测试](/zh-Hans/docs/projects/2026/bk-pico/wireless)里。

## 能让手机和小智共用这两只喇叭吗？ {#pc21}

手机上搜到的名字还是 **RoboMon Audio**。同一个名字，跑板级自检时声音从 J9 出来，换成[小智 PC2.1](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi#bluetooth) 就从 PicoCalc 里出来。这次我把 J9 留空，试了一个来回。

![PC2.1 等待手机配对](/img/bk-pico/xz-pc21-pair.png) ![PC2.1 播放和解码帧数](/img/bk-pico/xz-pc21-playing.png)

*这两张图由固件绘图代码生成，计数是示例值。下面是首件上的实际操作和听感。*

1. 把滚轮调低，在小智主页按 F5，趁两分钟的配对窗口连上手机。放一段语音，屏幕上的 `FRAMES` 跟着涨，PicoCalc 里也传出了手机的声音。
2. 暂停手机播放，退出音箱，按 F2 说了三秒钟。先听 CH1，再听 CH2，两遍都能听清自己说的话。
3. 再按 F5，又回到了音箱页面，全程不用重启。

手机用经典蓝牙发来 SBC 音频。固件将左右声道混成一路 16 kHz 单声道信号，送给两只喇叭。要单独检查左右喇叭，回到主页按 F3。滚轮调模拟音量，V/B 调数字音量。

音箱模式会暂停 Wi-Fi，两颗麦克风也停止采集。回到小智，F4 打开设置，F9 进入配网。BK7258 支持 2.4 GHz Wi-Fi 6。这次测到了热点扫描和本地音频，实际协商 802.11ax、激活小智、在线对话中插话打断，还需要单独验证。

**准备自己烧录的话，先看[分区表和恢复步骤](/zh-Hans/docs/projects/2026/bk-pico/build#pc21-usb)。** [这次实测的版本](https://github.com/peterpanstechland/RoboMon-BK-Pico/commit/4c137268f31bbfdfd2e28ee9b9fec8b0e1c875bb)构建时加了 `--bt`，应用多用了原 OTA 暂存区的 544 KiB。这个版本只用 USB 更新，旧 OTA 写入会覆盖应用区。

## 第一块板教我的另一个习惯

最早只插 USB，输入电容 C30 上有 5.1 V，输出电容 C32 上却只有 0.1 V。如果只盯着 USB 有没有枚举，就会漏掉充电电源路径。现在我的第一轮检查固定从 40、39、38 和 36 这几个排针开始，然后才看串口。那次故障最后没有足够证据锁定某一颗元件，所以我保留了[读数和排查顺序](/zh-Hans/docs/projects/2026/bk-pico/hardware)。

同样的习惯也用在性能测试上。一次独立的 DOOM 实验里，第一关从早期实玩约 4.27 FPS 到后来的 20.47 FPS。两次走的路线不同。更有意思的是同一个起点，开声音约 20.54 FPS，静音约 20.59 FPS。当时静音仍在向 I²S 发零值。要看这两个数字能说明什么，可以看[逐帧统计方法](/zh-Hans/docs/projects/2026/bk-pico/validation)。

## 让屏幕只发变化的部分

320 × 320 的 RGB666 画面，线上传完整一帧要 307,200 字节。按一下音量键，实际变化的可能只有右下角两个数字。小智界面把画面按每 8 行分组，与上一帧比较，只给变化过的区间开窗口，再交给 DMA 发送。这样就能给语音处理多留一点时间。

![小智待机画面](/img/bk-pico/idle.png) ![字幕绘制样例](/img/bk-pico/subtitle-demo.png)

这里保留了早期 LCD1 绘图代码生成的预览。首件上已经看到待机页面，按 V 和 B 能看到音量变化。字幕图来自模拟数据。接下来最想量的是，装进外壳后，安静回放十次会误切几次，真人插话十次又会漏掉几次。每组固定滚轮位置和说话距离，再记下[设置页的打断灵敏度](/zh-Hans/docs/projects/2026/bk-pico/xiaozhi#offline)。

## 从哪里开始复现

[GitHub 仓库](https://github.com/peterpanstechland/RoboMon-BK-Pico)里有引脚与测试点表、板级自检、小智客户端和主机测试。手里没板也能先按[构建指南](/zh-Hans/docs/projects/2026/bk-pico/build)跑一遍。已经有原厂 PicoCalc 的话，先看[底板安装和按键表](/zh-Hans/docs/projects/2026/bk-pico/picocalc)。第三方 SDK 单独获取，游戏资源、固件镜像和私有设计工程都没有放进仓库。
