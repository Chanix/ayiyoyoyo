---
layout: doc
title: "What is ayiyoyoyo?"
description: "ayiyoyoyo is a local mini-app base: turning web pages and AI tools into desktop mini-applications that can read files, run Python, connect to SQLite, and be installed and upgraded."
---

# What is ayiyoyoyo? {#what-is-ayiyoyoyo}

**ayiyoyoyo is a local mini-app base**: turning web pages and AI tools into desktop mini-applications that can read local files, run Python, connect to SQLite, and be installed and upgraded.

In one sentence: **It's not just about packaging web pages—it's also the runtime, creation, and management platform for local mini-apps.**

![ayiyoyoyo software architecture](/soft_arch.png "ayiyoyoyo 软件架构")

## What it consists of

- **Base (runtime)**: Uses the system WebView to host the interface, with 19 sets of JSAPIs (157 methods) built-in, allowing the frontend to directly call local capabilities such as Python, files, SQLite, processes, clipboard, tray, hotkeys, etc.
- **Mini-app (appchip)**: The core runtime unit on the base. Each mini-app has its own `appchip.json`, program directory, data directory, and browser data directory.
- **Mini-app Manager**: The default mini-app. Searching, sorting, pinning, categorizing by tags, installing, checking updates, editing attributes—all are handled here.
- **DevKit**: A mini-app toolset that supports intelligent packaging from URLs, packaging local websites, or creating mini-apps from blank templates.
- **Distribution and Upgrade Protocol**: A `update.json` link serves as both the upgrade source and installation link; upgrades only replace program files, retain user data, and support base rollback.

## Key Capabilities

- **Local Capabilities**: JavaScript calls Python/PyPI, reads/writes files, accesses SQLite, executes subprocesses, invokes system APIs via `__A`; it can do everything a web page can, as well as local tasks that a web page cannot.
- **Four Runtime Modes**: Remote server mode, local server mode, file mode, inline HTML mode—see [Runtime Modes](/en/run-modes) for details.
- **Mini-app Lifecycle**: Installation (zip / link), checking updates, failure without destroying existing files, upgrades preserving data; see [Release and Upgrade](/en/appchip-update) for update protocols.
- **Green Portability**: Unzip and use immediately—no registry writes, no installer dependency; migration or backup only requires copying the entire directory.
- **Cross-platform**: Windows / Linux / macOS; verified in real machines on macOS 12.7 Intel, deepin 23, and Windows 11 (ARM64 is not yet officially supported).
- **Tags and Categories**: The `tags` field of `appchip.json` (up to 8 fields, each no more than 12 characters); the manager's category bar supports filtering and counting by "All / Pinned / By Tag".
- AI Creation Channel (in development): Plans to enable AI to directly create, validate, install, and manage mini-apps via CLI, templates, Agent Skills, and MCP; see [AI Creation Channel](/en/ai-create) for details.

## Who is it for

- Users who want to package their favorite websites into desktop mini-applications while retaining login data and local data;
- Developers who need to turn local HTML / Python tools into installable, updatable mini-apps;
- Efficiency users who need to manage multiple mini-apps and want controllable installation and upgrade processes;
- People who want to generate local tools with AI instead of adding another web tab (the AI channel is in development).

If you only need the smallest web desktop shell, Pake / PakePlus may be more suitable; a full comparison can be found in [Selection and Comparison](/en/compare).

## Security risks

ayiyoyoyo uses built-in browser components within the system and provides extensions for operating on local resources, so certain security software may report risky behaviors; this is determined by the functionality and operation mechanism, not a virus or Trojan.

Mini-apps are provided by ayiyoyoyo or third parties, and ayiyoyoyo cannot guarantee the features and purposes of each mini-app. The current version does not have a permission sandbox: mini-apps can access resources under the current user's permissions; when wrapping remote websites, the remote pages can also use the injected `__A` capabilities. **Please only run mini-apps and websites you trust.**

## Licensing and fees

ayiyoyoyo uses the MIT license, and the platform is free and open-source. You are responsible for the use of the software and any potential consequences; ayiyoyoyo does not provide any express or implied warranties.

If you wish to support the project, you can submit issues in the repository, share your experience with using it, or sponsor development. ayiyoyoyo ~

