---
layout: doc
---

# What is a mini-app {#what-is-appchip}

Appchip is the runtime unit on ayiyoyoyo, and each mini-app is an independent application.

## Composition of a mini-app

A mini-app is a directory containing the following files:

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

The configuration file for the mini-app, defining meta-information and configuration parameters of the mini-app. The format is as follows:

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

Field description:

| Field                                | Type   | Default value           | Description                                                    | Version       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | Unique identifier for the mini-app                                          | 26.11.11.1 |
| `name`                              | string | $id              | Name of the mini-app                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | Version number                                                  | 26.11.11.1 |
| `description`                       | string | ""               | Mini-app description                                              | 26.11.11.1 |
| `tags`                              | array  | []               | Tag list (up to 16, each no more than 12 characters); Manager filters by tags; can also be written back via `__A.appchip.setTags` | 26.12.27   |
| `author`                            | string | ""               | Author                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | Update source address (update.json), right-click menu shows "Check for Updates"     | 26.12.12.2 |
| `url`                               | string | "/"              | Entry address                                                | 26.11.11.1 |
| `html`                              | string | null             | HTML code, takes precedence over `url`                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | Window title                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | Width of the window                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | Height of the window                                                | 26.11.11.1 |
| `win_x`                             | number | null             | X coordinate in the upper left corner of the window, null indicates centered                        | 26.11.11.1 |
| `win_y`                             | number | null             | Window top-left Y coordinate, null indicates centered                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | Window minimum width, 0 indicates no restriction                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | Window minimum height, 0 indicates no restriction                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | Hide window at startup                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | Show confirmation dialog when closing                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | Make window the topmost                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | Window resizable                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | Launch fullscreen                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | Hide to tray when closing window (a default tray is created if none exists) | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | Window transparent (transparent background, requires the page to set its own transparent background)            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | Window borderless (no title bar or border; dragging/closing requires the page to handle it) | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | Full-page draggable window (used with `win_frameless`)             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | Seconds for remote site wait page timeout, 0 to disable direct navigation                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | Open target="_blank" links in system browser (false: navigate current window) | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | Allow downloads                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | Allow file links                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | Automatically open debug window in debug mode                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | Remote debug port                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | Drag area match mode                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | webview2 component path                                       | 26.11.11.1 |
| `port`                              | int    | 0                | Port number used by local service                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | Local service uses ssl                                        | 26.11.11.1 |
| `user_agent`                        | string | System default         | Specify UserAgent                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | Tour mode: does not retain browser data such as local storage, etc.                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | Proxy server address, effective only on Windows                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | Allow selected page characters                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | Does not create a data directory; attributes such as window position are not saved to disk                    | 26.12.12.2 |

::: danger Note
The mini-app identifier should be generated using a tool to avoid duplication. Those starting with `ayiyoyoyo` or `_` are for retained use and should not be used.
:::

### js/ {#js}

Serves event handling scripts.

Naming rule: `mainwin_on_<事件名>.js`

When the corresponding event triggers, this file is read and injected into the page for execution.

Supported events:

| Event      | File name                    | Trigger timing                    | Version       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | after the main window loads            | 26.11.11.1 |
| shown     | `mainwin_on_shown.js`     | after the main window appears                | 26.11.11.1 |
| maximized | `mainwin_on_maximized.js` | after the main window is maximized              | 26.11.11.1 |
| minimized | `mainwin_on_minimized.js` | after the main window is minimized              | 26.11.11.1 |
| restored  | `mainwin_on_restored.js`  | after the main window is restored from maximization/minimization | 26.11.11.1 |
| moved     | `mainwin_on_moved.js`     | after the main window is moved                | 26.11.11.1 |
| resized   | `mainwin_on_resized.js`   | after the main window is resized                | 26.11.11.1 |

Event scripts can access the `window` of a page, so they can directly manipulate the DOM and call extensions.

::: tip Tip
The moved and resized events have been throttled.

If you need to inject into web pages whose source code cannot be controlled, you can do so in mainwin_on_loaded.js.
:::

### webroot/

The root directory of a website, where front-end resources (HTML / CSS / JS / images, etc.) are stored.

- **When packaging a local website**: `webroot/` contains the website files; `url` is usually `index.html`
- **When packaging a remote website**: There is no `webroot/`; `url` is simply the remote address

### appchip.ico

Mini-app icon, optional. Place it in the same directory as `appchip.json`; there is no need to declare it in the configuration.

