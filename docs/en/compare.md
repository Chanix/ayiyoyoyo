---
layout: doc
title: "Selection and Comparison: Pake vs ayiyoyoyo"
description: "What are the differences between ayiyoyoyo and Pake / PakePlus / Nativefier / WebCatalog, and when should you choose which?"
---

# Selection and Comparison {#compare}

ayiyoyoyo is not a "smaller Pake". The problems they solve overlap, but their focus differs:

- **Pake / PakePlus / Nativefier**: Compile web pages into an independent desktop application shell; the emphasis is on rapid packaging and small size.
- **ayiyoyoyo**: Local mini-app base; in addition to wrapping web pages, it enables mini-apps to read/write local files, connect to SQLite, and provides installation, update, rollback, DevKit creation, and (in development) AI creation channels.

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
| Creation method | Command-line / desktop configuration | DevKit intelligent packaging; AI creation channel (in development) |
| Runtime mode | Primarily based on remote URL | Remote/local server/files/inline HTML |
| Nature of the project | Pake CLI is open source under GPL-3.0, while its desktop version is a paid product; PakePlus is MIT | MIT open source, platform free; optional services such as standalone app delivery |
| Suitable scenarios | Just a lightweight web entry point | Small tools that require local logic, data, update management, or AI generation |

> The features and pricing of Pake / PakePlus / WebCatalog will change; refer to their respective websites and repositories for specifics.

## Relationship with other solutions

- **Nativefier**: a classic web-to-desktop tool, its repository is archived; when considering alternative options that require maintenance, Pake or ayiyoyoyo can be considered.
- **WebCatalog**: A workstation with multiple accounts and spaces, and a subscription-based desktop client; if you need local file/database capabilities, it does not cover them.
- **Electron / Tauri**: they are development frameworks, not terminal products. ayiyoyoyo uses the system WebView; Electron has Chromium built-in, while Tauri uses the system WebView + Rust. Choosing a framework and choosing a mini-app platform are not the same issue.
- **Chrome / Edge's PWA / app mode**: Free, zero installation, suitable as a pure web entry point; but it cannot read/write local files, access local databases, or manage mini-app updates centrally.

## When to choose ayiyoyoyo

- Mini-tools need to read/write local files, SQLite, CSV, or invoke local system capabilities;
- Need to install multiple mini-apps into a manager that can install, update, rollback, and retain data;
- Want to quickly create with DevKit from a URL, or let AI directly create mini-apps in the future;
- Needs green portability, compatibility with older systems, or offline intranet use (within supported systems/architecture).

## When not to choose ayiyoyoyo

- Just a minimal web desktop shell as small as possible;
- Needs SaaS capabilities such as multi-account workspaces, team spaces, cloud sync, etc.;
- Needs official ARM64 support, official code signing, or one-click installer packages (currently still in planning/next version).

Related: [What is ayiyoyoyo](/en/what-is-ayiyoyoyo) · [Quick Start](/en/getting-started) · [AI Creation Channel (in development)](/en/ai-create)

