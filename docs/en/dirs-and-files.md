---
layout: doc
title: "Files and Directories"
description: "Explanation of the top-level directory, bin runtime, and mini-app data directory for ayiyoyoyo."
---

# Files and Directories {#dirs-and-files}

ayiyoyoyo is a green software; all files are in the same directory, with the general structure as follows:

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

The top-level directory can be placed anywhere, for example, `C:\ayiyoyoyo`. In documentation, `ayiyoyoyo/` refers to this top-level directory.

::: tip Since 26.12.31 no mini-apps are preinstalled; `appchips/` starts empty and only mini-apps installed or created by the user appear here.
:::

::: tip Launcher
The `ayiyoyoyo.exe` at the top level of Windows is a very small launcher; it sets the working directory to the top-level directory and then launches the main program in `bin/`.

In Linux/macOS, `bin/ayiyoyoyo` is a launch script and the actual runtime is `bin/ayiyoyoyo.bin`; launch from the top-level directory or the script so the runtime files in `bin/` are found correctly.
:::

## ayiyoyoyo/bin/

Contains the runtime binaries and metadata. Base upgrades replace `bin/` (the updater downloads and verifies first; failures roll back).

ayiyoyoyo has a single runtime entry point (a single Rust executable):

- Production mode: launch `ayiyoyoyo` / `ayiyoyoyo.exe` directly
- Debug mode: add `--debug` to enable debug logs, DevTools, the default context menu and debug shortcuts
- Windows runtime is `bin/ayiyoyoyo.exe`; Linux/macOS use `bin/ayiyoyoyo` launch script + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

Current base version, platform, and build fingerprint runtime_id information, read at startup and during updates. `bin/` also contains license and third-party notice files such as `LICENSE` and `THIRD_PARTY_NOTICES.txt`.

## ayiyoyoyo/appdata/

Stores all runtime data.

### ayiyoyoyo/appdata/appchips/

All installed mini-apps are stored, with each mini-app having its own subdirectory whose name is the mini-app's identifier (appchip id).

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip By default, mini-apps are not in this directory.
The "Mini-app Manager" (`__default__`) is an embedded mini-app compiled into the program; it **will not** generate a directory under `appchips/`. You will only see `data/__default__/` and `wvdata/__default__/`, which contain its data and cache.
:::

### ayiyoyoyo/appdata/data/

Stores data for each mini-app, with each mini-app having its own subdirectory.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

Stores webview data for each mini-app (cache, cookies, localStorage, etc.), with each mini-app having its own subdirectory.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## Migration, backup, and cleanup

- Backup/migration: after closing ayiyoyoyo, simply copy the entire top-level directory;
- Uninstall a mini-app: delete the corresponding `appchips/<id>`, `data/<id>`, `wvdata/<id>`;
- Completely uninstall: delete the entire top-level directory, without writing to the registry or leaving system junk.

