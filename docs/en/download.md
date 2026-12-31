---
layout: doc
title: "Download ayiyoyoyo"
description: "Download the latest version of ayiyoyoyo: a green compressed package for Windows, macOS, and Linux, including SHA256 verification and system requirements."
---

# Download ayiyoyoyo {#download}

All versions of ayiyoyoyo are published on GitHub Releases; currently, a green compressed package is available (unzip and use immediately).

**Latest Version Download:** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## Choose Your Platform

| Platform | Download File | System Requirements | Status |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 and above + WebView2 | Verified (Windows 11) |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 and above Intel | Verified (macOS 12.7) |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | Verified (deepin 23) |
| Windows / Linux / macOS ARM64 | — | — | Not officially supported yet |

> Currently released as an unsigned preview package; no Windows installer, macOS `.app` / DMG, or Linux `.deb` have been provided yet; these will be added in future versions.

## After downloading

1. Download the compressed package for the corresponding platform and the `.sha256` file with the same name;
2. SHA256 checksum (optional but recommended):
   - Windows: `certutil -hashfile <文件名> SHA256`
   - Linux: `sha256sum <文件名>`
   - macOS: `shasum -a 256 <文件名>`
3. Extract to any directory, such as `C:\ayiyoyoyo` or `/home/user/ayiyoyoyo`;
4. Launch:
   - Windows: double-click the top-level `ayiyoyoyo.exe`
   - Linux: double-click `ayiyoyoyo.desktop` or run `bin/ayiyoyoyo`
   - macOS: Execute `bin/ayiyoyoyo`

Detailed steps and system dependencies are in [Quick Start](/en/getting-started).

## Upgrade and Rollback

- **Mini-app Upgrade**: Right-click the mini-app in the manager → "Check for Updates"; only replace program files, keep user data intact.
- **Base Upgrade**: in the Mini-app Manager open Settings → About → Check for Updates, then click Base Upgrade when prompted (single payload verification, previous version preserved, rollback supported). For manual replacement, close ayiyoyoyo, back up `appdata/`, replace only program files/directories, and never delete `appdata/`.
- **Base Rollback**: Run `ayiyoyoyo.exe --rollback` (Windows top-level launcher) or `bin/ayiyoyoyo --rollback` (Linux/macOS) to switch back to the version recorded in `last-good-version.txt` or the previous available version (including legacy `bin/`).
- Bulk updates are in the manager Settings → Mini-apps; a single mini-app can be updated via right-click → More... → Check for Updates.

## Version and Verification

- The GitHub Release page lists the complete package, update payload, `sha256`, and Release Notes for each platform.
- Verify the file content as the corresponding SHA-256 (64-bit hexadecimal lowercase).
- If the download is interrupted or verification fails, re-download; do not proceed with decompression and running.

## Old Versions

Historical versions can be found in the tags list on GitHub Releases:

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## Related Links

- [Quick Start](/en/getting-started)
- [Selection and Comparison] (/en/compare)
- [Frequently Asked Questions] (/en/faq)
- [Project Source Code (Documentation and Site)] (https://github.com/Chanix/ayiyoyoyo)

