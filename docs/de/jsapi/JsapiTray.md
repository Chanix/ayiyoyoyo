---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

System-Tray.

Jede Mini-App besitzt ihre eigene Tray, getrennt nach appchip_id, ohne Beeinträchtigung der anderen.
Für dieselbe Mini-App gibt es zu einem Zeitpunkt nur eine Tray; nach remove muss neu create durchgeführt werden.

Ein Linksklick (bei Windows auch Doppelklick) auf das Tray-Symbol führt die Standardoptionen aus dem Menü aus;
Wenn im Menü kein default angegeben ist, fügt der Basisfeld automatisch „Hauptfenster anzeigen“ hinzu.

Verwendung in Verbindung mit appchip.json über win_close_to_tray: Beim Schließen des Fensters wird es in die Tray verschoben,
Der Prozess läuft weiter, der Benutzer erhält das Fenster aus der Tray zurück oder verlässt sie. Bei Mini-Apps mit aktiviertem Feld startet sich der Prozess beim ersten Start,
Das Basisfeld erstellt zuerst eine Sicherheits-Tray (Hauptfenster anzeigen / Beenden), sodass man auch ohne callen von create() das Fenster schließen kann
in die Tray; durch callen von create() wird dieselbe Tray wiederverwendet, mit eigenem Icon und Menü.

Backend: Bei Windows verwendet pystray; bei Linux StatusNotifierItem (org.kde.StatusNotifierItem)
+ DBusMenu (com.canonical.dbusmenu), reiner D-Bus-Implementierung, nicht von X11/AppIndicator typelib abhängig,
X11- und Wayland-Sitzungen sind verfügbar (deepin 23, KDE, Ubuntu GNOME mit AppIndicator-Erweiterung usw.).
Wenn keines von beiden erfüllt ist (z. B. macOS oder ohne StatusNotifier-Host auf Linux), gibt isAvailable False zurück,
Jede Methode gibt „Unterstützt nicht“ zurück. Die Schnittstelle ist voll funktionsfähig, der Backend kann ersetzt werden.

Es gibt drei Möglichkeiten, Ereignisse zurückzugeben, mit Priorität von hoch nach niedrig:
1. Menüeinträge werden mit \`action: 'show'\|'hide'\|'quit'\|'reload'\` geschrieben – die Basisseite führt sie direkt aus,
0 Verzögerung; auch bei Problemen auf der Seite funktioniert es;
2. Menüelement schreiben \`onClick: function\` – Bei Klick wird die Basis sofort die Seite zurückgeben und ausführen, ohne Polling;
3. Nichts schreiben – Das Ereignis wird in die Warteschlange gelegt und von der Frontend-Seite mit pollEvents gepollt,
({type: 'menu\_click', itemId, timestamp(in Millisekunden)}).

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

Erstellt die Taskleiste für die aktuelle Mini-App. Bei Vorhandensein aktualisiert es das Icon und das Menü.

::: info Hinweis
- options.iconBase64 optional: Bild in Base64-Kodierung (kompatibel mit dem data URL-Prefix),
auf 32×32 skaliert; bei Fehlern versucht es, das Icon der Mini-App selbst zu verwenden.
- options.menu ist ein Array von Menüelementen, Schema siehe updateMenu.
- Wenn im Menü kein default-Element vorhanden ist, fügt die Basis automatisch „Anzeige des Hauptfensters“ hinzu.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| Rückgabewert | Beschreibung |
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

Erhalten der Tray-Fähigkeiten des aktuellen Backends.

::: info Hinweis
click bedeutet „Ein Linksklick löst das Standardelement des Menüs aus“, es gibt kein eigenständiges Doppelklickereignis;
Auf Windows löst auch der erste Doppelklick das Standardelement aus.
action bedeutet, dass das Menüelement eingebaute Aktionen (show/hide/quit/reload) verfügbar hat;
callback bedeutet, dass auf das Menüelement die onClick-Funktion direkt geschrieben werden kann (Klick wird von der Basis zurück auf die Seite geschoben, ohne Polling).
:::

| Rückgabewert | Beschreibung |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Unterstützt die aktuelle Plattform das System-Tray?

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | true zurückgeben ist unterstützt, andernfalls false. |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Alle Ereignisse des aktuellen Mini-App-Trays seit der letzten Aufruf entnehmen und die Warteschlange leeren.

::: info Hinweis
Ereignisstruktur: {type: 'menu\_click', itemId, timestamp(ms)}.
Empfehlung: Frontend prüft alle 500 ms.
:::

| Rückgabewert | Beschreibung |
|:---|:---|
| array | Events-Array; bei keinem Event wird ein leeres Array zurückgegeben. |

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

Entfernt die Arbeitsfläche der aktuellen Mini-App. Nach remove muss create erneut aufgerufen werden.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

Setzt das Icon der Arbeitsfläche oder lässt das Icon zwischen mehreren Bildern blinken.

::: info Hinweis
- Übergibt eine Zeichenkette: statisches Icon, während gleichzeitig das aktuelle Blinken stoppt.
- Übergibt ein Objekt \`{icons: \[图1, 图2\], interval: 500}\`: Die Basis wechselt diese Bilder in einem Hintergrundthread ab,
für „Nach Empfang einer Nachricht: Wechseln auf das Profilbild des anderen und Blinken“, der Benutzer kann nach Bearbeitung einfach erneut ein statisches Icon übertragen, um die Funktion wiederherzustellen.
- Das Blinken läuft auf der Seitenbasis; es bleibt wirksam, auch wenn das Fenster in die Arbeitsfläche verschwindet (der Frontend-Timer wird gedrosselt).
- Bilder werden einheitlich auf 32×32 skaliert, unterstützen Formate wie PNG/JPEG, die mit PIL geöffnet werden können, und erlauben
den Präfix \`data:image/png;base64,\`.
- \`icons\` benötigt 2\~8 Bilder; \`interval\` 100\~5000 Millisekunden, Standardwert 500.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| icon | string \| object | base64-Bilder oder ein Objekt {icons, interval}. |

| Rückgabewert | Beschreibung |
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

Aktuelles Mini-App-Tray-Menü aktualisieren.

Reaktionsmöglichkeiten nach Klick (Priorität von hoch nach niedrig):
1. \`action\`: Eingebaute Aktion, direkt auf der Basisseite ausgeführt, 0 Verzögerung, auch bei Problemen auf der Seite verwendbar.
Optional: 'show' \| 'hide' \| 'quit' \| 'reload'.
2. \`onClick\`: Erstellen Sie eine Funktion, die beim Klick vom Basisteil sofort zur Ausführung auf der Seite zurückkehrt (ohne Polling).
Nach dem Neuladen der Seite wird die Rückruf-Funktion automatisch ungültig und der Event-Queue zugeführt.
3. Nicht schreiben: Das Klick-Ergebnis wird in die pollEvents-Queue geschickt, wo es vom Frontend über Polling abgerufen wird.
Das checked-Zustand des checkboxes wirkt sich bei der Neuerstellung des Menüs aus; das Klicken selbst wechselt nicht automatisch.

::: info Hinweis
Schema der Menüelemente:
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| items | array | Menüelement-Array. |

| Rückgabewert | Beschreibung |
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

