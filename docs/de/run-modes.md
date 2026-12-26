---
layout: doc
---

# Betriebsmodus {#run-modes}

ayiyoyoyo unterstützt vier Modi, die sich in „Seitenquelle“, „Ob lokale Dienste erforderlich sind“ und „Welche Browserfunktionen verfügbar sind“ unterscheiden. Durch `url` von `appchip.json`
Das Feld `html` bestimmt dies.

## Übersicht der Modi

| Modus       | Listenformatierung                        | Seitenquelle                | Lokale Dienste | Typische Szenarien                         |
|:-----------|:--------------------------------|:------------------------|:--------:|:---------------------------------|
| Remote-Server | `"url": "https://example.com/"` | Ferne Website                |    Nein    | Website in eine Desktop-App umwandeln               |
| Lokaler Server | `"url": "/"` oder `"index.html"`  | Verzeichnis `webroot/`         |  **Ja**  | Vue / React-Build-Outputs, Mehrdatei-Website |
| Datei       | `"url": "file://index.html"`    | Eine einzelne Datei unter `webroot/` |    Nein    | Einzeldatei, vollinlineare Mini-Tools           |
| Inline       | `"html": "HTML code..."`        | HTML-Code-String         |    Nein    | In der Basis integrierte oder extrem kleine App               |

## 1. Modus des Remote-Servers {#remote-mode}

```json
{
  "url": "https://ayiyoyoyo.pages.dev/"
}
```

Seite komplett von einem entfernten Webseiten, ayiyoyoyo ist nur für das Bereitstellen von Fenstern und lokalen Fähigkeiten verantwortlich.

- Login-Zustand, Cookies, IndexedDB werden alle in `appdata/wvdata/<小应用id>/` gespeichert, jeweils für jede Mini-App, ohne gegenseitige Beeinträchtigung – wenn man dieselbe Webseite doppelt installiert, erhält man zwei unabhängige Accounts.
- Wenn du Funktionen für die Webseite hinzufügen möchtest, injiziere mit `js/mainwin_on_loaded.js` Skripte: DOM-Operationen, Aufrufe von `__A` sind möglich.
- `webroot/` ist nicht erforderlich.

Dies ist der einfachste Modus und die häufigste Verwendung.

### Langsame Seiten werden nicht als Blockade betrachtet.

Wenn der Remote-Server langsam reagiert, kann das Browser-Betriebssystem vor dem Eintreffen des ersten Bytes nur eine Grundfarbe zeichnen; der Nutzer sieht ein stilles Leerenfeld, was nicht anders ist als eine Blockade.
Daher verhält sich die Basis in diesem Modus wie folgt:

1. Zuerst wird eine eingebaute Warte-Seite angezeigt (Name der App + `正在连接 <域名>` + Kreisende Bewegung), das Fenster hat sofort Inhalt;
2. Im Hintergrund wird geprüft, ob die Seite erreichbar ist (HEAD-Anfrage, 5 Sekunden Timeout):
   - Erreichbar → Automatische Navigation zur tatsächlichen Seite, in der Titelleiste wird vorübergehend „Lädt…“ angezeigt;
   - Domain-Resolver-Fehler / Verbindungsverweigerung / Verbindungszeitüberschreitung → Die Warte-Seite wird in einen Fehlerzustand umgewandelt, die Ursache wird angegeben und es gibt eine Schaltfläche „Wiederholen“;
   - Es liegt nur ein Missverhältnis in der Zertifikatskette vor (Python und das Browser-Betriebssystem verwenden unterschiedliche Zertifikatsbibliotheken) → Navigation erfolgt weiter, die Entscheidung liegt beim Betriebssystem selbst.

Wenn die Navigation mehr als `win_url_timeout` Sekunden (Standard 30) dauert und nicht abgeschlossen ist, wird stattdessen eine Fehlermeldung angezeigt, und es wartet nicht endlos.
Diesen Feldwert auf `0` setzen, um das gesamte Wartungsfenster zu deaktivieren und zur alten Funktion „Direct Navigation“ zurückzukehren.

::: tip Die Mini-App muss nichts tun
Warten, Erkennung und Zeitüberschreitung werden von der Basis selbst verarbeitet; die Mini-App benötigt nur `"url": "https://..."`, um automatisch funktionsfähig zu sein.
Die Feldbeschreibung finden Sie in [Mini-App-Beschreibung - appchip.json](/de/what-is-appchip#appchip-json).
:::

## 2. Lokaler Servermodus

```json
{
  "url": "/"
}
```

Die Basis erstellt einen lokalen HTTP-Dienst (bottle), der die `webroot/`-Verzeichnisdienste bereitstellt; die Seiten werden über `http://127.0.0.1:<端口>/` aufgerufen.

`url` unterstützt Unterpfade:

| Schreibweise                           | Tatsächliche Ladung                                       |
|:-------------------------------|:-----------------------------------------------|
| `"/"` oder nicht schreiben                   | `webroot/index.html` (Zugriff auf Verzeichnis sucht automatisch nach dem Standarddokument) |
| `"index.html"`                 | `webroot/index.html`                           |
| `"sub/"` oder `"sub/index.html"` | Inhalt unter `webroot/sub/`                        |

**Wichtiger Punkt: Hier gibt es einen echten HTTP-Origin**, sodass alle Browserfunktionen, die moderne Frontend-Produkte benötigen, verfügbar sind:

- `<script type="module" src="./assets/index-xxxx.js">`
- Dynamischer `import()`, Code-Splitting
- `fetch('./data.json')` liest lokale Ressourcen
- Web Worker, WASM
- Service Worker

Die Build-Produkte von Frameworks wie Vue, React oder Svelte müssen nach diesem Muster erstellt werden.

Der Port wird durch das Feld `port` gesteuert; standardmäßig bedeutet `0`, dass bei jedem Start ein zufälliger Wert zugewiesen wird; das Feld `ssl` steuert, ob HTTPS verwendet wird.

::: warning Port ist zufällig
Die Start-Portnummer kann bei jedem Start variieren, was bedeutet, dass die Seitenquelle (origin) sich ändert. Daher **werden alle Browser-Speicher, die an die origin gebunden sind, ungültig**:

- `localStorage`, `sessionStorage`, `IndexedDB`, `Cookie`

Für die Speicherung von Daten ist bitte einheitlich [`__A.storage`](/de/jsapi/JsapiStorage) zu verwenden; es ist für kleine Anwendungen isoliert und unabhängig von Ports.
:::

::: tip Ein-Sektor-Anwendungen (SPA) nutzen Hash-Routing.
Im lokalen Servermodus wird der fehlgeschlagene Pfad derzeit nicht auf `index.html` zurückgesetzt, daher:

- `vue-router` verwenden `createWebHashHistory()`, nicht `createWebHistory()`
- `react-router` verwenden `HashRouter`, nicht `BrowserRouter`

Andernfalls erhält man bei einem Neustart auf der zweiten Ebene eine 404-Antwort.
:::

## III. Dateiformat

```json
{
  "url": "file://index.html"
}
```

`file://` – der Pfad relativ zu `webroot/`, Basis wandelt ihn in `file:///...` um und lädt direkt, **ohne jegliche lokale Dienstfunktionen**.

Vorteile: schnelleres Starten, kein Port-Bedarf, keine Dienstprozesse.

Der Preis sind Einschränkungen des Browsers für die Quelle `file://`. Messung (Chromium / WebView2 - dieselbe Kernel-Quelle):

| Fähigkeiten                                       | unter file://                          |
|:-------------------------------------------|:------------------------------------|
| Inline `<script>`                            | ✅ Verfügbar                             |
| Inline `<script type="module">`              | ✅ Verfügbar                             |
| Externer `<script type="module" src="./x.js">` | ❌ Nicht ausgeführt (Quelle `null`, blockiert)    |
| `fetch('./data.json')`                     | ❌ Fehler                             |
| `new Worker('./w.js')`                     | ❌ Ablehnung (Quelle `null`)              |
| Lokale Fähigkeiten über `__A` aufrufen                    | ✅ Verfügbar (über Basis-Bridge, unabhängig von der Seitengrundquelle) |

Daher ist **der Dateimodus nur für kleine Anwendungen geeignet, bei denen „alles in einer Datei“ enthalten ist**: CSS und JS sind vollständig inline, es werden keine externen Dateien referenziert.

::: danger file:// Speichere nicht in einem Browser
Alle Seiten von `file://` teilen sich denselben `null`-Quellcode; `localStorage` ist weder zuverlässig noch sorgt er dafür, dass Daten zwischen mehreren Mini-Apps übertragen werden. Für die Persistenz verwende bitte `__A.storage`.
:::

## IV. Inline-Modus

```json
{
  "html": "<!DOCTYPE HTML><html><body><h1>Hello World</h1></body></html>"
}
```

Schreibe den HTML-String direkt in die Liste – seine Priorität ist höher als die von `url`. Es wird kein `webroot/`-Verzeichnis benötigt, auch keine Dienste.

Geeignet für: Eigenen Seiten der Basis (Mini-App-Manager, Fehlermeldungsseite), feste Seiten mit wenig Inhalt, die nicht geändert werden müssen.

Da es sich um fest in die Liste geschriebene Zeichenketten handelt, eignen sie sich nicht für große Frontend-Codeblöcke – je mehr Code, desto schwieriger wird die Wartung der Liste.

## Wie wählt man aus?

Wähle nach Form der Seite, nicht nach persönlichen Vorlieben:

| Dein Produkt                                 | Welchen Modus wählen?                                 |
|:-----------------------------------------|:-------------------------------------------|
| Eine Website, einfach so verpackt                       | Remote-Server-Modus                             |
| Eine Website, die verbessert werden soll                     | Remote-Server-Modus + `js/mainwin_on_loaded.js` |
| Vue / React / Svelte - Produkte von `dist/`     | Lokaler Servermodus                             |
| Mehrere JS/CSS-Dateien, statische Ressourcen wie Bilder und Schriftarten | Lokaler Servermodus                             |
| Eine HTML-Datei mit vollständig eingebetteten Stilen und Skripten         | Dateiformat                                   |
| Eine oder zwei Zeilen HTML, feste Inhalte                    | Inline-Modus                                   |

## Einheitliche Regeln und Empfehlungen

Unabhängig davon, welchen Modus man wählt, gelten die folgenden drei Punkte:

1. **Das JS-Extension-Objekt `__A` verhält sich in allen vier Modi vollständig gleich** – Die Injektion erfolgt nach dem Laden der Seite, unabhängig davon, woher die Seite stammt.
2. **Die Event-Injektions-Skripte (`js/mainwin_on_*.js`) sind in allen vier Modi verfügbar**, ihre Schreibweise und Ausführungszeit sind identisch.
3. **Die Datenpersistenz erfolgt einheitlich über [`__A.storage`](/de/jsapi/JsapiStorage)**, nicht auf die Browser-Speicherung angewiesen.

