---
layout: doc
---

# Entwicklungsprozess {#workflow}

Dieser Artikel stellt den vollständigen Entwicklungsprozess von Mini-Apps von der Erstellung bis zur Verbreitung vor.

## Übersicht

```
创建 → 编写 → 调试 → 打包 → 分发
```

## 1. Erstellen einer Mini-App

Empfohlen wird die Verwendung von **DevKit** zum Erstellen. DevKit ist ein Entwicklertoolspaket, das automatisch generiert:

- einzigartigen Appchip-ID (appchip id)
- `appchip.json`-Konfigurationsdatei
- Grundlegende Verzeichnisstruktur
- leere Event-Handlingsdatei

Öffnen Sie DevKit, wählen Sie „Remote-Website verpacken“ oder „Lokale Website verpacken“, füllen Sie die Anweisungen nach und fertig.

- **Remote-Website verpacken**: Fügen Sie den Webadresse ein, DevKit erkennt automatisch den Seitentitel, Beschreibung und vorgeschlagene Icons; Sie können den Namen, die appchip id ändern, vorgeschlagene Icons wechseln oder lokale Icons hochladen; bei fehlendem Icon wird Text verwendet; nach Bestätigung wird die Mini-App erstellt und automatisch gestartet.
- **Lokale Website verpacken / von leerem Start aus**: Verwenden Sie denselben Verzeichnisauswahlprozess wie bei Remote-Website-Verpackung oder den leeren Rahmenprozess.
- DevKit ist die einzige Eingabemöglichkeit zur Erstellung (Manager `＋ 添加` → `新建小应用…`); der Manager übernimmt das Anzeigen, Öffnen, Installieren, Aktualisieren und Bearbeiten von Tags.

Weitere Informationen finden Sie in [Schnellstart](/de/getting-started).

## 2. Code schreiben

Der Inhalt der Mini-App befindet sich im Verzeichnis `webroot/`. Sie können:

- Native HTML / CSS / JavaScript schreiben
- Mit Frameworks wie Vue/React erstellen und anschließend das Produkt in `webroot/` ablegen
- Bestehende Websites direkt verpacken

Der Eingang wird durch den Feldwert `url` von `appchip.json` bestimmt. Es werden vier Betriebsmodi unterstützt, siehe [Betriebsmodi](/de/run-modes).

## 3. Aufruf von Erweiterungen

Im JS der Seite rufen Sie über `__A` die erweiterungsbezogenen Funktionen des Basisframeworks auf:

```javascript
// 调用 Python
const r = await __A.python.exec('__result__ = 1 + 1');
console.log(r.result);

// 读写剪贴板
const text = await __A.clipboard.getText();
await __A.clipboard.setText('Hello');
```

Alle Erweiterungsmethoden sind asynchron und benötigen `await`.

Siehe [JS-Erweiterungen und API](/de/jsapi)

## 4. Verarbeitung von Ereignissen

Mini-Apps können auf Fensterereignisse reagieren. Namensregel: `js/mainwin_on_<事件名>.js`

Zum Beispiel wird ausgeführt, wenn die Seite geladen ist:

```javascript
// js/mainwin_on_loaded.js
console.log('mainwin_on_loaded');
```

Diese Skripte werden beim Auslösen von Ereignissen vom Framework in die Seite injiziert und ausgeführt; sie können `window` aufrufen und direkt auf den DOM zugreifen.

Unterstützte Ereignisse siehe [Was ist eine Mini-App](/de/what-is-appchip#js).

## 5. Debugging

Mit **ayiyoyoyoKit** starten (Windows: `bin/ayiyoyoyoKit.exe`, Linux/macOS: `bin/ayiyoyoyoKit.bin`, nicht den offiziellen Eingang verwenden), führt dies in den Debug-Modus:

- Automatisches Öffnen der Browser-Entwicklertools (DevTools)
- Öffnen Sie ein Terminalfenster, um den Ausführungsprotokoll und Fehlermeldungen anzuzeigen

Die Debugging-Methoden entsprechen vollständig denen von Frontend-Programmierern bei der Entwicklung von Web-Anwendungen:

- **Protokolle ansehen**: Im Terminalfenster
- **DevTools öffnen**: Automatisch beim Start; Sie können auch im Mini-App-Fenster rechtsklicken und „Prüfen“ wählen
- **Seite auffrischen**: Rechtsklick auf die Seite → „Aufräumen“ wählen
- **Mini-App neu starten**: Wenn Sie `appchip.json` geändert haben oder große Codeänderungen vorgenommen haben, müssen Sie das Fenster schließen und neu starten

## 6. Verpackung

Verwenden Sie die Funktion „Mini-App verpacken“ im DevKit, um `appchips/<id>/` in ein zip-Archiv zu packen.

Der Dateiname des Ergebnisses lautet fest `<appchip-id>.zip`.

Siehe [Verpackung und Distribution](/de/packaging) für weitere Details.

## 7. Distribution

Verbreiten Sie das zip-Archiv; Nutzer installieren es auf zwei Arten:

- **Installation über Datei**: Der Nutzer wählt die lokale zip-Datei
- **Installation über Link**: Der Nutzer fügt den Link zu `update.json` (Update-Liste) oder direkten Link zum zip-Archiv ein

Wenn `update_url` konfiguriert ist, kann derselbe Link auch für eine spätere Upgrade-Übernahme im rechten Menü des Managers „Update überprüfen“ verwendet werden (Austausch der Programmdatei, Beibehaltung der Anwendungsdaten), siehe [Veröffentlichung und Upgrade](/de/appchip-update).

## 8. Tags und Kategorien

Im Manager rechtsklicken Sie auf die Mini-App → „Eigenschaften“, um Tags zu bearbeiten (maximal 8, jeweils nicht mehr als 12 Zeichen), speichern Sie sie und schreiben Sie sie anschließend zurück in `appchip.json`. Für langfristig verteilte Tags geben Sie diese einfach direkt im Feld `tags` von `appchip.json` im Quellcode der Mini-App ein, um zu vermeiden, dass sie beim Upgrade überschrieben werden.


