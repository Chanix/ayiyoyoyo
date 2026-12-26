---
layout: doc
title: "Advanced Usage"
description: "ayiyoyoyo performance recommendations, styling and JS injection, shortcut keys, drag-and-drop, and script development instructions."
---

# Advanced Usage {#advanced}

## Performance and cross-process calls

ayiyoyoyo runs on system WebView + Python, suitable for development efficiency tools, internal tools, and local mini-apps; not suitable for systems with extreme real-time requirements.

The call between WebView (JavaScript) and the base (Python) incurs a cost (approximately 1.5–2 milliseconds per cross-process call). When pursuing efficiency, minimize round trips:

- To read 20 small files: do not loop calling `__A.fs.readText` 20 times; instead, use `__A.python.exec` once on the Python side to finish reading before returning;
- To follow window size layout: do not use `setInterval` polling, but write `js/mainwin_on_resized.js`, and let the base notify once after the action is completed;
- Operations that can be merged into a single call should be merged, and re-computation should be placed in Python or a subprocess.

## Rewriting page styling

You can manipulate DOM and CSS in injected JS, remove original site ads, unnecessary modules, and even redesign the interface.

Events after page loading are writeable in `js/mainwin_on_loaded.js`; note that `__A` is injected only after page loading completes, and if necessary, listen to `ayiyoyoyoReady` or poll `window.__A` (see [Common Questions](/en/faq)).

## Shortcut Keys and Injected JS

- **Page-internal shortcut keys** (effective only when the window gains focus): use directly `document.addEventListener('keydown', ...)`;
- **Global shortcut keys** (triggerable even when the app is not in the foreground): use [`__A.hotkey`](/en/jsapi/JsapiHotkey), purely user permissions, no administrator required; supports both built-in actions (`toggle` / `show` / `hide` / `quit` / `reload`) and page callbacks;
- Event scripts can be injected into pages and access `window`, suitable for listening to page events, handling keyboard shortcuts, etc.

## Drag-and-drop and system-level input

Web's drag-and-drop, scrolling, and special clicks can be controlled with JS (browser events such as `dragstart` / `wheel` / `pointerdown` work normally in WebView).

When you need to simulate system-level input like "operating other software," the base currently **does not** have built-in automation modules; you can first use `__A.process` to call external tools, or invoke system APIs in `__A.python`.

## Script development

Injection scripts in mini-apps can manipulate the page DOM and call `__A` extensions; many things a browser extension can do are also possible here, and it can also call local system APIs.

Please use these capabilities only on mini-apps/sites you trust and comply with the terms of use of the target website.

## Learning materials

- [Mini-app Overview](/en/what-is-appchip): list fields, directory structure, event scripts
- [Runtime Mode](/en/run-modes): remote / local server / file / inline HTML
- [Development Process](/en/workflow): from creation to distribution
- [JS Extensions and APIs](/en/jsapi): 19 sets of JSAPI references
- [Debugging Methods](/en/debugging): logs, DevTools, remote debugging

