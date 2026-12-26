---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

Verwaltung des automatischen Startens beim Systemstart.

Einstellen, Aufheben und Abfragen des automatischen Startens für eine bestimmte Mini-App.

Unterstützt:
- Windows: .lnk-Verknüpfungen im Startverzeichnis
- Linux: .desktop-Dateien im \~/.config/autostart/
- macOS: plist-Dateien im \~/Library/LaunchAgents/

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

Aufheben des automatischen Startens einer bestimmten Mini-App.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ablehnen erfolgreich. |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

Legen Sie die angegebene Mini-App als automatische Startoption fest.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Setzen erfolgreich? |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

Prüfen, ob die angegebene Mini-App bereits als automatischer Start festgelegt ist.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ist bereits festgelegt? |

```javascript
const on = await __A.autostart.isEnabled();
```

