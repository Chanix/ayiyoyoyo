---
layout: doc
title: 文件与目录
description: ayiyoyoyo 顶层目录、bin 运行时与小应用数据目录说明。
---

# 文件与目录 {#dirs-and-files}

ayiyoyoyo 是绿色软件，所有文件都在同一个目录下，大致结构如下：

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

顶层目录可以放在任意位置，例如 `C:\ayiyoyoyo`。文档中用 `ayiyoyoyo/` 代指这个顶层目录。

::: tip 启动器
Windows 顶层的 `ayiyoyoyo.exe` 是很小的启动器，它把工作目录设为顶层目录，再启动 `bin/` 里的主程序。

Linux / macOS 的 `bin/ayiyoyoyo` 是启动脚本，真正的主程序是 `bin/ayiyoyoyo.bin`；请从顶层目录或脚本启动，以便正确找到 `bin/locales/` 和 `bin/assets/`。
:::

## ayiyoyoyo/bin/

存放程序本体和运行时支持文件。升级基座时替换 `bin/` 即可（更新器会先下载校验，失败会回滚）。

ayiyoyoyo 有两个可执行入口：**ayiyoyoyo** 与 **ayiyoyoyoKit**（= ayiyoyoyo + 调试工具）。

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

两者功能特性一致，ayiyoyoyoKit 增加了一些调试工具：

- 在终端窗口，显示运行日志、错误信息等底层调试信息；
- 可打开浏览器开发者工具（DevTools）；
- 在小应用主窗口点击右键，会打开上下文菜单；
- 支持浏览器的快捷键，例如 Ctrl + 上一页/下一页。

### ayiyoyoyo/bin/assets/

窗口图标与托盘图标的兜底资源：

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

小应用自己没有图标时，托盘图标就用这里的兜底图。**不要删这个目录。**

### ayiyoyoyo/bin/locales/

界面内置文案的语言包，`en.json`（英文兜底，发行包里不带）与 `zh_hans.json`（简体中文）。程序启动时按**工作目录**查找 `locales/`，所以别把 `bin/` 里的主程序单独拷出来运行，否则界面文案会全部退回英文。

### ayiyoyoyo/bin/version.json

当前基座版本与构建信息，启动和更新时会读取。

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
「小应用管理器」（`__default__`）是编译进程序的内置小应用，**不会**在 `appchips/` 下生成目录。你只会看到 `data/__default__/` 和 `wvdata/__default__/`，那是它的数据与缓存。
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

存放每个小应用的 webview 数据（缓存、Cookie、localStorage 等），每个小应用一个子目录。

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## 迁移、备份与清理

- 备份/迁移：关闭 ayiyoyoyo 后复制整个顶层目录即可；
- 卸载小应用：删除对应 `appchips/<id>`、`data/<id>`、`wvdata/<id>`；
- 彻底卸载：删除整个顶层目录，不写注册表、不留系统垃圾。
