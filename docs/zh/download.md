---
layout: doc
title: 下载 ayiyoyoyo
description: 下载 ayiyoyoyo 最新版：Windows、macOS、Linux 三平台绿色压缩包，附 SHA256 校验与系统要求。
---

# 下载 ayiyoyoyo {#download}

ayiyoyoyo 所有版本都发布在 GitHub Releases，当前提供绿色压缩包（解压即用）。

**最新版下载：** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## 选择你的平台

| 平台 | 下载文件 | 系统要求 | 状态 |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 及以上 + WebView2 | 已验证（Windows 11） |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 及以上 Intel | 已验证（macOS 12.7） |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | 已验证（deepin 23） |
| Windows / Linux / macOS ARM64 | — | — | 暂未正式支持 |

> 当前发布为未签名的预览版压缩包，尚未提供 Windows 安装器、macOS `.app` / DMG、Linux `.deb`；这些会在后续版本补充。

## 下载后

1. 下载对应平台的压缩包和同名 `.sha256` 文件；
2. 校验 SHA256（可选但推荐）：
   - Windows：`certutil -hashfile <文件名> SHA256`
   - Linux：`sha256sum <文件名>`
   - macOS：`shasum -a 256 <文件名>`
3. 解压到任意目录，例如 `C:\ayiyoyoyo` 或 `/home/user/ayiyoyoyo`；
4. 启动：
   - Windows：双击顶层 `ayiyoyoyo.exe`
   - Linux：双击 `ayiyoyoyo.desktop` 或执行 `bin/ayiyoyoyo`
   - macOS：执行 `bin/ayiyoyoyo`

详细步骤与系统依赖见[快速开始](/zh/getting-started)。

## 升级与回滚

- **小应用升级**：在管理器右键小应用 →「检查更新」，只替换程序文件，保留用户数据。
- **基座升级**：在小应用管理器打开「设置 → 关于」→「检查更新」，再按提示点击「基座升级」（单 payload 校验、保留上一版本、支持回滚）；手动替换时请先关闭 ayiyoyoyo、备份 `appdata/`，只替换程序文件/目录，不要删除 `appdata/`。
- **基座回滚**：Windows 顶层执行 `ayiyoyoyo.exe --rollback`；Linux/macOS 执行 `bin/ayiyoyoyo --rollback`，切回 `last-good-version.txt` 记录或上一个可用版本（含旧 `bin/`）。
- 批量更新在管理器「设置 → 小应用」里进行；单个小应用可在右键「更多...」→「检查更新」中更新。

## 版本与校验

- GitHub Release 页面会列出每个平台的完整包、更新载荷、`sha256` 和 Release Notes。
- 校验文件内容为对应文件的 SHA-256（64 位十六进制小写）。
- 如果下载中断或校验不匹配，请重新下载，不要继续解压运行。

## 旧版本

在 GitHub Releases 的标签列表中可以找到历史版本：

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## 相关链接

- [快速开始](/zh/getting-started)
- [选型与对比](/zh/compare)
- [常见问题](/zh/faq)
- [项目源码（文档与站点）](https://github.com/Chanix/ayiyoyoyo)
