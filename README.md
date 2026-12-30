# 伊瑟兰

伊瑟兰的钟只响了六声。九十天过去，所有人还在等第七声。

系列计划分为八章，目前可玩第一章。

## EP01 灰港 · 潮井之下

![灰港的入夜码头](EP01灰港/public/art/theatre/front.jpg)

> 他母亲昨天还叫得出他的名字。今天，她叫他先生。

一场雨把你留在七灯酒馆。沿着一张诊疗单，你可以赶去码头救人，也可以先去低潮街，听老人唱完一支童谣。等水退到第七道刻线，你得决定，全城该听到谁的声音。

**[下载 EP01 灰港试玩包](https://github.com/Shiqi97118/dungeon/archive/refs/heads/play/ep01.zip)**。完整解压，双击 `EP01灰港.html`。图片和配乐在同目录的 `art`、`audio` 中，请一并保留。无需安装或登录。

六种结局、六道机关、42 幅可收藏画面。点画面翻页，点“路线”可回到选择前。解谜时可以查看提示，也可以求助。通关后，卷末来信会回应你留下的线索。

[章节目录](EP01灰港/) · [系列索引](docs/系列索引.md) · [开发进度](CONTINUE.md)

## 版本

本仓库从 [旧版归档](https://github.com/Shiqi97118/dungeon/tree/archive/grayport-classic-18c3f77) 分出《伊瑟兰》互动剧本。早期自由跑团、联机、八区设定原文和历史交接均在归档中。新的游戏进度独立保存在玩家浏览器内。

## 在 GitHub 开发

仓库提供 [Codespaces 配置](.devcontainer/devcontainer.json)。从 Code 菜单创建开发环境后，在根目录运行 `npm --prefix EP01灰港 run dev`，预览使用 5173 端口。请留意 [GitHub 的用量说明](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)。

在本机开发可使用 Node.js 24。

```sh
cd EP01灰港
npm ci
npm run dev
```

打开终端给出的预览地址。测试用 `npm test`，打包用 `npm run build`。网页输出在 `dist/`，单文件在 `离线试玩/EP01灰港.html`，可以断网打开。源码在主线，开箱试玩包单独放在 [play/ep01](https://github.com/Shiqi97118/dungeon/tree/play/ep01)。
