---
layout: doc
title: 文件与目录
description: ayiyoyoyo 顶层目录、bin 运行时与小应用数据目录说明。
---

# 文件与目录 {#dirs-and-files}

ayiyoyoyo 是绿色软件，所有文件都在同一个目录下，大致结构如下：

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

顶层目录可以放在任意位置，例如 `C:\ayiyoyoyo`。文档中用 `ayiyoyoyo/` 代指这个顶层目录。

::: tip 启动器
Windows 顶层的 `ayiyoyoyo.exe` 是很小的启动器，它把工作目录设为顶层目录，再启动 `bin/` 里的主程序。

Linux / macOS 的 `bin/ayiyoyoyo` 是启动脚本，真正的主程序是 `bin/ayiyoyoyo.bin`；请从顶层目录或脚本启动，以便正确找到 `bin/` 中的运行时文件。
:::

## ayiyoyoyo/bin/

存放程序本体和运行时元数据。升级基座时更新 `bin/`（更新器会先下载校验，失败会回滚）。

ayiyoyoyo 只有一个运行时入口（Rust 单 exe）：

- 正式模式：直接启动 `ayiyoyoyo` / `ayiyoyoyo.exe`
- 调试模式：加 `--debug`，启用调试日志、DevTools、默认右键菜单与调试快捷键
- Windows 运行时为 `bin/ayiyoyoyo.exe`；Linux/macOS 为 `bin/ayiyoyoyo` 启动脚本 + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

当前基座版本、平台与构建指纹 runtime_id 等信息，启动和更新时会读取。`bin/` 下同时包含 `LICENSE`、`THIRD_PARTY_NOTICES.txt` 等许可与第三方声明文件。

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
