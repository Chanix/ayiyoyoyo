---
layout: doc
---

# 调试方法 {#debugging}

ayiyoyoyo 提供了和 Web 开发一致的调试体验。

## 调试模式

用 `--debug` 启动即可进入调试模式（不加参数为生产模式）：

```shell
ayiyoyoyo --appchip __default__ --debug
```

调试模式会自动打开：

- 终端/控制台输出，显示运行日志、错误信息
- 浏览器开发者工具（DevTools）

从终端直接启动时日志会输出到该终端；Windows 上 `--debug` 会附着已有控制台或新开一个控制台窗口。未开启 `--debug` 时默认右键菜单会被禁用，日志默认关闭。

## 终端窗口

日志级别由环境变量 `AYIYOYOYO_LOG` 控制（off / error / warn / info / debug），生产模式默认关闭日志。

## DevTools

DevTools 是调试前端代码的主要工具，和 Chrome 的开发者工具一致。

### 打开方式

- **自动打开**：用 `--debug` 启动时（可在 `appchip.json` 中用 `wv_open_devtools_in_debug: false` 关闭）
- **手动打开**：`--debug` 运行时在页面上点右键，选「检查」

### 常用功能

- **Console**：查看 `console.log`、执行 JS
- **Elements**：查看和修改 DOM
- **Network**：查看网络请求
- **Sources**：断点调试

更多技巧请参阅 [Chrome DevTools 文档](https://developer.chrome.com/docs/devtools?hl=zh-cn)。

## 远程调试

仅 Windows（WebView2）支持（与 Python 版一致；Linux/macOS 不支持该字段）。在 `appchip.json` 里设置 `wv_remote_debugging_port`，可以开放一个远程调试端口：

```json
{
  "wv_remote_debugging_port": 9222
}
```

该字段在生产模式和调试模式下都会生效；指定端口后，可用 `http://127.0.0.1:9222/json` 连接调试，方法与调试普通 Web 应用一致。

::: warning 生产版不要留这个字段
这个端口在生产模式下同样会打开。调试完记得把这个字段删掉，否则等于给了外部程序一个接管页面的入口。
:::

这个功能适合：

- 编写自动化测试（Playwright、Selenium）
- 用外部工具连接调试

## 刷新与重启

- **刷新页面**：调试模式下在页面右键，选「刷新」
- **重新启动小应用**：修改 `appchip.json`，或做大面积代码改动后，关闭窗口重新启动
