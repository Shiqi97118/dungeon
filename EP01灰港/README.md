# EP01 灰港 · 潮井之下

**[下载 1.2.0 单机完整版](https://github.com/Shiqi97118/dungeon/archive/refs/heads/play/ep01.zip)**

将压缩包完整解压，再用浏览器打开 `EP01灰港.html`。请让它与 `art`、`audio` 文件夹留在一起。游戏在本机运行，无需联网或登录。

## 开始调查

点画面或按右方向键翻页。点左上角地点或按 Esc 打开菜单。右上角的折页地图可回溯，笔记本可翻手记。到了选路的地图，先点地点看这一趟能做什么，确认后再按「前往」。也可以用数字键选地点、回车出发。

每处现场有四个标记，可以按任意顺序查看。窄屏可左右拖动画面，或点缩放按钮查看全景。点进度可打开物件清单。看完三处主证就能核证，旁证可能让你多问一句话、再见一个人。点勾号重读物证。核证时可以回现场补查。

核证时先看证物短注。点选可展开原文，再点一次可取回。选齐后点「核对证据」，再作判断。「提示」先提供思路，再点可标明物证。最后一次需要把三件东西按先后顺序排列。六道机关另有提示与求助，听音时可看亮起的铃。

**手记**分物证、人物、核证和对白四页，只显示这轮已经见过的内容。**路线**可以回到分歧处，重新选择。图鉴保留以往解锁的物证、画面、亲手完成的机关与终幕。回看终幕不会替换正在玩的进度。

## 阅读与显示

封面点右上角的省略号，游戏中点左上角地点。在「设置」里选择剧情字号、减少动态效果、降低透明度或增强对比度。开启的系统辅助设置会优先保留。窄屏上可下拉面板标题收起，正文单独滚动。欣赏原画、声音、全屏和存档也在菜单里，部分浏览器没有全屏按钮。

## 存档

| 操作 | 保存的内容 |
| --- | --- |
| 继续故事 | 浏览器自动保存的当前页、调查、核证或机关进度 |
| 本机存档 → 导出当前存档 | 这次行程、图鉴、回放和已经选定的续章记录 |
| 本机存档 → 读入存档文件 | 确认后替换行程、合并收藏，保留本机既有续章选择 |
| 结局页 → 保存续章记录 | 只带走一次通关的选择和线索，留给后续故事 |

移动游戏文件、清除浏览器数据或更换设备之前，先导出本机存档。无痕窗口关闭后可能丢失自动进度。短版存档可以继续，想玩扩充剧情时选择“开始完整版”。从头开始会替换当下行程，保留收藏。首个结局自动成为续章记录，以后要改选需确认。

## 一轮的规模

从 11 条示例路线算得，每条有 281 到 330 页正文、17 到 21 次剧情选择、18 到 24 个现场调查点、8 次核证和 4 到 6 道机关。每次只能走一条中段主线，白砾短访和灰港家访二选一。

按 1.2.0 的 11 条路线估算，尚无真人首轮计时。常规约 53 到 64 分钟，快速约 37 到 44 分钟，逐项细看约 72 到 86 分钟。常规假设每分钟 330 字，不计标点，正文每页另留 1.25 秒看画和翻页，选择、查看标记、核证和机关每次分别留 11、4、60 和 65 秒，终幕完整播放。手记重读、回溯及第二轮另计。可用 `node --experimental-strip-types tools/reading-time.mjs` 复算。

## 1.2.0 更新

这次改了对白、证词、物证说明和回访时的问答。在费恩家听故事时，画面会跟着费恩夫人的话转到桌上的小船。想让画面静下来，打开「设置」里的「减少动态效果」。分享和意见反馈也在这里。分享只带上游戏介绍与下载页。试玩版尚未开放邮件反馈。你可以把意见连同游戏版本一起复制，关闭窗口后文字会清空。

旧版进度可以导入。换了文件夹后若封面没有「继续故事」，请先在原来的游戏里导出，再到新版的「本机存档」读入。封面菜单里的「关于本作」可以查看版本。[保留的 1.1.0 离线包](https://github.com/Shiqi97118/dungeon/archive/17ab12fe84d91a1c77319198ae1a17d90cbf6be6.zip)

## 校读候选（本机）

公开版沿用 `iselan.ep01.v1` 和 `iselan.ep01.display`。独立校读候选使用 `iselan.ep01.candidate.run` 和 `iselan.ep01.candidate.display`，可从菜单读入旧存档。

本地预览用 `npm run dev -- --mode candidate`，独立打包用 `npm run candidate`，临时单文件写入 `.asset-staging/reading01/`。测试使用本机已配置的 Playwright 和 Chrome。

```sh
npm test
npm run candidate
export EP_TEST_FILE="$PWD/.asset-staging/reading01/EP01灰港·校读试玩.html"
node --experimental-strip-types tests/interface.cjs
node tests/publication.cjs
unset EP_TEST_FILE
```

`tests/narrative.test.mjs` 检查已知事实、分支对白与回退，`tests/publication.cjs` 在离线环境验证设置和失败回退，拦截所有分享、剪贴板和邮件草稿请求。手机系统面板、跨应用分享和玩家首读需按[系列要求](../docs/叙事校读与公开发行验收.md)另验。

公开包不含收件地址。只有在本机运行 `npm run candidate` 时，才可选用环境变量 `EP_FEEDBACK_EMAIL` 检验邮件草稿和复制地址。该值会写入私测文件，请用测试地址，不要提交这份文件。未配置时只提供撰写和复制功能。公开构建 `npm run build` 忽略此变量。

## 开发与验证

使用 Node.js 24。新环境在本目录安装依赖用 `npm ci`，运行测试用 `npm test`。普通打包 `npm run build` 会改写 `dist/` 和 `离线试玩/EP01灰港.html`。要保留之前的文件，请在独立目录构建。开发预览用 `npm run dev`，本地查看网页产物用 `npm run preview`。

| 文件 | 用途 |
| --- | --- |
| `src/theatre/casebook.ts` | 完整版分场入口、物证目录和短版兼容 |
| `harbour.ts`、`leads.ts`、`returns.ts`、`tide.ts`、`outcomes.ts` | 从抵港、分线、回访到结案 |
| `Theatre.tsx`、`Decor.tsx`、`Surface.tsx` | 开场、排版、图形、菜单、触控和偏好 |
| `Publication.tsx`、`surface.css` | 意见反馈、分享与复制回退 |
| `direction.ts`、`SceneArt.tsx`、`direction.css` | 对白页的取景、动作、分栏裁切和减少动态效果 |
| `src/Rehearsal.tsx`、`tools/rehearse.mjs` | 本地选段和同页画面对照 |
| `sites.ts`、`observations.ts`、`theories.ts`、`Investigation.tsx` | 现场坐标、证物短注、核证条件、提示及结论 |
| `state.ts`、`saves.ts`、`Transfer.tsx` | 本轮事实、回溯、收藏、存档迁移 |
| `people.ts`、`Album.tsx` | 人物手记、证据与回放 |
| `story.ts`、`trials.ts`、`Mechanism.tsx` | 共用剧情、短版路线和六种机关 |
| `epilogue.ts`、`After.tsx` | 终幕分镜、回信和续章记录 |
| `tests/` | 完整版代表路线、证物排列、存档、机关和旧版回归测试 |
| `tools/portable.mjs` | 从正式构建生成两种离线入口 |

只做演出对照时运行 `npm run rehearsal`，打开 `.asset-staging/stage01/EP01灰港·演出试玩.html`。构建使用现有剧本的合法进度生成八个入口，不改写 `dist/` 和 `离线试玩/EP01灰港.html`。在选段里切换「原版」和「新版」，可对照同一页的画面。选段的行程只在内存中保留。「完整试玩」使用独立自动存档，可在菜单中导入 1.1 整局存档。回到选段可从菜单进入。

可选界面回归测试需要本机 Chrome 和可被 Node.js 解析的 Playwright。公开版构建后运行 `node tests/publication.cjs` 验证反馈、分享与存档隔离，运行 `node tests/interface.cjs` 检查两种窄屏方向、存档与偏好隔离、证物选择、数字键预览和七灯机关。附加 HTML 路径可测试单文件或解压后的入口。演出构建后运行 `node tests/rehearsal.cjs` 可检验同页切换、分支、分栏、暂停、减少动画和独立存档，也可附加本地演出文件路径。测试使用独立、断网的临时浏览器环境。

`dist/index.html` 用于静态服务器。`play/ep01` 只发布 `dist/EP01灰港.html`、`dist/NOTICES.txt`、`dist/art/` 与 `dist/audio/`，去掉 `dist/` 前缀。单文件 `离线试玩/EP01灰港.html` 已内嵌媒体和字体。

插画来自伊瑟兰原项目与本章新作。新增画面和器乐配乐由 AI 辅助制作。界面和剧情优先使用设备系统字体。封面「灰港」为本章专绘矢量字标，卷末来信使用 Noto Serif SC 2.003 的重命名子集，许可见 [OFL](public/fonts/OFL.txt)。替换文字后如需重做字体，安装 fonttools、brotli 后运行 `python3 tools/subset-font.py /path/to/NotoSerifSC-VF.ttf`。
