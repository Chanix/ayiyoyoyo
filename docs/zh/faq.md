---
layout: doc
title: 常见问题
description: ayiyoyoyo 产品与开发常见问题：与 Pake 的区别、系统支持、标签、数据位置、AI 通道以及技术排查。
---

# 常见问题 {#faq}

## 产品相关

### ayiyoyoyo 和 Pake / Nativefier 有什么区别？

Pake、Nativefier 主要是把网页编译成桌面外壳；ayiyoyoyo 除了包装网页，还能让小应用调用本地文件、Python 和 SQLite，并管理系统安装、更新和回滚。只需要最小网页壳时，Pake / PakePlus 更合适；需要本地能力和长期管理时选 ayiyoyoyo。完整对比见[选型与对比](/zh/compare)。

### 必须会写代码吗？

不一定。DevKit 可以从网址创建小应用，管理器可以安装、更新、编辑属性；要使用本地 Python、文件等高级能力，或让 AI 代写时可以再写代码。

### 免费吗？

ayiyoyoyo 基座与管理器使用 MIT 协议，平台免费开源。没有按次创建收费、Pro 创建额度或付费墙；仓库欢迎 issue、反馈与赞助。

### 支持哪些系统？

目前支持 Windows 10/11 x64、macOS Intel（12.7 实测）、Linux x86_64（deepin 23 实测）。ARM64 暂未正式支持；Windows 安装器、macOS `.app`/DMG、代码签名在后续版本规划中。

### 小应用的数据保存在哪里？

保存在 ayiyoyoyo 目录下的 `appdata/data/<appchip-id>/`；浏览器缓存与登录态在 `appdata/wvdata/<appchip-id>/`。关闭重开数据仍在；升级小应用保留数据；迁移或备份只需复制整个顶层目录。

### 标签怎么用？

- 小应用可在 `appchip.json` 里写 `tags`（字符串数组，最多 8 个，每个不超过 12 个字）；
- 也可以在管理器右键 →「属性」里编辑标签，保存后会写回该小应用的 `appchip.json`；
- 分类条按「全部 / 固定 / 各标签」筛选并显示数量，搜索在当前分类内生效；
- 内置小应用没有独立清单文件，不能编辑标签；
- 小应用升级时会以新包里的 `appchip.json` 为准；想长期保留初始标签，请写进小应用源码的 `appchip.json`。

### AI 创建什么时候可以用？

正在 Phase 1.5 开发中，计划提供命令行、模板、Agent Skill 和 MCP；完成后首页会从「开发中」切换为正式入口并附真实演示。计划说明见 [AI 创建通道](/zh/ai-create)。

## 开发与排查

### localStorage IndexedDB Cookie

ayiyoyoyo 默认启动本地服务器时使用随机端口，浏览器内核（如 WebView2 或 WebKit）会认为这是一个全新的源（Origin）。

由于浏览器的安全策略，localStorage、IndexedDB 和 Cookie 基于「协议 + 域名 + 端口」进行隔离，这导致本地持久化数据在下一次启动时全部失效。

如何解决：

- 在 `appchip.json` 中通过 `port` 字段指定端口；
- 放弃使用 localStorage、IndexedDB 和 Cookie；
- 使用 ayiyoyoyo 内置的数据存储方案（`__A.storage`、`__A.fs`、`__A.sqlite3` 等）。

### Vue

Vue Router 主要有 Hash、HTML5 / History、Memory / Abstract 三种路由模式。注意在 `appchip.json` 的 `url` 字段中输入正确的值，例如 `"/"`。

### 窗口的位置、尺寸、标题写了不生效

大概率是**字段名写错了前缀**。基座只认 `win_` / `wv_` 开头的新字段名，老版本的 `main_win_*` 前缀**已经被忽略**，而 `appchip.json` 里未知的键不会报错，只会静默按默认值运行。

典型症状：清单里写着 `"main_win_width": 1024`，实际窗口还是 800×600。

对照[小应用简介 - appchip.json](/zh/what-is-appchip#appchip-json) 的字段表改过来即可。

### 远程网站打开很慢，一直白屏

基座已经在远程模式下内置了等待页和超时兜底（域名解析失败、连接超时都会给出原因和「重试」按钮），不会无限白着。如果仍然觉得慢，那是站点自己的响应速度问题。

细节和 `win_url_timeout` 字段见[运行模式 - 远程服务器模式](/zh/run-modes#remote-mode)。

### 页面里的 `__A` 是 undefined

`__A`（`window.ayiyoyoyo.api`）是在页面装载完成后才注入的。两种情况会撞上：

- 脚本在注入之前就执行了 —— 监听 `ayiyoyoyoReady` 事件，或轮询 `window.__A`；
- 页面在**子框架**里（例如 `iframe srcdoc`）—— `__A` 只注入主框架，子框架里天然没有。

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

### 小应用的版本号要和基座版本对齐吗？

**不需要，两者完全独立。** `appchip.json` 的 `version` 是小应用自己的版本，随便定（例如 `1.0.0`）；基座版本（如 `26.12.27`）与之无关。内置的「小应用管理器」里显示的是基座版本，不是小应用版本。

### 为什么没有「全部更新」？

当前版本移除了批量更新按钮，避免网络慢时长时间阻塞界面；请在管理器右键单个小应用 →「检查更新」逐个更新。更新失败不会影响其他小应用。
