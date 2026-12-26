---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

Systemweite globale Hotkeys.

Drei Plattformen nutzen die Berechtigungen eines normalen Benutzers; kein Administrator-/root-Benutzer erforderlich. Windows und Linux (X11) sind bereits implementiert;
Linux (Wayland) und macOS unterstützen derzeit nicht, \`isAvailable()\` gibt den Grund an.

Auslösen der Verteilung entspricht dem Tray-Workflow, dreistufige Priorität:

1. \`action\`: integrierte Aktionen (show / hide / toggle / quit / reload), Ausführung auf Python-Seite, 0 Verzögerung;
2. \`onClick\`: Funktionen-Rückrufe, Basis sendet die Seite zurück (Funktionen in der Seite werden automatisch durch id ersetzt und an die Basis übergeben);
3. Keine gibt es: Ereignisse werden in die Warteschlange gelegt, \`pollEvents()\` wird von der Frontend-Seite genutzt, um sie abzurufen.

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Prüft, ob die aktuelle Umgebung globale Hotkeys registrieren kann.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolg der Aufruf, fest auf true. |
| supported | boolean | Ob die aktuelle Umgebung globale Hotkeys registrieren kann. |
| backend | string | Backend-Identifikator, win32 / x11 / unsupported. |
| reason | string | Ursachen für Unverfügbarkeit (Wayland, kein DISPLAY, macOS nicht implementiert usw.); bei Verfügbarkeit leerer String. |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

Liste der aktuell registrierten Hotkeys.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolg der Aufruf, fest auf true. |
| items | array | Jedes Element enthält die Felder id, combo, action und hasCallback. |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Extrahiere noch nicht versendete Trigger-Ereignisse (verwende nur id, wenn action/onClick nicht angegeben sind).

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolg der Aufruf, fest auf true. |
| events | array | Jedes Element enthält type (fixe Hotkey), id, combo, action und timestamp (in Millisekunden). |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

Registriere eine globale Hotkey.

::: info Hinweis
Option-Feld:
- \`id\` (str): Hotkey-ID; Wiederholte Registrierung derselben id löscht zuerst die alte.
- \`combo\` (str): Kombinierte Taste, z. B. \`Ctrl+Alt+K\`, Modifikatortaste + eine Haupttaste.
- \`action\` (str, optional): eingebaute Aktionen: show / hide / toggle / quit / reload, die auf der Python-Seite ausgeführt werden.
- \`onClick\` (Funktion, optional): Seitenfunktion, die beim Auslösen aufgerufen wird; wenn sie gleichzeitig mit action aufgerufen wird, hat action Vorrang.
- \`callback\` (str, optional): Intern verwendet, Callback-ID, das nach dem Übergang durch die Seitenfunktion entsteht.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| options | object | Konfigurationsparameter, siehe unten für die Felder. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreiche Registrierung? |
| id | string | Hotkey-Identifikator, zurückgegeben wie ursprünglich. |
| combo | string | Bei Erfolg: normierte Kombinationstastenbeschreibung (z. B. Ctrl+Alt+K). |
| reason | string | Ursache des Fehlschlags: conflict / unsupported / invalid_combo / unknown_action. |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

Eine Hotkey abmelden.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| rid | string | id, das bei der Registrierung verwendet wird; fehlend gilt als erfolgreich. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolg der Aufruf, fest auf true. |
| removed | boolean | Ob tatsächlich ein vorhandener Hotkey abgebrochen wurde; false, wenn es nicht existiert. |

```javascript
await __A.hotkey.unregister('toggle');
```

