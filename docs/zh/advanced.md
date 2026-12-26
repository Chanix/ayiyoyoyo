---
layout: doc
title: 进阶使用
description: ayiyoyoyo 性能建议、样式与 JS 注入、快捷键、拖拽和脚本开发说明。
---

# 进阶使用 {#advanced}

## 性能与跨进程调用

ayiyoyoyo 运行在系统 WebView + Python 上，适合开发效率工具、内部工具和本地小应用；不适合对实时性有极致要求的系统。

WebView（JavaScript）与基座（Python）之间的调用有成本（一次跨界调用约 1.5–2 毫秒）。追求效率时，尽量减少往返：

- 要读 20 个小文件：不要循环调 20 次 `__A.fs.readText`，而是一次 `__A.python.exec` 在 Python 侧读完再返回；
- 要跟随窗口尺寸布局：不要用 `setInterval` 轮询，而写 `js/mainwin_on_resized.js`，由基座在动作结束后通知一次；
- 能合并到一次调用的操作就合并，重计算放在 Python 或子进程中。

## 改写页面样式

可以在注入的 JS 中操作 DOM 和 CSS，去掉原站广告、不需要的模块，甚至重新设计界面。

页面装载完成后的事件可写在 `js/mainwin_on_loaded.js` 中；注意 `__A` 是页面装载完成后才注入的，必要时监听 `ayiyoyoyoReady` 或轮询 `window.__A`（见[常见问题](/zh/faq)）。

## 快捷键与注入 JS

- **页面内快捷键**（只在窗口获得焦点时生效）：直接用 `document.addEventListener('keydown', ...)`；
- **全局快捷键**（应用不在前台也能触发）：用 [`__A.hotkey`](/zh/jsapi/JsapiHotkey)，纯用户权限，不需要管理员；支持内置动作（`toggle` / `show` / `hide` / `quit` / `reload`）和页面回调两种写法；
- 事件脚本可注入页面并访问 `window`，适合监听页面事件、处理键盘快捷键等。

## 拖拽与系统级输入

Web 的拖拽、滚动、特殊点击用 JS 控制即可（`dragstart` / `wheel` / `pointerdown` 等浏览器事件在 WebView 里都正常）。

需要模拟「操作别的软件」这类系统级输入时，基座目前**没有**内置自动化模块；可以先用 `__A.process` 调外部工具，或在 `__A.python` 里调用系统 API。

## 脚本开发

小应用里的注入脚本可以操作页面 DOM、调用 `__A` 扩展；浏览器扩展能做的很多事在这里都能做，而且还能调用本地系统 API。

请只在你信任的小应用/网站中使用这些能力，并遵守目标网站的使用条款。

## 学习资料

- [小应用简介](/zh/what-is-appchip)：清单字段、目录结构、事件脚本
- [运行模式](/zh/run-modes)：远程 / 本地服务器 / 文件 / 内联 HTML
- [开发流程](/zh/workflow)：从创建到分发
- [JS 扩展与 API](/zh/jsapi)：19 组 JSAPI 参考
- [调试方法](/zh/debugging)：日志、DevTools、远程调试
