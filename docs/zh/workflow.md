---
layout: doc
---

# 开发流程 {#workflow}

本篇介绍小应用从创建到分发的完整开发流程。

## 总览

```
创建 → 编写 → 调试 → 打包 → 分发
```

## 1. 创建小应用

推荐使用管理器内的「新建小应用」向导创建。向导会自动生成：

- 唯一的小应用标识（appchip id）
- `appchip.json` 配置文件
- 基本的目录结构
- 空的事件处理文件

打开管理器，点击 `＋ 添加` → `新建小应用`，选择「包装远程网站」「包装本地网站」或「从空白开始」，按提示填写信息即可。

- **包装远程网站**：粘贴网址后向导自动探测站点名称、描述与图标候选；可以修改名称、appchip id，切换候选图标或上传本地图标，未找到图标时使用文字占位；确认后创建并自动启动。
- **包装本地网站 / 从空白开始**：沿用目录选择或空白骨架流程。
- 创建界面按「基础信息」「窗口」「浏览器」「本地服务」「高级」「发布与数据」分组，可设置全部小应用选项（窗口尺寸与行为、无痕浏览、代理、User Agent、端口/SSL、标签、更新源等）。
- 管理器是创建入口（`＋ 添加` → `新建小应用`）；DevKit 负责运行、调试、打包和清空数据，管理器同时负责展示、打开、安装、更新和编辑标签。

详见[快速开始](/zh/getting-started)。

## 2. 编写代码

小应用的内容都放在 `webroot/` 目录下。你可以：

- 写原生 HTML / CSS / JavaScript
- 用 Vue / React 等框架，构建后把产物放进 `webroot/`
- 直接包装已有的网站

入口由 `appchip.json` 的 `url` 字段决定。支持四种运行模式，详见[运行模式](/zh/run-modes)。

## 3. 调用扩展

在页面 JS 里，通过 `__A` 调用基座提供的扩展能力：

```javascript
// 读取本地文件信息
const info = await __A.fs.stat('data.json');
console.log(info);

// 读写剪贴板
const text = await __A.clipboard.getText();
await __A.clipboard.setText('Hello');
```

所有扩展方法都是异步的，需要 `await`。

详见 [JS 扩展与 API](/zh/jsapi)

## 4. 处理事件

小应用可以响应窗口事件。命名规则：`js/mainwin_on_<事件名>.js`

例如，页面加载完成时执行：

```javascript
// js/mainwin_on_loaded.js
console.log('mainwin_on_loaded');
```

这些脚本在事件触发时由框架注入页面执行，可以访问 `window`，直接操作 DOM。

支持的事件见[什么是小应用](/zh/what-is-appchip#js)。

## 5. 调试

以 `--debug` 启动（Windows 为 `ayiyoyoyo.exe --debug`，Linux/macOS 为 `bin/ayiyoyoyo --debug`），会进入调试模式：

- 自动打开浏览器开发者工具（DevTools）
- 在终端/控制台显示运行日志、错误信息（Windows 上 `--debug` 会打开或附着控制台）
- 启用默认右键菜单与调试快捷键

调试方式和前端程序员开发 Web 应用完全一致：

- **查看日志**：在终端/控制台里看（级别由 `AYIYOYOYO_LOG` 控制）
- **打开 DevTools**：启动时自动打开；也可以在小应用页面上右键，选「检查」
- **刷新页面**：在页面上右键，选「刷新」
- **重新启动小应用**：如果修改了 `appchip.json`，或者做了大面积代码改动，需要关闭窗口重新启动

## 6. 打包

用 DevKit 的「打包小应用」功能，把 `appchips/<id>/` 打包成 zip。

产物文件名固定为 `<appchip-id>.zip`。

详见[打包与分发](/zh/packaging)。

## 7. 分发

将 zip 分发出去，用户通过两种方式安装：

- **从文件安装**：用户选择本地 zip
- **从链接安装**：用户粘贴 `update.json`（更新清单）地址或 zip 直链

如果配置了 `update_url`，同一个链接还可用于之后在管理器右键菜单「检查更新」升级（替换程序文件，保留应用数据），详见[发布与升级](/zh/appchip-update)。

## 8. 标签与分类

在管理器右键小应用 →「属性」可以编辑标签（最多 16 个，每个不超过 12 个字），保存后写回 `appchip.json`。长期分发的标签请直接写入小应用源码的 `appchip.json` 的 `tags` 字段，避免升级时被覆盖。

