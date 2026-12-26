---
layout: doc
title: "Common Questions"
description: "ayiyoyoyo Product and Development Common Questions: Differences from Pake, system support, tags, data location, AI channel, and technical troubleshooting."
---

# Common Questions {#faq}

## Product-Related

### What's the difference between ayiyoyoyo and Pake / Nativefier?

Pake and Nativefier primarily compile web pages into desktop shells; ayiyoyoyo, in addition to wrapping web pages, also enables mini-apps to read/write local files, connect to SQLite, and manage system installation, updates, and rollbacks. When only a minimal web shell is needed, Pake / PakePlus are more appropriate; choose ayiyoyoyo when local capabilities and long-term management are required. A complete comparison can be found at [Selection & Comparison](/en/compare).

### Do I have to know how to code?

Not necessarily. DevKit can create mini-apps from URLs, and the manager can install, update, and edit attributes; to use advanced capabilities such as local files and databases, or let AI write code, you can then write additional code.

### Is it free?

ayiyoyoyo base and manager use the MIT protocol, with the platform free and open source. There are no pay-per-use fees, Pro creation quotas, or paywalls; the repository welcomes issues, feedback, and sponsorships.

### Which systems are supported?

Currently supported are Windows 10/11 x64, macOS Intel (tested with 12.7), Linux x86_64 (tested with deepin 23). ARM64 is not officially supported yet; Windows installers, macOS `.app`/DMGs, and code signing are planned for future versions.

### Where are mini-apps' data stored?

Stored in `appdata/data/<appchip-id>/` under the ayiyoyoyo directory; browser caches and login states are in `appdata/wvdata/<appchip-id>/`. Data remains after closing and restarting; upgrading a mini-app retains data; migration or backup only requires copying the entire top-level directory.

### How do you use tags?

- Mini-applications can write `tags` inside `appchip.json` (a string array, up to 8 items, each no more than 12 characters);
- You can also edit tags in the Manager via right-click → "Properties"; after saving, they will be written back into that mini-app's `appchip.json`;
- Categories are filtered by "All / Fixed / Each Tag" and the count is displayed; search is effective within the current category;
- Built-in mini-apps have no separate manifest file and cannot edit tags;
- When a mini-app is upgraded, `appchip.json` from the new package will take precedence; to permanently retain the initial tag, write it into `appchip.json` in the mini-app source code.

### When can AI Creation be used?

It is currently in Phase 1.5 development, with plans to offer command-line, templates, Agent Skills, and MCP; upon completion, the homepage will switch from "In Development" to the official entry point, accompanied by a real demo. Details are available at [AI Creation Channel](/en/ai-create).

## Development and troubleshooting

### localStorage IndexedDB Cookie

ayiyoyoyo uses a random port when starting the local server by default; browser engines (such as WebView2 or WebKit) will treat this as a brand-new origin.

Due to browser security policies, localStorage, IndexedDB, and Cookies are isolated based on "protocol + domain + port", which causes all local persistent data to become invalid upon the next startup.

How to solve:

- Specify the port in `port` via the `appchip.json` field;
- Discontinue using localStorage, IndexedDB, and Cookies;
- Use the built-in data storage solution in ayiyoyoyo (`__A.storage`, `__A.fs`, `__A.sqlite3`, etc.).

### Vue

Vue Router primarily has three routing modes: Hash, HTML5 / History, and Memory / Abstract. Note that in the `url` field of `appchip.json`, enter the correct value, such as `"/"`.

### The position, size, and title of the window do not take effect

It's highly likely that the field name prefix was written incorrectly. The base only recognizes new field names starting with `win_` / `wv_`; the old version's `main_win_*` prefix has been ignored, and unknown keys in `appchip.json` will not throw an error—they will simply run silently using default values.

Typical symptom: The list says `"main_win_width": 1024`, but the actual window is still 800×600.

Just adjust it according to the field table in [Mini-app Introduction - appchip.json](/en/what-is-appchip#appchip-json).

### Opening remote websites is very slow and always results in a white screen.

The base already includes a waiting page and timeout fallback in remote mode (it will provide reasons and a "Retry" button if domain resolution fails or the connection times out), so it won't stay stuck on a white screen indefinitely. If you still find it slow, that's a problem with the site's own response speed.

Details about the `win_url_timeout` field are in [Runtime Mode - Remote Server Mode](/en/run-modes#remote-mode).

### The `__A` in the page is undefined.

`__A` (`window.ayiyoyoyo.api`) is injected only after the page has loaded. These two scenarios will overlap:

- The script runs before injection — listening for `ayiyoyoyoReady` events, or polling `window.__A`;
- The page is in the **subframe** (for example, `iframe srcdoc`) — `__A` only injects into the main frame; the subframe inherently does not have it.

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

### Should the mini-app version number align with the base version?

**No, they are completely independent.** `version` for `appchip.json` is the mini-app's own version, set at will (for example, `1.0.0`); the base version (such as `26.12.27`) has nothing to do with it. The built-in "Mini-app Manager" displays the base version, not the mini-app version.

### Why isn't there a "Update All"?

The current version removed the batch update button to avoid blocking the interface for long periods when the network is slow; please right-click on a single mini-app in the manager → "Check for Updates" to update one by one. Failed updates do not affect other mini-apps.

