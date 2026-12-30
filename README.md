# 伊瑟兰

伊瑟兰的钟只响了六声。九十天过去，所有人还在等第七声。

## EP01 灰港 · 潮井之下

![灰港的入夜码头](EP01灰港/public/art/theatre/front.jpg)

> 他母亲昨天还叫得出他的名字。今天，她叫他先生。

你带着两张船票独自靠岸。第二张票背后写着，只有你一个人来的话，去七灯酒馆，坐我们那张桌子。

**[下载《灰港》1.0 单机完整版](https://github.com/Shiqi97118/dungeon/archive/refs/heads/play/ep01.zip)**

完整解压后，用浏览器打开 `EP01灰港.html`。请保留旁边的 `art` 和 `audio` 文件夹。全程可以断网，无需安装、账号或其他玩家。已有短版存档时，从封面选“开始完整版”进入新版。想先留住旧进度，可在“本机存档”导出文件。

### 这一章怎么玩

- **找现场。** 先去第七码头看一只空箱，或去低潮街问一根打了七个结的红绳。到过的地方还能带着新物证回访。
- **找人。** 一位过磅人、一位夜班护士，各有一句不愿意说完的话。调查时多看一眼，能问的事就会不同。
- **核对证据。** 把两件能互证的东西摆在一起，再判断它们能证明什么。临近天亮，你还得按发生顺序拼出整件事。
- **选去处。** 议会、银舌拍卖行和旧钟楼只能赶上一处。每条路都有独立的现场、人物与收尾。

本章共 9 处可调查现场、36 个调查点、11 组核证、6 道机关、6 种结局、70 件物证和 74 幅可收藏画面。一轮走进 6 处现场，完成 8 次核证。初次游玩建议留约一小时，具体取决于阅读、解谜和回访习惯。

[操作和存档说明](EP01灰港/README.md) · [八章系列索引](docs/系列索引.md) · [开发进度](CONTINUE.md)

## 系列

目前可以独立玩完第一章。其余七章保留原有地区设定。灰港的选择会写进一份可保存的续章记录。早期的自由跑团、联机版本、八区原文和历史交接保留在[旧版归档](https://github.com/Shiqi97118/dungeon/tree/archive/grayport-classic-18c3f77)。

## 开发

主线包含源码与素材。[play/ep01](https://github.com/Shiqi97118/dungeon/tree/play/ep01) 只放离线游玩文件。[Codespaces 配置](.devcontainer/devcontainer.json) 在项目根目录，使用前可查阅 [GitHub 的用量说明](https://docs.github.com/en/billing/concepts/product-billing/github-codespaces)。在已配置好的环境里，运行 `npm --prefix EP01灰港 run dev`，预览使用 5173 端口。

本机使用 Node.js 24。

```sh
cd EP01灰港
npm ci
npm test
npm run dev
```

打包使用 `npm run build`。网页在 `dist/`，内嵌图片和音乐的单文件在 `离线试玩/EP01灰港.html`。
