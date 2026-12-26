---
layout: doc
---

# Packaging and Distribution {#packaging}

After the mini-app development is complete, package it into a zip file and distribute to users.

## Packaging

Use DevKit's "Package Mini-App" feature to package.

### Packaging Steps

1. Open DevKit and select "Package Mini-App"
2. Select the mini-app to be packaged from the drop-down list
3. Choose the output directory
4. Click "Package"

### Packaged Output

The product is a zip file with the fixed filename `<appchip-id>.zip`.

Directory structure inside the zip:

```
<appchip-id>.zip
└─ <appchip-id>/
   ├─ appchip.json
   ├─ appchip.ico
   ├─ js/
   └─ webroot/
```

During packaging, **all files under the mini-app directory will be compressed**, without any exclusion. Developers must ensure the directory is clean and do not include content such as `.git`, `node_modules`, or temporary files that are not required for distribution.

### Output path

The output directory is selected by the user, and the final file is `<输出目录>/<appchip-id>.zip`. If a file with the same name already exists, it will be overwritten directly.

## Distribution

There are two distribution methods.

### File-based distribution

Send `<appchip-id>.zip` directly to users. Users can select local zip installation in the "Mini-app Manager".

Suitable for:

- Internal sharing
- Sending via email or IM
- Storing in cloud drives or shared directories

### Distribution from link

Place `<appchip-id>.zip` on a server or static hosting (GitHub Release, Cloud Object Storage, etc.), users paste the link; the base automatically downloads and installs it.

If an update list `update.json` is also prepared, you can directly send its address (`update_url`) to users—the same link can be used for initial installation as well as for subsequent "Check for Updates" upgrades. The list format, hosting requirements, and full process are described in [Release and Upgrade](/en/appchip-update).

Suitable for:

- Public release
- We hope users get the latest version

Installation from a link will verify `sha256` / `size` according to the list (if provided), but **no signature verification is performed** (the identity of the publisher is not validated).

## Installation process

Users install it in the "Mini-app Manager" (top bar "＋ Add" → "Install Mini-app…"):

**From file**:

1. Click the "Select" button and choose a local zip
2. Click "Install"

**From link**:

1. Enter the `update.json` address (or direct zip link) in the "Install from link" input field
2. Click "Install"

After installation completes, the mini-app appears in the "Installed" list.

## Overwrite installation

If the target appchip id already exists, installation will **overwrite** the old version's program directory.

Data directories (`appdata/data/<id>/`) and webview data directories (`appdata/wvdata/<id>/`) **remain unchanged**, so user data is not lost.

**Overwriting installation is also a way to update mini-apps**—re-pack the new version, and users just need to reinstall it. Mini-apps configured with `update_url` also support "Check for Updates" via the right-click menu in the manager to compare versions and upgrade, see [Release and Upgrade](/en/appchip-update) for details.

## Uninstall

Delete the mini-app in the "Mini-app Manager". There are two modes:

- **Only delete the program**: Keep the data directory for easy continued use after reinstallation
- **Completely delete**: Delete along with the data directory and webview data directories
