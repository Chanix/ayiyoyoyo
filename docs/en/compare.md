---
layout: doc
title: "Selection and Comparison: Pake vs ayiyoyoyo"
description: "What are the differences between ayiyoyoyo and Pake / PakePlus / Nativefier / WebCatalog, and when should you choose which?"
---

# Selection and Comparison {#compare}

ayiyoyoyo is not a "smaller Pake". The problems they solve overlap, but their focus differs:

- **Pake / PakePlus / Nativefier**: Compile web pages into an independent desktop application shell; the emphasis is on rapid packaging and small size.
- **ayiyoyoyo**: Local mini-app base; in addition to wrapping web pages, it enables mini-apps to read/write local files, connect to SQLite, and provides installation, update, rollback, manager creation wizard, and (in development) AI creation channels.

When you only need a minimal web shell, Pake / PakePlus are often more suitable; when you need local capabilities or long-term management of mini-apps, ayiyoyoyo is better.

## Quick Decision

| Your Needs | The Suitable Choice |
|---|---|
| Only need a minimal web shell, aiming for minimum size | Pake / PakePlus |
| Web workspace requiring multiple accounts and spaces | WebCatalog, etc. |
| Requires local capabilities such as local files and SQLite | **ayiyoyoyo** |
| Requires mini-app installation, updates, rollback | **ayiyoyoyo** |
| Want to turn web pages or AI tools into manageable desktop apps | **ayiyoyoyo** |
| System is very old (e.g., macOS 12 Intel) or requires offline green portability | **ayiyoyoyo** (tested within support list) |

## Core difference

| Dimension | Pake-style packaging tool | ayiyoyoyo |
|---|---|---|
| Positioning | Compile-time web wrapper | Local mini-app runtime + management platform |
| Creation output | A standalone desktop application | Base + installable mini-app (appchip) |
| Local capabilities | Primarily WebView shell and browser options | JSAPI provides direct access to local capabilities such as files, SQLite, processes, clipboard, tray, hotkeys, etc. |
| Installation and upgrades | Rebuild/replace the application | Install within the manager, check for updates, roll back, preserve data |
| Creation method | Command-line / desktop configuration | Manager creation wizard; AI creation channel (in development) |
| Runtime mode | Primarily based on remote URL | Remote/local server/files/inline HTML |
| Nature of the project | Pake CLI is open source under GPL-3.0, while its desktop version is a paid product; PakePlus is MIT | MIT open source, platform free; optional services such as standalone app delivery |
| Suitable scenarios | Just a lightweight web entry point | Small tools that require local logic, data, update management, or AI generation |

> The features and pricing of Pake / PakePlus / WebCatalog will change; refer to their respective websites and repositories for specifics.

## Relationship with other solutions

- **Nativefier**: a classic web-to-desktop tool, its repository is archived; when considering alternative options that require maintenance, Pake or ayiyoyoyo can be considered.
- **WebCatalog**: A workstation with multiple accounts and spaces, and a subscription-based desktop client; if you need local file/database capabilities, it does not cover them.
- **Electron / Tauri**: they are development frameworks, not terminal products. ayiyoyoyo uses the system WebView; Electron has Chromium built-in, while Tauri uses the system WebView + Rust. Choosing a framework and choosing a mini-app platform are not the same issue.
- **Chrome / Edge's PWA / app mode**: Free, zero installation, suitable as a pure web entry point; but it cannot read/write local files, access local databases, or manage mini-app updates centrally.

## Why not Tauri, and how it differs from Tauri {#why-not-tauri}

Both the Rust edition of ayiyoyoyo and Tauri use Rust with the system WebView (WebView2 on Windows, WebKitGTK on Linux, WKWebView on macOS), so the window shell layer is technically similar. They solve different problems: Tauri is an application development framework, while ayiyoyoyo is a runtime and management platform for local appchips.

- **Tauri**: for "building one desktop application". Each app is a Rust project with its own toolchain, Tauri configuration, commands/plugins, and per-app build, packaging, signing, and distribution.
- **ayiyoyoyo**: for "install the base once, then dynamically install and manage small apps". An appchip is an HTML/JS directory — no compilation and no Rust required. The base provides a shared `__A`/`__C` JSAPI, manager, DevKit, install/uninstall/update/rollback, and preinstalled apps.

| Dimension | Tauri | ayiyoyoyo |
|---|---|---|
| Role | Desktop app development framework | Local appchip runtime + management platform |
| App development | One Rust project per app; compiled and packaged | HTML/JS appchips; zero compilation, no Rust |
| Local capabilities | App-defined commands or plugins, with configured permissions | Built-in unified JSAPI (files, storage, download, HTTP, process, tray, hotkeys, etc.) with consistent cross-platform behavior |
| Install & upgrade | Implemented per app or via Tauri Updater | Manager handles install, uninstall, update, rollback, and data preservation; the base auto-updates |
| Distribution | Each app is built, signed, and distributed separately | One portable base + dynamically installed appchips |
| Runtime dependencies | System WebView (Tauri can bootstrap it) | System WebView; the base itself is a single executable with no Python or VC++ runtime dependency |

Choose Tauri when you want to build and ship a single complete desktop application and are willing to maintain its Rust project and permission/plugin system. ayiyoyoyo is not trying to be another Tauri; it gives web/HTML appchips local capabilities and lifecycle management under one contract. For a single web wrapper, Tauri or Pake is already enough — rewriting this base for that purpose would not make sense. We keep the lightweight wry/tao WebView shell so we can fully control the portable layout, auto-update protocol, JSAPI compatibility, and size/startup characteristics.

## When to choose ayiyoyoyo

- Mini-tools need to read/write local files, SQLite, CSV, or invoke local system capabilities;
- Need to install multiple mini-apps into a manager that can install, update, rollback, and retain data;
- Want to quickly create from a URL in the manager, or let AI directly create mini-apps in the future;
- Needs green portability, compatibility with older systems, or offline intranet use (within supported systems/architecture).

## When not to choose ayiyoyoyo

- Just a minimal web desktop shell as small as possible;
- Needs SaaS capabilities such as multi-account workspaces, team spaces, cloud sync, etc.;
- Needs official ARM64 support, official code signing, or one-click installer packages (currently still in planning/next version).

Related: [What is ayiyoyoyo](/en/what-is-ayiyoyoyo) · [Quick Start](/en/getting-started) · [AI Creation Channel (in development)](/en/ai-create)

