---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

System-level global hotkeys.

Uses regular user permissions across all three platforms; no administrator / root required. Implemented for Windows and Linux (X11);
Currently not supported on Linux (Wayland) or macOS; \`isAvailable()\` will provide the reason.

Trigger distribution matches the tray; three-level priority:

1. \`action\`: built-in actions (show / hide / toggle / quit / reload), executed on Python side, 0 delay;
2. \`onClick\`: function callbacks, base pushes back the page (functions within the page will automatically be replaced with id and passed to the base);
3. None provided: events enter the queue; frontend uses \`pollEvents()\` to retrieve them.

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Queries whether the current environment can register global hotkeys.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Success of the call is fixed as true. |
| supported | boolean | Whether the current environment can register global hotkeys. |
| backend | string | Backend identifier, win32 / x11 / unsupported. |
| reason | string | Reason when unavailable (Wayland, no DISPLAY, macOS not implemented, etc.); empty string when available. |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

List currently registered hotkeys.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Success of the call is fixed as true. |
| items | array | Each item contains four fields: id, combo, action, hasCallback. |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Retrieve trigger events that have not yet been delivered (used only for id; no action/onClick provided).

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Success of the call is fixed as true. |
| events | array | Each item contains type (fixed hotkey), id, combo, action, timestamp (milliseconds). |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

Register a global hotkey.

::: info Note
options field:
- \`id\` (str): hotkey identifier; duplicate registration of the same id will first cancel the old one.
- \`combo\` (str): Combo key, such as \`Ctrl+Alt+K\`, modifier key + primary key.
- \`action\` (str, optional): Built-in action: show / hide / toggle / quit / reload, executed on the Python side.
- \`onClick\` (function, optional): Page function called when triggered; if provided alongside action, action takes precedence.
- \`callback\` (str, optional): Internal use; callback id generated after the page function bridge.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| options | object | Configuration item; see below for fields. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether registration was successful. |
| id | string | Hotkey identifier, returned as-is. |
| combo | string | On success: normalized combo key format (e.g., Ctrl+Alt+K). |
| reason | string | Failure reason: conflict / unsupported / invalid_combo / unknown_action. |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

Unregister a hotkey.

| Parameters | Type | Description |
|:---|:---|:---|
| rid | string | id used during registration; if it does not exist, it is treated as successful. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Success of the call is fixed as true. |
| removed | boolean | Whether a existing hotkey has actually been logged out; false if it does not exist. |

```javascript
await __A.hotkey.unregister('toggle');
```

