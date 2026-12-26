---
layout: doc
title: "Advanced Usage"
description: "ayiyoyoyo performance recommendations, styling and JS injection, shortcut keys, drag-and-drop, and script development instructions."
---

# Advanced Usage {#advanced}

## Performance and cross-process calls

ayiyoyoyo runs on system WebView + native host, suitable for development efficiency tools, internal tools, and local mini-apps; not suitable for systems that demand extreme real-time performance.

Calls between the WebView (JavaScript) and the base incur a cost (approximately 1.5–2 milliseconds per cross-domain call). When efficiency is prioritized, minimize round trips:

- To read 20 small files: try to merge them into batch operations to reduce cross-domain calls within loops;
- To follow window size layout: do not use `setInterval` polling, but write `js/mainwin_on_resized.js`, and let the base notify once after the action is completed;
- Merge operations that can be combined into a single call; re-calculations are placed in child processes (`__A.process`).

## Rewriting page styling

You can manipulate DOM and CSS in injected JS, remove original site ads, unnecessary modules, and even redesign the interface.

Events after page loading are writeable in `js/mainwin_on_loaded.js`; note that `__A` is injected only after page loading completes, and if necessary, listen to `ayiyoyoyoReady` or poll `window.__A` (see [Common Questions](/en/faq)).

## Shortcut Keys and Injected JS

- **Page-internal shortcut keys** (effective only when the window gains focus): use directly `document.addEventListener('keydown', ...)`;
- **Global shortcut keys** (triggerable even when the app is not in the foreground): use [`__A.hotkey`](/en/jsapi/JsapiHotkey), purely user permissions, no administrator required; supports both built-in actions (`toggle` / `show` / `hide` / `quit` / `reload`) and page callbacks;
- Event scripts can be injected into pages and access `window`, suitable for listening to page events, handling keyboard shortcuts, etc.

## Drag-and-drop and system-level input

Web's drag-and-drop, scrolling, and special clicks can be controlled with JS (browser events such as `dragstart` / `wheel` / `pointerdown` work normally in WebView).

When simulating system-level inputs such as "operating other software," the base currently **does not have** built-in automation modules; you can first use `__A.process` to invoke external tools or system commands.

## Script development

Injection scripts in mini-apps can manipulate the page DOM and call `__A` extensions; many things a browser extension can do are also possible here, and it can also call local system APIs.

Please use these capabilities only on mini-apps/sites you trust and comply with the terms of use of the target website.

## Learning materials

- [Mini-app Overview](/en/what-is-appchip): list fields, directory structure, event scripts
- [Runtime Mode](/en/run-modes): remote / local server / file / inline HTML
- [Development Process](/en/workflow): from creation to distribution
- [JS Extensions and APIs](/en/jsapi): 19 sets of JSAPI references
- [Debugging Methods](/en/debugging): logs, DevTools, remote debugging

