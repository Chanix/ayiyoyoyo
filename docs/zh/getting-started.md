---
layout: doc
title: 快速开始
description: 下载、启动 ayiyoyoyo，认识小应用管理器，并创建你的第一个小应用。
---

# 快速开始 {#getting-started}

## 下载

最新版本统一发布在 GitHub Releases：

<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

当前提供三平台绿色压缩包（解压即用）：

| 平台 | 下载文件 | 说明 |
|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | 已实测 Windows 11 |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | 已实测 macOS 12.7 Intel；`.app` / DMG 后续提供 |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | 已实测 deepin 23 |

- 每个发布资产旁都有 `.sha256` 校验文件；完整平台说明与校验方法见[下载页](/zh/download)。
- 当前为未签名的预览版压缩包；安装包与代码签名将在后续版本提供。首次启动可能遇到系统安全提示，属正常现象。
- ARM64 暂未正式支持。

::: tip 目录命名
解压到任意目录即可，例如 `C:\ayiyoyoyo`、`/home/user/ayiyoyoyo`。目录名建议只用英文字母、数字、下划线 `_` 和连字符 `-`。
:::

## 运行依赖

ayiyoyoyo 已尽量打包好运行环境；如果启动异常，可以检查以下系统依赖：

### Windows

需要 Windows 10 及以上，依赖系统自带的 WebView2。少数精简版系统可能需要额外安装，请参阅 [分发应用和 WebView2 运行时](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp) 和 [下载 Microsoft Edge WebView2](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/)。

### Linux

需要系统内置 WebKit2 2.22 或以上版本的 GTK。例如 Debian/Ubuntu 系：

```bash
sudo apt install gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

其他发行版使用各自的包管理器，具体请参阅相关文档。

### macOS

使用系统自带的 WKWebView，无额外依赖；当前发布包为 Intel x86_64 版本，在 macOS 12.7 实测可运行。

## 启动

- **Windows**：双击顶层目录的 `ayiyoyoyo.exe`（启动器，会自动调用 `bin/` 里的主程序）。
- **Linux**：双击 `ayiyoyoyo.desktop`，或在终端执行 `bin/ayiyoyoyo`。
- **macOS**：在终端执行 `bin/ayiyoyoyo`（当前尚未提供 `.app` 双击包）。

::: tip Linux / macOS 的 bin 目录
`bin/ayiyoyoyo` 是启动脚本，真正的主程序是 `bin/ayiyoyoyo.bin`；请从顶层目录启动，以便正确找到语言包和资源。
:::

除了图形界面，也可以通过命令行指定小应用启动，参见[命令行参数](/zh/cli-args)。

## 认识小应用管理器

首次启动会打开「小应用管理器」，它是内置小应用，用来管理其他小应用：

26.12.31 起默认不预装任何小应用；首次打开管理器会看到空状态，可点「新建小应用 / 安装小应用 / 查看文档」开始。

- **顶栏**：搜索框、排序（名称 / 最近使用 / 标识；递增 / 递减）、刷新、主题切换、`设置`、`＋ 添加`。
  - 点击 `＋ 添加` 会展开菜单：`安装小应用`（从链接或 zip 安装）和 `新建小应用`（打开创建浮层）。
- **分类条**：`全部`、`固定` 和各个标签分类（带数量）。鼠标滚轮在分类条上可以横向滚动；一行显示不完时显示左右箭头。
  - 搜索框只在当前分类范围内筛选，各分类的数量会随搜索条件变化。
- **小应用卡片**：单击打开；右键可以固定/取消固定、编辑属性、检查更新、卸载等。
- **属性弹窗**：可以查看信息，并为普通小应用编辑标签（最多 16 个，每个不超过 12 个字，回车或点「添加」保存）。内置小应用没有独立清单文件，标签不可编辑。

## 创建第一个小应用

1. 打开管理器 → `＋ 添加` → `新建小应用`，打开创建浮层；
2. 选择「包装远程网站」，粘贴一个公开网址；
3. 等待自动识别站点名称、描述和图标候选；可修改名称、appchip id、图标和窗口尺寸；
4. 点击创建，新小应用会自动打开；关闭后从管理器重开，登录状态和数据仍在。

也可以选择「包装本地网站」或「从空白开始」。创建完成后，可在管理器右键 →「属性」里编辑标签；需要长期沿用的标签建议写进 `appchip.json` 的 `tags` 字段（小应用升级时会以新包清单为准）。

## 安装与更新小应用

- **安装**：`＋ 添加` → `安装小应用`，粘贴 `update.json` 地址或 zip 直链，或选择本地 zip。
- **更新**：在管理器里右键小应用 →「检查更新」（只升不降，替换程序文件并保留用户数据）。
- 批量更新在管理器「设置 → 小应用」里进行；单个小应用可在右键「更多...」→「检查更新」中更新。

详见[发布与升级](/zh/appchip-update)。

## 迁移与备份

迁移只需复制目录：

1. 关闭 ayiyoyoyo；
2. 复制整个顶层目录到新位置；
3. 在新位置运行可执行文件。

备份直接备份整个 `ayiyoyoyo/` 目录即可；不需要安装、不写注册表、不清理系统目录。详见[文件与目录](/zh/dirs-and-files)。

## 卸载与清理

- 卸载某个小应用：在管理器中卸载，或关闭后删除对应 `appdata/appchips/<id>`、`appdata/data/<id>`、`appdata/wvdata/<id>`。
- 彻底卸载 ayiyoyoyo：删除整个顶层目录即可。
