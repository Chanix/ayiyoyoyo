---
layout: doc
---

# 调试方法 {#debugging}

ayiyoyoyo 提供了和 Web 开发一致的调试体验。

## 调试模式

调试功能只在 **ayiyoyoyoKit.exe** 下可用。用 `ayiyoyoyo.exe` 启动时是生产模式，不提供调试工具。

用 ayiyoyoyoKit 启动小应用，会自动打开：

- 一个终端窗口，显示运行日志、错误信息
- 浏览器开发者工具（DevTools）

## 终端窗口

终端窗口显示 ayiyoyoyo 的底层调试信息。

## DevTools

DevTools 是调试前端代码的主要工具，和 Chrome 的开发者工具一致。

### 打开方式

- **自动打开**：用 ayiyoyoyoKit 启动时
- **手动打开**：用 ayiyoyoyoKit 运行小应用，在页面上点右键，选「检查」

### 常用功能

- **Console**：查看 `console.log`、执行 JS
- **Elements**：查看和修改 DOM
- **Network**：查看网络请求
- **Sources**：断点调试

更多技巧请参阅 [Chrome DevTools 文档](https://developer.chrome.com/docs/devtools?hl=zh-cn)。

## 刷新与重启

- **刷新页面**：在页面上右键，选「刷新」
- **重新启动小应用**：修改 `appchip.json`，或做大面积代码改动后，关闭窗口重新启动
