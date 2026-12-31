---
layout: doc
title: "Quick Start"
description: "Download and launch ayiyoyoyo, get acquainted with the Mini-app Manager, and create your first mini-app."
---

# Quick Start {#getting-started}

## Download

The latest versions are uniformly released on GitHub Releases:

<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

Currently, three platform green zip packages are available (unzip and use immediately):

| Platform | Download File | Description |
|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 11 has been tested |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12.7 Intel has been tested; `.app` / DMG will be provided later |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | deepin 23 has been tested |

- There is a `.sha256` verification file next to each released asset; full platform instructions and verification methods can be found on the [Download Page](/en/download).
- Currently, it is an unsigned preview zip package; installation packages and code signing will be provided in future versions. A system security warning may occur during the first launch, which is normal.
- ARM64 is not officially supported yet.

::: tip Table of Contents Naming
Unzip it to any directory, for example `C:\ayiyoyoyo` or `/home/user/ayiyoyoyo`. Directory names should contain only English letters, digits, underscore `_`, and hyphen `-`.
:::

## Runtime Dependencies

ayiyoyoyo has tried its best to package the runtime environment; if there are startup exceptions, you can check the following system dependencies:

### Windows

Requires Windows 10 and above, relying on the system's built-in WebView2. Some stripped-down systems may require additional installation; please refer to [Distributing Applications and the WebView2 Runtime](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp) and [Downloading Microsoft Edge WebView2](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/).

### Linux

The system must have built-in WebKit2 version 2.22 or later in the GTK. For example, on Debian/Ubuntu systems:

```bash
sudo apt install gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

Other distributions use their respective package managers; please refer to the relevant documentation for details.

### macOS

Using the system's built-in WKWebView, with no additional dependencies; the current release package is for Intel x86_64, and has been tested to run on macOS 12.7.

## Launch

- **Windows**: Double-click `ayiyoyoyo.exe` in the top-level directory (launcher; will automatically invoke the main program in `bin/`).
- **Linux**: Double-click `ayiyoyoyo.desktop`, or run `bin/ayiyoyoyo` in the terminal.
- macOS: Run `bin/ayiyoyoyo` in the terminal (`.app` double-click package is not yet available).

::: tip Bin directory on Linux/macOS
`bin/ayiyoyoyo` is a startup script; the actual main program is `bin/ayiyoyoyo.bin`; start it from the top-level directory to correctly locate language packs and resources.
:::

In addition to the graphical interface, you can also launch mini-apps via the command line, see [Command-line Parameters](/en/cli-args).

## Get to know the Mini-app Manager

The first startup will open the "Mini-app Manager", a built-in mini-app used to manage other mini-apps:

Since 26.12.31 no mini-apps are preinstalled; on first launch the manager shows an empty state with New Mini-app / Install Mini-app / View Docs.

- **Top bar**: search box, sorting (name / most recently used / identifier; ascending / descending), refresh, theme switching, `设置`、`＋ 添加`.
  - Clicking `＋ 添加` expands a menu: `安装小应用` (install from link or zip) and `新建小应用` (open the creation overlay).
- **Category bar**: `全部`, `固定`, and individual tag categories (with counts). Horizontal scrolling on the category bar with the mouse wheel; when a row is incomplete, left/right arrows appear.
  - The search box filters only within the current category, and the number of items in each category changes based on the search criteria.
- **Mini-app card**: click to open; right-click can pin/unpin, edit attributes, check for updates, uninstall, etc.
- **Attribute pop-up**: allows viewing information and editing tags for regular mini-apps (up to 16 tags, each no more than 12 characters; press Enter or click "Add" to save). Built-in mini-apps do not have an independent list file; tags are non-editable.

## Create your first mini-app

1. Open the manager → `＋ 添加` → `新建小应用` to open the creation overlay;
2. Select "Package Remote Website" and paste a public URL;
3. Wait for the system to automatically identify site name, description, and icon candidates; you can modify the name, appchip id, icon, and window size;
4. Click Create; the new mini-app will open automatically; after closing it, reopen it from the manager, and your login status and data remain intact.

You can also choose "Package Local Website" or "Start from Blank." After creation, you can edit tags in the manager via right-click → "Properties"; for tags that should be used consistently over time, it is recommended to write them into the `tags` field of `appchip.json` (the new package manifest will apply when upgrading the mini-app).

## Installing and Updating Mini-Applications

- **Installation**: `＋ 添加` → `安装小应用`, paste the `update.json` address or direct link, or select a local zip file.
- **Update**: Right-click on the mini-app in the manager → "Check for Updates" (upgrade only, replace program files and retain user data).
- Bulk updates are in the manager Settings → Mini-apps; a single mini-app can be updated via right-click → More... → Check for Updates.

See [Publishing and Upgrading](/en/appchip-update) for details.

## Migration and Backup

Migration only requires copying directories:

1. Close ayiyoyoyo;
2. Copy the entire top-level directory to a new location;
3. Run the executable file in the new location.

Backup: Simply backup the entire `ayiyoyoyo/` directory; no installation is required, no registry writes are needed, and no system directories need to be cleaned up. See [Files and Directories](/en/dirs-and-files) for details.

## Uninstallation and Cleanup

- Uninstall a mini-app: Uninstall it in the manager, or delete the corresponding `appdata/appchips/<id>`, `appdata/data/<id>`, `appdata/wvdata/<id>` after closing it.
- Completely uninstall ayiyoyoyo: Simply delete the entire top-level directory.

