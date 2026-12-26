---
layout: doc
---

# Runtime mode {#run-modes}

ayiyoyoyo supports four modes, which differ in "page origin," "whether a local service is needed," and "which browser capabilities are available." Determined by `url` of `appchip.json`
Determined by the `html` field.

## Mode Overview

| Modes       | Listing Syntax                        | Page Origin                | Local Service | Typical Scenarios                         |
|:-----------|:--------------------------------|:------------------------|:--------:|:---------------------------------|
| Remote Server | `"url": "https://example.com/"` | Remote Website                |    No    | Turn the Website into a Desktop App               |
| Local Server | `"url": "/"` or `"index.html"`  | `webroot/` Directory         |  **Yes**  | Vue / React Build Outputs, Multi-file Website |
| File       | `"url": "file://index.html"`    | Individual File under `webroot/` |    No    | Single-file, Fully Inline Mini-tool           |
| Inline       | `"html": "HTML code..."`        | HTML Code String         |    No    | base built-in or mini-app               |

## 1. Remote server mode {#remote-mode}

```json
{
  "url": "https://ayiyoyoyo.pages.dev/"
}
```

The page is entirely from a remote website; ayiyoyoyo only provides the window and local capabilities.

- Logins, cookies, and IndexedDB are all stored in `appdata/wvdata/<小应用id>/`, one copy per mini-app, with no interference — having two copies of the same website is like having two unrelated accounts.
- To add features to a website, inject scripts using `js/mainwin_on_loaded.js`: DOM operations, calling `__A` are both possible.
- No need for `webroot/`.

This is the most convenient mode and the most common usage.

### Slow sites will not be treated as frozen.

If a remote server responds slowly, the browser kernel can only draw a background color before the first byte arrives; users will see a static blank area, no difference from a frozen state.
So in this mode, the base will:

1. First display a built-in waiting page (app name + `正在连接 <域名>` + spinning circle), with content immediately in the window;
2. Backgroundly probe whether the site is reachable (HEAD request, 5-second timeout):
   - If reachable → automatically navigate to the actual site; the title bar temporarily displays "Loading…";
   - Domain name resolution failure / connection denied / connection timeout → the waiting page becomes a failure state, states the reason, and provides a "Retry" button;
   - It's just that the certificate chain doesn't match (the certificate libraries used by the host and browser kernel are different) → navigation still proceeds, leaving it to the kernel to decide.

If navigation exceeds `win_url_timeout` seconds (default 30) without completion, switch to an error page instead of waiting indefinitely.
Setting this field to `0` can turn off the entire wait page and return to the old behavior of "direct navigation."

::: tip The mini-app doesn't need to do anything.
The wait page, probing, and timeout are all handled by the base; the mini-app only needs to write `"url": "https://..."` for it to be automatically enabled.
Field descriptions can be found in [Mini-App Overview - appchip.json](/en/what-is-appchip#appchip-json).
:::

## II. Local server mode

```json
{
  "url": "/"
}
```

The base will start a local HTTP service (bottle) that exposes the `webroot/` directory, and pages are accessed via `http://127.0.0.1:<端口>/`.

`url` supports subpaths:

| Writing method                           | Actual loading                                       |
|:-------------------------------|:-----------------------------------------------|
| `"/"` or not writing                   | `webroot/index.html` (accessing the directory automatically finds the default document) |
| `"index.html"`                 | `webroot/index.html`                           |
| `"sub/"` or `"sub/index.html"` | Contents under `webroot/sub/`                        |

**Key point: There is a real HTTP origin here**, so all the browser capabilities required by modern frontend products are available:

- `<script type="module" src="./assets/index-xxxx.js">`
- Dynamic `import()`, code分包
- `fetch('./data.json')` reads local resources
- Web Worker, WASM
- Service Worker

The build artifacts of frameworks such as Vue, React, and Svelte must use this pattern.

The port is controlled by the `port` field; by default, `0` indicates random allocation on each startup; the `ssl` field controls whether HTTPS is used.

::: warning The port is random.
The port each time it starts can be different, which means the page origin will change. Therefore, **any browser storage bound to the origin will become invalid**:

- `localStorage`, `sessionStorage`, `IndexedDB`, `Cookie`

When persistent data is required, please consistently use [`__A.storage`](/en/jsapi/JsapiStorage); it is isolated per mini-app and is independent of ports.
:::

::: tip Single-page applications (SPA) use hash-based routing.
In the local server mode, missed paths are not rolled back to `index.html`, so:

- `vue-router` uses `createWebHashHistory()`; do not use `createWebHistory()`
- `react-router` uses `HashRouter`; do not use `BrowserRouter`

Otherwise, refreshing on the secondary path will result in a 404.
:::

## III. File Mode

```json
{
  "url": "file://index.html"
}
```

`file://` is a path relative to `webroot/`; the base converts it into `file:///...` for direct loading, **without providing any local services**.

Advantages: faster startup, does not occupy ports, no service processes.

The cost is restrictions on `file://` sources by browsers. Measured (Chromium / WebView2 same-origin kernel):

| Capabilities                                       | Under file://                          |
|:-------------------------------------------|:------------------------------------|
| Inline `<script>`                            | ✅ Available                             |
| Inline `<script type="module">`              | ✅ Available                             |
| External `<script type="module" src="./x.js">` | ❌ Not executed (source is `null`, blocked)    |
| `fetch('./data.json')`                     | ❌ Failed                             |
| `new Worker('./w.js')`                     | ❌ Rejected (source is `null`)              |
| Calling local capabilities via `__A`                    | ✅ Available (via base bridging, independent of page source) |

So the **file mode is only suitable for mini-apps where all content resides in a single file**: CSS and JS are all inline, with no reference to any external files.

::: danger Do not store data in the browser under file://
All `file://` pages share the same `null` source; `localStorage` is neither reliable nor will it transmit data across multiple mini-apps. For persistence, use `__A.storage`.
:::

## IV. Inline mode

```json
{
  "html": "<!DOCTYPE HTML><html><body><h1>Hello World</h1></body></html>"
}
```

Simply write the HTML string directly into the manifest; this has higher priority than `url`. No `webroot/` directory is required, nor any services.

Suitable for: base's own pages (Mini-app Manager, error messages page), fixed pages with little content that require minimal modification.

Since these are strings written permanently into the manifest, they are not suitable for large frontend code — as the code grows, the manifest becomes unmaintainable.

## How to choose

Choose based on page format, not personal preference:

| Your output                                 | Which mode to select                                 |
|:-----------------------------------------|:-------------------------------------------|
| A single website, wrapped exactly as it is                       | Remote server mode                             |
| A website, to be enhanced                     | Remote server mode + `js/mainwin_on_loaded.js` |
| `dist/` outputs for Vue / React / Svelte     | Local server mode                             |
| Multiple JS / CSS files, with static resources such as images and fonts | Local server mode                             |
| One HTML file, with styles and scripts all inline         | File mode                                   |
| One or two lines of HTML, fixed content                    | Inline mode                                   |

## Consistent rules and recommendations

Regardless of which mode is chosen, the following three always hold:

1. **The JS extension object `__A` behaves identically in all four modes** — injection occurs after page load, regardless of where the page comes from.
2. **Event injection scripts (`js/mainwin_on_*.js`) are usable in all four modes**, with identical syntax and timing.
3. **Data persistence is uniformly handled using [`__A.storage`](/en/jsapi/JsapiStorage)**; do not rely on browser storage.

