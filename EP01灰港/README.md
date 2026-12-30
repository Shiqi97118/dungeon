# EP01 灰港 · 潮井之下

- [下载离线试玩包](https://github.com/Shiqi97118/dungeon/archive/refs/heads/play/ep01.zip)，完整解压，保留同级目录，打开 `EP01灰港.html`。
- 点画面继续，或用左右方向键翻页。遇到选择时，键盘数字 1 至 4 对应从上到下的选项。按 Esc 打开菜单。听音时可看同步亮起的铃。
- 自动存档保存在当前浏览器。无痕窗口、清除网站数据、换浏览器或移动离线文件都可能使进度无法继续。回溯会改变本轮经历，图鉴不清空。
- 第一次通关自动选中一次续章记录。以后换结局，需要主动确认替换。可将选择存为 JSON，自行保留。文件仅描述本章结果，无法导入恢复整局进度。后续章节尚未制作。

## 开发与验证

Node.js 24，进入本目录运行 `npm ci`、`npm test`、`npm run build`。不需要密钥。开发预览用 `npm run dev`，本地查看网页产物用 `npm run preview`。

| 文件 | 用途 |
| --- | --- |
| `src/theatre/story.ts` | 分场、对白、选项、物证与结局提示 |
| `src/theatre/state.ts` | 根据本轮路径判定进度、回溯与永久收藏 |
| `src/theatre/Mechanism.tsx`、`trials.ts` | 六道机关和求助规则 |
| `src/theatre/epilogue.ts`、`After.tsx` | 终幕分镜、回信和续章记录 |
| `tests/engine.test.mjs` | 机关解法、剧情遍历、回溯隔离、存档和美术覆盖 |
| `tools/portable.mjs` | 从正式构建生成两种离线入口 |

`dist/index.html` 用于静态服务器。GitHub 的 `play/ep01` 分支只需 `dist/EP01灰港.html`、`dist/NOTICES.txt`、`dist/art/` 与 `dist/audio/`，去掉 `dist/` 前缀。单文件版本 `离线试玩/EP01灰港.html` 已内嵌媒体和字体，无需其他目录。

插画来自伊瑟兰原项目与本章新作，新增画面和器乐配乐由 AI 辅助制作。中文字体为 Noto Serif SC 2.003 的重命名子集，许可见 [OFL](public/fonts/OFL.txt)。替换文字后如需重做字体，安装 fonttools、brotli 后运行 `python3 tools/subset-font.py /path/to/NotoSerifSC-VF.ttf`。
