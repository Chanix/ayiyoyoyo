---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

Auto-start management.

Set, cancel, and query auto-start for the specified mini-app.

Supported:
- Windows: .lnk shortcuts in the startup directory
- Linux: .desktop files in ~/.config/autostart/
- macOS: plist files in ~~/Library/LaunchAgents/

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

Disable the specified mini-app startup.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| boolean | Is the disable successful? |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

Set the specified mini-app to start at boot.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| boolean | Is the set successful? |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

Query whether the specified mini-app has been set to start at boot.

| Parameters | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optional) Mini-app identifier. Default is null (i.e., the current mini-app). |

| Return value | Description |
|:---|:---|
| boolean | Has it been set? |

```javascript
const on = await __A.autostart.isEnabled();
```

