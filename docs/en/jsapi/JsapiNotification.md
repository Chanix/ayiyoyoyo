---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

Desktop notification.

The interface covers all features (urgency / icon / sound / actions / timeout),
Features not supported by the current platform are reported by getCapabilities(), and notify will downgrade them.

Design considerations:
- The interface is a contract, the backend can be replaced. In the future, switching to desktop-notifier / win11toast only requires changing the backend.
- Notifications are a "best-effort" capability. ok=True indicates that it has been submitted to the system notification service,
does not necessarily mean the user will see it (system do-not-disturb, permission denials, etc. cannot be detected).
- actions are not supported by any current backend; notify will ignore this parameter, and getCapabilities returns false.
- Backends are native per platform: Windows uses native Win10/11 Toast (WinRT), macOS uses Notification Center (NSUserNotificationCenter), Linux uses libnotify (falling back to notify-send when missing).

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

Obtain the notification capabilities of the current backend.

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | Whether low/normal/critical is supported |
| icon | boolean | Whether custom icons are supported |
| sound | boolean | Whether notification sounds are supported |
| actions | boolean | Does it support action buttons? |
| timeout | boolean | Does it support custom display duration? |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Does the current environment support desktop notifications?

| Return value | Description |
|:---|:---|
| boolean | Does the current environment support desktop notifications (always return true / false, no exceptions are thrown)? |

```javascript
const ok = await __A.notification.isAvailable();
```

## notify(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

Send a desktop notification and immediately return, without blocking for user interaction.

::: info Note
- ok=True indicates it has been submitted to the system notification service, but does not mean the user will definitely see it.
- Features that the current backend does not support will be downgraded and ignored, which does not result in overall failure.
For example, if actions are not supported on all current backends, the input will also be ignored.
- urgency has values low / normal / critical; invalid values are treated as normal.
- icon is an icon path, supported on Linux and Windows (Windows also uses the current mini-app icon automatically); ignored on macOS.
- sound is not supported on the current Linux backend and is ignored; macOS/Windows play the default sound notification.
- timeout is the recommended display duration in seconds, supported only by the Linux backend.
- Windows backend calls the system WinRT Toast directly without starting PowerShell; the notification is submitted and returned immediately.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| title | string | Notification title, required. |
| body | string | (Optional) Notification body. |
| urgency | string | (Optional) Priority low / normal / critical. Default is normal. |
| icon | string | (Optional) Icon path, supported only on Linux. |
| sound | boolean | (Optional) Whether to play a sound notification. Default is false. |
| actions | array | (Optional) List of action buttons. Not supported by all current backends; ignored. |
| timeout | number | (Optional) Suggested display seconds, supported only on Linux. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether submitted to the system notification service |
| backend | string | Actual backend used |
| error | string | Error message; empty string when successful |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

