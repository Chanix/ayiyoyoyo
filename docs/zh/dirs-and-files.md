---
layout: doc
---

# 文件与目录 {#dirs-and-files}

ayiyoyoyo 是绿色软件，所有文件都在同一个目录下，大致结构如下：

```text
ayiyoyoyo/          顶层目录（名字随意）
    ├─ ayiyoyoyo.exe    启动器（Windows；双击这个）
    ├─ assets/          图标资源（窗口图标、托盘兜底图标）
    ├─ locales/         语言包
    ├─ bin/             程序文件（可执行文件和支持文件）
    └─ appdata/         程序运行数据
       ├─ appchips/       小应用
       ├─ data/           小应用的数据
       └─ wvdata/         小应用的 webview 数据
```

顶层目录可以放在任意位置，例如 `C:\ayiyoyoyo`。文档中用 `ayiyoyoyo/` 代指这个顶层目录。

::: tip 启动器
顶层的 `ayiyoyoyo.exe` 只是个很小的启动器，它把工作目录设为顶层目录，再启动 `bin/` 里的主程序。
**双击它和直接双击 `bin/` 里的主程序效果一样**，但用启动器能保证工作目录正确（语言包按工作目录查找）。
:::

## ayiyoyoyo/bin/

存放程序本体和运行时支持文件。升级只需覆盖替换 `ayiyoyoyo/bin/` 即可。

ayiyoyoyo 共有两个可执行文件，**ayiyoyoyoKit = ayiyoyoyo + 调试工具**。

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo.bin
ayiyoyoyoKit.bin
```

:::

::: warning macOS
macOS 目前**没有提供构建产物**（打包脚本只支持 Windows / Linux），相关代码路径也未在真机验证过。
:::

两者功能特性一致，ayiyoyoyoKit 增加了一些调试工具：

- 在终端窗口，显示运行日志、错误信息等底层调试信息
- 可打开浏览器开发者工具（DevTools）
- 在小应用主窗口点击右键，会打开上下文菜单
- 支持浏览器的快捷键，例如 Ctrl + 上一页/下一页

## ayiyoyoyo/assets/

窗口图标与托盘图标的兜底资源：

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

小应用自己没有 `appchip.ico` 时，托盘图标就用这里的兜底图。**不要删这个目录。**

## ayiyoyoyo/locales/

界面内置文案的语言包，`en.json`（英文兜底，发行包里不带）与 `zh_hans.json`（简体中文）。
程序启动时按**工作目录**查找 `locales/`，所以别把 `bin/` 里的主程序单独拷出来跑，否则界面文案会全部退回英文。

## ayiyoyoyo/appdata/

存放所有运行时数据。

### ayiyoyoyo/appdata/appchips/

存放所有已安装的小应用，每个小应用一个子目录，目录名就是小应用的标识（appchip id）。

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip 默认小应用不在这个目录里
「小应用管理器」（`__default__`）是编译进程序的内置小应用，**不会**在 `appchips/` 下生成目录。
你只会看到 `data/__default__/` 和 `wvdata/__default__/`，那是它的数据与缓存。
:::

### ayiyoyoyo/appdata/data/

存放每个小应用的数据，每个小应用一个子目录。

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

存放每个小应用的 webview 数据，每个小应用一个子目录。

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```
