---
layout: doc
---

# Debugging Method {#debugging}

ayiyoyoyo provides debugging experiences consistent with web development.

## Debug mode

Launch with `--debug` to enter debug mode (without it the runtime is in production mode):

```shell
ayiyoyoyo --appchip __default__ --debug
```

Debug mode automatically enables:

- Terminal/console output with run logs and error messages
- Browser Developer Tools (DevTools)

When launched from a terminal, logs go to that terminal; on Windows `--debug` attaches to an existing console or opens a new console window. Without `--debug` the default context menu is disabled and logging is off.

## Terminal window

The log level is controlled by the `AYIYOYOYO_LOG` environment variable (off / error / warn / info / debug); logging is off by default in production.

## DevTools

DevTools is the primary tool for debugging frontend code, consistent with Chrome's developer tools.

### How to open

- **Automatic opening**: when launching with `--debug` (can be turned off with `wv_open_devtools_in_debug: false` in `appchip.json`)
- **Manual opening**: while running with `--debug`, right-click on the page and select "Inspect"

### Common features

- **Console**: View `console.log`, execute JS
- **Elements**: View and modify DOM
- **Network**: View network requests
- **Sources**: Breakpoint debugging

For more tips, see [Chrome DevTools documentation](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## Remote debugging

Only supported on Windows (WebView2), matching the Python version (Linux/macOS ignore this field). In `appchip.json`, set `wv_remote_debugging_port` to open a remote debugging port:

```json
{
  "wv_remote_debugging_port": 9222
}
```

This field works in both production and debug mode; after setting the port you can connect to `http://127.0.0.1:9222/json` and debug the same way as a regular web application.

::: warning Do not leave this field in production
The port opens in production mode too. Remove this field after debugging, otherwise you give external programs an entry point to control the page.
:::

This feature is suitable for:

- Writing automated tests (Playwright, Selenium)
- Connecting and debugging with external tools

## Refresh and Restart

- **Refresh the page**: in debug mode, right-click on the page and select "Reload"
- **Restart the mini-app**: after changing `appchip.json` or making large code changes, close the window and launch again
