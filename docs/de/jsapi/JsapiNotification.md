---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

Desktopbenachrichtigung.

Die Schnittstelle bietet volle Funktionen (Dringlichkeit / Icon / Sound / Aktionen / Timeout),
Eigenschaften, die der aktuelle Plattform nicht unterstützt werden, werden durch getCapabilities() gemeldet; notify behandelt diese in reduzierter Form.

Designmerkmale:
- Die Schnittstelle ist ein Vertrag – das Backend kann ersetzt werden. In Zukunft: Desktop-notifier / win11toast – nur das Backend ändern.
- Benachrichtigungen sind eine „bestmögliche“ Fähigkeit. ok=True bedeutet, dass sie an den Systembenachrichtigungsservice übermittelt wurden,
Stellt nicht dar, dass der Benutzer es unbedingt sehen wird (System-Do Not Disturb, Berechtigungsverweigerung usw. sind unsichtbar).
- Actions werden derzeit von allen Backends nicht unterstützt; notify ignoriert diesen Parameter, getCapabilities gibt false zurück.
- Backends sind plattformnativ: Windows nutzt native Win10/11-Toasts (WinRT), macOS nutzt das Mitteilungszentrum (NSUserNotificationCenter), Linux nutzt libnotify (Fallback notify-send, falls die Bibliothek fehlt).

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

Erhalten der Benachrichtigungsfunktionen des aktuellen Backends.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | Unterstützt low/normal/critical? |
| icon | boolean | Unterstützt benutzerdefinierte Icons? |
| sound | boolean | Unterstützt Ton für Benachrichtigungen? |
| actions | boolean | Unterstützt Action-Buttons? |
| timeout | boolean | Unterstützt die benutzerdefinierte Anzeigedauer? |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Unterstützt die aktuelle Umgebung Desktopbenachrichtigungen?

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Unterstützt die aktuelle Umgebung Desktopbenachrichtigungen (immer true / false zurückgeben, keine Ausnahmen werfen)? |

```javascript
const ok = await __A.notification.isAvailable();
```

## notify(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

Senden einer Desktopbenachrichtigung – sofortiger Rückgabe, ohne Blockierung der Benutzerinteraktion.

::: info Hinweis
- ok=True bedeutet, dass die Anfrage an den Systembenachrichtigungsdienst übermittelt wurde; dies garantiert nicht, dass der Benutzer sie sehen wird.
- Eigenschaften, die von der aktuellen Backend-Architektur nicht unterstützt werden, werden heruntergestuft ignoriert und führen nicht zu einem Gesamserfolgsverlust.
Zum Beispiel: Wenn actions auf allen aktuellen Backends nicht unterstützt wird, wird die Eingabe ebenfalls ignoriert.
- urgency hat Werte low / normal / critical; ungültige Werte werden als normal behandelt.
- icon ist der Pfad zum Icon – unterstützt unter Linux und Windows (Windows nutzt außerdem automatisch das Icon der aktuellen Mini-App); unter macOS ignoriert.
- sound wird bei der aktuellen Linux-Backend-Architektur nicht unterstützt und wird ignoriert; auf macOS/Windows wird die Standardtonanzeige abgespielt.
- timeout ist die empfohlene Anzeigedauer in Sekunden – nur bei der Linux-Backend-Architektur unterstützt.
- Das Windows-Backend ruft direkt den System-WinRT-Toast auf, ohne PowerShell zu starten; die Benachrichtigung wird sofort übermittelt und zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| title | string | Benachrichtigungstitel – Pflichtfeld. |
| body | string | (Optional) Benachrichtigungstext. |
| urgency | string | (Optional) Priorität low / normal / critical. Standard: normal. |
| icon | string | (Optional) Iconpfad, nur unter Linux unterstützt. |
| sound | boolean | (Optional) Wird eine Ansage abgespielt? Standard: false. |
| actions | array | (Optional) Liste der Aktionsknöpfe. Keine Unterstützung bei allen aktuellen Backends, ignoriert. |
| timeout | number | (Optional) Empfohlene Anzeigezeit in Sekunden, nur unter Linux unterstützt. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Ob bereits an das Systembenachrichtigungssystem übermittelt wurde |
| backend | string | Aktuell verwendetes Backend |
| error | string | Fehlermeldung, bei Erfolg leerer String |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

