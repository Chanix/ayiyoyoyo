---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

系统托盘。

每个小应用独立持有自己的托盘，按 appchip\_id 隔离，互不干扰。
同一小应用同一时刻只有一个托盘；remove 后需要重新 create。

左键单击（Windows 上双击亦然）托盘图标会执行菜单里的默认项；
菜单未指定 default 时，基座自动补一个「显示主窗口」。

配合 appchip.json 的 win\_close\_to\_tray 使用：关闭窗口时隐藏到托盘，
进程继续运行，用户从托盘恢复窗口或退出。开启了该字段的小应用启动时，
基座会先建一个兜底托盘（显示主窗口 / 退出），所以不调 create() 也能关窗
到托盘；调了 create() 就复用同一个托盘，换成自己的图标和菜单。

后端：Windows 用 pystray；Linux 用 StatusNotifierItem（org.kde.StatusNotifierItem）
+ DBusMenu（com.canonical.dbusmenu），纯 D-Bus 实现，不依赖 X11/AppIndicator typelib，
X11 与 Wayland 会话都可用（deepin 23、KDE、带 AppIndicator 扩展的 Ubuntu GNOME 等）。
两者都不满足（如 macOS、或 Linux 上没有 StatusNotifier 宿主）时 isAvailable 返回 False，
各方法返回“不支持”。接口按全功能固定，后端可替换。

事件回传有三种方式，优先级从高到低：
1. 菜单项写 \`action: 'show'|'hide'|'quit'|'reload'\` —— 基座直接在 Python 侧执行，
   0 延迟，页面出问题也能用；
2. 菜单项写 \`onClick: function\` —— 点击时基座立刻推回页面执行，不走轮询；
3. 都不写 —— 点击事件进队列，由前端 pollEvents 轮询取
   （{type: 'menu\_click', itemId, timestamp(毫秒)}）。

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

为当前小应用创建托盘。已存在则更新图标和菜单。

::: info 注意
- options.iconBase64 可选：base64 编码的图片（兼容 data URL 前缀），
  统一缩放到 32×32；缺省时尝试使用小应用自身的图标。
- options.menu 是菜单项数组，schema 见 updateMenu。
- 菜单里没有 default 项时，基座会自动补一个「显示主窗口」。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| 返回值 | 说明 |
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

获取当前后端的托盘能力。

::: info 注意
click 表示“左键单击会触发菜单默认项”，没有独立的双击事件；
Windows 上双击的第一下同样会触发默认项。
action 表示菜单项可用内置动作（show/hide/quit/reload）；
callback 表示菜单项可以直接写 onClick 函数（点击由基座推回页面，不走轮询）。
:::

| 返回值 | 说明 |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

当前平台是否支持系统托盘。

| 返回值 | 说明 |
|:---|:---|
| boolean | 支持返回 true，否则 false。 |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

取出当前小应用托盘自上次调用以来的所有事件，并清空队列。

::: info 注意
事件结构：{type: 'menu\_click', itemId, timestamp(毫秒)}。
建议前端每 500ms 轮询一次。
:::

| 返回值 | 说明 |
|:---|:---|
| array | 事件数组；没有事件时返回空数组。 |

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

移除当前小应用的托盘。remove 后需要重新 create。

| 返回值 | 说明 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

设置托盘图标，或让图标在几张图之间闪烁。

::: info 注意
- 传字符串：静态图标，同时停止正在进行的闪烁。
- 传对象 \`{icons: \[图1, 图2\], interval: 500}\`：基座在后台线程里轮流切换这些图，
  用于「收到消息时换成对方头像并闪烁」，用户处理完再传一次静态图标即可恢复。
- 闪烁跑在基座侧，窗口隐藏到托盘后依然有效（前端定时器会被节流）。
- 图像统一缩放为 32×32，支持 PNG/JPEG 等 PIL 能打开的格式，允许带
  \`data:image/png;base64,\` 前缀。
- \`icons\` 需要 2\~8 张；\`interval\` 100\~5000 毫秒，默认 500。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| icon | string \| object | base64 图片，或 {icons, interval} 对象。 |

| 返回值 | 说明 |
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

更新当前小应用的托盘菜单。

点击后的响应方式（优先级从高到低）：
1. \`action\`：内置动作，Python 侧直接执行，0 延迟，页面出问题也能用。
   可选 'show' | 'hide' | 'quit' | 'reload'。
2. \`onClick\`：写一个函数，点击时由基座立刻推回页面执行（不走轮询）。
   页面刷新后回调会自动失效并退回事件队列。
3. 都不写：点击结果进 pollEvents 队列，由前端轮询取。
checkbox 的 checked 在重建菜单时生效，点击本身不会自动切换。

::: info 注意
菜单项 schema：
{id, label, enabled=True, checked=False, default=False,
 type: 'normal'|'checkbox'|'separator', submenu: \[\], action, onClick}
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| items | array | 菜单项数组。 |

| 返回值 | 说明 |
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
