---
layout: doc
---

# Release & Upgrade {#appchip-update}

After completing small app development and packaging, you need to deliver it to users and later release new versions. This article explains ayiyoyoyo's small app distribution and upgrade protocol: configuring the update source, generating an update manifest, hosting files, and how users install and upgrade.

> One sentence: **A `update.json` link is both the upgrade source and the installation link.**

## Overall Process

1. In `appchip.json`, specify the version number `version` and the update address `update_url`;
2. Packaging yields a zip file;
3. Generate an update manifest `update.json` (version, zip address, sha256, size);
4. Upload the zip and `update.json` to any location that supports http/https access;
5. Send `update_url` to users—users can initially use it to "install from the link"; after installation, right-click "Check for Updates" to upgrade to subsequent versions.

## 1. Declare version and update source in appchip.json

Field descriptions are provided in [Small App Overview - appchip.json](/en/what-is-appchip#appchip-json). The two fields related to release and upgrade are:

```json
{
  "id": "myapp",
  "version": "1.0.1",
  "update_url": "https://example.com/appchip/myapp/update.json"
}
```

| Field | Description |
|---|---|
| `version` | Version number must be **numbers and dots** (e.g., `1.0.1`, `26.12.12.2`), default is `0.0.0.1`; for pre-release use the fourth digit number (e.g., `1.0.0.1`), do not use suffixes or prefixes like `-beta`, `v1.0` |
| `update_url` | Update list address for `update.json`, only supports `http` / `https`; it is recommended to use a permanently fixed address |

- If not set to `update_url` = this mini-app does not provide updates, the "Check for Updates" option will not appear in the manager's right-click menu;
- Upgrades can only be upgraded, not downgraded: the version number in the list must be higher than the local version to count as an update;
- Every release, `version` in `appchip.json` must match `version` declared in `update.json` (the protocol will validate this);
- After modifying `update_url`, you need to repackage and release it; users will switch to the new address only after installing the new version.

## 2. Packaging

Pack according to the method in [Packaging Distribution](/en/packaging) (the "Pack Mini-App" for DevKit or `__A.appchip.pack`). It is recommended to include the version number in the zip filename (e.g., `myapp-1.0.1.zip`), and **this zip is the file that will be uploaded as final**.

::: warning
`sha256` in `update.json` is calculated based on the final uploaded zip file. The zip records file timestamps, and repackaging in the same directory will result in different bytes and hashes that won't match. Do not repackage after calculating the hash or uploading.
:::

## 3. Generate update list update.json

```json
{
  "version": "1.0.1",
  "url": "myapp-1.0.1.zip",
  "sha256": "d1c4bb39cb369ba4103f2c6e2306700316d41495a9f0068556a02979e05638f6",
  "size": 324
}
```

| Field | Required | Description |
|---|---|---|
| `version` | Yes | New version number must match `^\d+(\.\d+)*$` (number and dot), otherwise the entire list is invalid |
| `url` | Yes | Download address for zip, `http` / `https`; **supports relative addresses** (resolve relative to `update.json` itself), and can also use absolute addresses on other hosts (e.g., CDN) |
| `sha256` | Yes | SHA-256 of the zip file, 64-bit hexadecimal; reject update if missing or format incorrect |
| `size` | No | Number of bytes in the zip file; verify if present, abort if mismatch |

Other fields in the list that are unknown to the client will be ignored.

Generate using one of two methods:

- **Use tools provided by the base repository** (recommended): execute from the root directory of the ayiyoyoyo-core repository

  ```
  python tools/make_update_json.py myapp-1.0.1.zip --version 1.0.1
  ```

The script reads the zip you have, calculates `sha256` / `size`, and writes `url` as a zip file name in `update.json` (relative address, suitable for zip and `update.json` being in the same directory). Add `--url https://...` when the zip is at another address. It also self-checks whether the list inside the package can be parsed, whether the `version` inside the package equals `--version`, and whether there are any `id`.
- **Generate yourself**: fill in as shown in the table above; use `sha256sum myapp-1.0.1.zip` (Linux) or `certutil -hashfile myapp-1.0.1.zip SHA256` (Windows) to calculate `sha256`.

## 4. Hosting

Any static hosting accessible via http/https is acceptable: your own server, object storage, GitHub Release assets, etc. Note the following points:

- `update.json` should have **short caching** (`Cache-Control: no-cache` or `max-age=60`), otherwise the server or CDN caches the old list, and users will never be able to check out the new version;
- The zip file name includes the version number (e.g., `myapp-1.0.1.zip`); do not replace the same URL with different content—if the content changes, change the file name;
- The zip `url` in the list can point to other hosts (for example, placing the zip on a CDN or object storage), and the client will parse it as `update.json`;
- It is recommended to use HTTPS across the entire site: `sha256` only prevents transmission corruption and mixed versions; it cannot prevent man-in-the-middle attacks that can both tamper with the list and the zip simultaneously.

## 5. User side: Installation and checking for updates

### First installation (install from a link)

1. Open the Mini-app Manager → "+ Add" → "Install mini-app…";
2. In the "Install from link" input box, paste `update_url` (the address of `update.json`) or the direct link to the zip;
3. Click "Install". The base will read the list and install the downloaded zip after verifying it with `sha256` / `size`; once installed, `update_url` is already present in the mini-app's list, and you can then check for updates.

### Upgrade (checking for updates)

1. In the Mini-app Manager, right-click the mini-app → "Check for updates";
2. When there is a new version, a confirmation box will display the version number and source domain name; after confirming, download, verify, and replace the program files;
3. Reopen the mini-app to take effect (the existing content in an open window remains unchanged).

### Behavior conventions for installation and upgrade

- Both methods only replace the program directory; the user data directory `appdata/data/<id>/` and the browser data directory `appdata/wvdata/<id>/` remain unchanged;
- If any step—download, hash verification, decompression, or list verification within the package—fails, not a single byte of the existing program directory is altered;
- Check for updates only upgrades, not downgrades; "Install from link" is an explicit installation action that allows reinstallation or reloading of the old version;
- Errors are reported when failures occur, and they do not affect already installed mini-apps;
- Tags edited by users in the manager are written back to `appchip.json`; upgrades replace the manifest file, with `tags` from the new package as the authoritative value. Tags distributed on a long-term basis should be written into `appchip.json` within the mini-app source code.

## 6. Hard protocol rules

- Version numbers can only be digits and dots; `1.1.0-beta`, `v1.1`, and `1.1.0+2` are all invalid;
- Check for updates only upgrades, not downgrades: if the manifest version ≤ the local version, it is considered "up to date";
- `sha256` is mandatory (64-bit hexadecimal), and if `size` exists, it must match;
- The zip must contain `appchip.json` (in the root directory or a single subdirectory): its `id` must equal the actual installed mini-app id, and its `version` must equal `version` declared by `update.json`;
- Only zip packages are accepted; directories are not accepted;
- IDs starting with `ayiyoyoyo` or `_` are reserved for use and cannot be used.

## 7. Frequently Asked Questions

**If update.json is changed, will users still check for updates and get the old version?**
First check the hosting-side cache: `update.json` requires a short cache; the client will request the manifest each time, but if the server or CDN caches the old manifest, it will "silent fail".

**Can I first upload the zip and then update update.json?**
It is recommended to upload a zip file first, then update `update.json`, to avoid the situation where users receive the list before the zip file has been uploaded (404).

**Can you provide a directory or web page URL directly?**
No, the protocol only accepts zip files.

**Related API**

- [`__A.appchip`](/en/jsapi/JsapiAppchip): `pack`, `checkUpdate`, `installUpdate`, `installFromUrl`

