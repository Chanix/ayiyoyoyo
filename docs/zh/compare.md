---
layout: doc
title: 选型与对比：Pake vs ayiyoyoyo
description: ayiyoyoyo 和 Pake / PakePlus / Nativefier / WebCatalog 有什么区别，什么时候该选哪一个。
---

# 选型与对比 {#compare}

ayiyoyoyo 不是「更小的 Pake」。两者解决的问题有重叠，但重心不同：

- **Pake / PakePlus / Nativefier**：把网页编译成一个独立的桌面应用外壳；重点是快速包装、体积小。
- **ayiyoyoyo**：本地小应用基座；除了包装网页，还让小应用调用本地文件、Python、SQLite，并提供安装、更新、回滚、DevKit 创建和（开发中的）AI 创建通道。

只需要一个最小网页壳时，Pake / PakePlus 往往更合适；需要本地能力或长期管理小应用时，ayiyoyoyo 更合适。

## 快速判断

| 你的需求 | 更合适的选择 |
|---|---|
| 只需要最小网页壳，追求最小体积 | Pake / PakePlus |
| 需要多账号、多空间的 Web 工作台 | WebCatalog 等 |
| 需要本地文件、Python、SQLite 能力 | **ayiyoyoyo** |
| 需要小应用安装、更新、回滚 | **ayiyoyoyo** |
| 想把网页或 AI 工具变成可管理的桌面应用 | **ayiyoyoyo** |
| 系统很旧（例如 macOS 12 Intel）或需要离线绿色便携 | **ayiyoyoyo**（在支持列表内实测） |

## 核心区别

| 维度 | Pake 类包装工具 | ayiyoyoyo |
|---|---|---|
| 定位 | 编译时网页包装器 | 本地小应用运行时 + 管理平台 |
| 创建产物 | 一个独立桌面应用 | 基座 + 可安装的小应用（appchip） |
| 本地能力 | 主要是 WebView 壳与浏览器选项 | JSAPI 直通 Python、文件、SQLite、进程、剪贴板、托盘、热键等 |
| 安装与升级 | 重新构建/替换应用 | 管理器内安装、检查更新、回滚，保留数据 |
| 创建方式 | 命令行 / 桌面端配置 | DevKit 智能包装；AI 创建通道（开发中） |
| 运行模式 | 以远程 URL 为主 | 远程 / 本地服务器 / 文件 / 内联 HTML |
| 项目性质 | Pake CLI 为 GPL-3.0 开源，桌面端为付费产品；PakePlus 为 MIT | MIT 开源，平台免费；独立应用交付等可选服务 |
| 适合场景 | 只要一个轻量网页入口 | 需要本地逻辑、数据、更新管理或 AI 生成的小工具 |

> Pake / PakePlus / WebCatalog 的功能与价格会变化，具体以各自官网和仓库为准。

## 和其他方案的关系

- **Nativefier**：经典网页转桌面工具，仓库已归档；需要维护中的替代方案时可考虑 Pake 或 ayiyoyoyo。
- **WebCatalog**：偏多账号、多空间的工作台与订阅制桌面客户端；如果需要本地 Python/文件能力，它不覆盖。
- **Electron / Tauri**：是开发框架，不是终端产品。ayiyoyoyo 使用系统 WebView；Electron 内置 Chromium，Tauri 用系统 WebView + Rust。选择框架和选择小应用平台不是同一层问题。
- **Chrome / Edge 的 PWA / 应用模式**：免费、零安装，适合纯网页入口；但不能读写本地文件、运行 Python 或统一管理小应用更新。

## 什么时候选 ayiyoyoyo

- 小工具需要读写本地文件、SQLite、CSV 或调用 Python/PyPI；
- 需要把多个小应用装进一个管理器，能安装、更新、回滚并保留数据；
- 想用 DevKit 从网址快速创建，或未来让 AI 直接创建小应用；
- 需要绿色便携、旧系统兼容或离线内网使用（在支持的系统/架构范围内）。

## 什么时候不选 ayiyoyoyo

- 只要一个尽可能小的网页桌面壳；
- 需要多账号工作台、团队空间、云同步等 SaaS 能力；
- 需要 ARM64 正式支持、正式代码签名或一键安装包（目前仍在规划/后续版本中）。

相关：[ayiyoyoyo 是什么](/zh/what-is-ayiyoyoyo) · [快速开始](/zh/getting-started) · [AI 创建通道（开发中）](/zh/ai-create)
