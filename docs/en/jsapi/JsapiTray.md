---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

System tray.

Each mini-app has its own tray, isolated by appchip_id, with no interference between them.
The same mini-app has only one tray at any given moment; after remove, it needs to be recreated.

Left-clicking (double-clicking on Windows is also the same) on the tray icon executes the default item in the menu;
When the menu does not specify default, the base automatically adds "Show main window".

Used with win\_close\_to\_tray in appchip.json: when closing a window, it hides it into the tray,
the process continues running, and the user restores the window from the tray or exits. For mini-apps that enable this field, when they start up,
the base first creates a fallback tray (show main window / exit), so closing the window can also be done without calling create().
Go to tray; after calling create(), reuse the same tray with your own icon and menu.

Backend: Windows uses pystray; Linux uses StatusNotifierItem (org.kde.StatusNotifierItem)
+ DBusMenu (com.canonical.dbusmenu), pure D-Bus implementation, does not rely on X11/AppIndicator typelib,
Both X11 and Wayland sessions are supported (deepin 23, KDE, Ubuntu GNOME with AppIndicator extension, etc.).
When neither satisfies requirements (e.g., macOS, or when StatusNotifier host is not available on Linux), isAvailable returns False,
Each method returns "Unsupported". The interface is fully functional and fixed; the backend can be replaced.

There are three ways to return events, from highest to lowest priority:
1. Write \`action: 'show'\|'hide'\|'quit'\|'reload'\` for menu items — the base executes directly on the Python side,
0 delay; works even if the page has issues;
2. Write \`onClick: function\` for menu items — when clicked, the base immediately pushes back to the page for execution without polling;
3. Neither write — the click event enters the queue and is polled by the frontend's pollEvents method
({type: 'menu\_click', itemId, timestamp(ms)}).

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

Create a tray for the current mini-app. If it already exists, update the icon and menu.

::: info Note
- options.iconBase64 Optional: base64-encoded image (compatible with data URL prefix),
Resize to 32×32; by default, try to use the mini-app's own icon.
- options.menu is an array of menu items, schema see updateMenu.
- If there is no default item in the menu, the base automatically adds one for "Show Main Window".
:::

| Parameters | Type | Description |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| Return value | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.create({
    title: '我的应用',
    menu: [
        {label: '显示主窗口', action: 'show', default: true},
        {label: '打开设置', onClick: () => showSettings()},
        {label: '退出', action: 'quit'},
    ],
});
```

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

Get the current backend's tray capabilities.

::: info Note
click means "left-click triggers the default menu item"; there is no separate double-click event;
On Windows, the first double-click also triggers the default item.
action indicates that the menu item has built-in actions (show/hide/quit/reload);
callback means the menu item can directly contain a onClick function (click is pushed back to the page by the base, without polling).
:::

| Return value | Description |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Whether the current platform supports system tray.

| Return value | Description |
|:---|:---|
| boolean | Supports returning true; otherwise false. |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Retrieve all events from the current mini-app tray since the last call and clear the queue.

::: info Note
Event structure: {type: 'menu_click', itemId, timestamp(milliseconds)}.
It is recommended to poll the frontend every 500ms.
:::

| Return value | Description |
|:---|:---|
| array | Event array; return an empty array when there are no events. |

```javascript
setInterval(async () => {
    const events = await __A.tray.pollEvents();
    for (const e of events) {
        if (e.type === 'menu_click' && e.itemId === 'quit') {
            await __A.runtime.exit();
        }
    }
}, 500);
```

## remove() <Badge type="tip" text="Since 26.12.12.1" /> {#remove}

Remove the tray of the current mini-app. After remove, create it again is required.

| Return value | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

Set the tray icon, or have the icon flicker between several images.

::: info Note
- Pass a string: static icon, while stopping the ongoing flickering.
- Pass an object \`{icons: \[图1, 图2\], interval: 500}\`: the base switches these images in turns on background threads,
for "switch to the other's avatar and flicker when a message is received"; after the user processes it, passing a static icon again restores the state.
- Flickering runs on the base side; it remains effective even after the window is hidden into the tray (the frontend timer will be throttled).
- Images are uniformly scaled to 32×32, supporting formats that PIL can open such as PNG/JPEG, allowing
\`data:image/png;base64,\` prefix.
- `icons\` requires 2–8; `interval\` 100–5000 milliseconds, default 500.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| icon | string \| object | base64 image, or {icons, interval} object. |

| Return value | Description |
|:---|:---|
| object | {ok, error} |

```javascript
// 静态图标
await __A.tray.setIcon(myIconB64);

// 收到消息：换成对方头像并闪烁，用户读完后恢复
await __A.tray.setIcon({ icons: [avatarB64, normalB64], interval: 500 });
await __A.tray.setIcon(normalB64);
```

## updateMenu(items) <Badge type="tip" text="Since 26.12.12.1" /> {#updateMenu}

Update the current mini-app tray menu.

Click response methods (highest priority to lowest):
1. `action\`: Built-in action, executed directly on the Python side, 0 delay, works even if the page has issues.
Optional 'show' \| 'hide' \| 'quit' \| 'reload'.
2. `onClick\`: Write a function that, when clicked, is immediately pushed back by the base and executed on the page (no polling).
The callback after page refresh will automatically become invalid and be returned to the event queue.
3. If not written: Click results go into the pollEvents queue and are polled by the frontend.
The checked state of a checkbox takes effect when the menu is rebuilt; clicking itself does not toggle it automatically.

::: info Note
Menu item schema:
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| Parameters | Type | Description |
|:---|:---|:---|
| items | array | Menu item array. |

| Return value | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.updateMenu([
    {label: '显示主窗口', action: 'show', default: true},
    {type: 'separator'},
    {label: '打开设置', onClick: () => showSettings()},
    {label: '退出', action: 'quit'},
]);

// 也可以完全不用上面两种，走轮询：
await __A.tray.updateMenu([{id: 'about', label: '关于'}]);
```

