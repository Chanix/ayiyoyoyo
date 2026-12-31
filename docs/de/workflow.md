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

Empfohlen wird der **新建小应用**-Assistent im Manager zum Erstellen. Der Assistent generiert automatisch:

- einzigartigen Appchip-ID (appchip id)
- `appchip.json`-Konfigurationsdatei
- Grundlegende Verzeichnisstruktur
- leere Event-Handlingsdatei

Öffnen Sie den Manager, klicken Sie `＋ 添加` → `新建小应用`, wählen Sie „Remote-Website verpacken“, „Lokale Website verpacken“ oder „Von Grund auf neu“ und füllen Sie die Angaben aus.

- **Remote-Website verpacken**: Fügen Sie den Webadresse ein, der Assistent erkennt automatisch den Seitentitel, Beschreibung und vorgeschlagene Icons; Sie können den Namen, die appchip id ändern, vorgeschlagene Icons wechseln oder lokale Icons hochladen; bei fehlendem Icon wird Text verwendet; nach Bestätigung wird die Mini-App erstellt und automatisch gestartet.
- **Lokale Website verpacken / von leerem Start aus**: Verwenden Sie denselben Verzeichnisauswahlprozess wie bei Remote-Website-Verpackung oder den leeren Rahmenprozess.
- Der Erstellungsdialog gruppiert alle Appchip-Optionen in „Basisinformationen“, „Fenster“, „Browser“, „Lokaler Dienst“, „Erweitert“ und „Veröffentlichung & Daten“ (Fenstergröße/-verhalten, Inkognito, Proxy, User Agent, Port/SSL, Tags, Update-URL usw.).
- Der Manager ist die Eingabemöglichkeit zur Erstellung (`＋ 添加` → `新建小应用`); DevKit übernimmt Ausführen, Debuggen, Verpacken und Datenlöschen, der Manager zusätzlich Anzeigen, Öffnen, Installieren, Aktualisieren und Tags bearbeiten.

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
// 读取本地文件信息
const info = await __A.fs.stat('data.json');
console.log(info);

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

Mit `--debug` starten (Windows: `ayiyoyoyo.exe --debug`, Linux/macOS: `bin/ayiyoyoyo --debug`), um in den Debug-Modus zu gelangen:

- Öffnet automatisch die Browser-Entwicklertools (DevTools)
- Zeigt Ausführungsprotokolle und Fehler im Terminal/Konsole an (`--debug` unter Windows öffnet eine Konsole oder hängt sich an eine vorhandene an)
- Aktiviert das Standard-Kontextmenü und Debug-Shortcuts

Die Debugging-Methoden entsprechen vollständig der Webentwicklung:

- **Protokolle ansehen**: im Terminal/Konsole (Level über `AYIYOYOYO_LOG`)
- **DevTools öffnen**: automatisch beim Start; oder auf der Mini-App-Seite rechtsklicken und „Prüfen“ wählen
- **Seite auffrischen**: rechtsklicken und „Neu laden“ wählen
- **Mini-App neu starten**: nach Änderungen an `appchip.json` oder größeren Codeänderungen das Fenster schließen und neu starten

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

Im Manager rechtsklicken Sie auf die Mini-App → „Eigenschaften“, um Tags zu bearbeiten (maximal 16, jeweils nicht mehr als 12 Zeichen), speichern Sie sie und schreiben Sie sie anschließend zurück in `appchip.json`. Für langfristig verteilte Tags geben Sie diese einfach direkt im Feld `tags` von `appchip.json` im Quellcode der Mini-App ein, um zu vermeiden, dass sie beim Upgrade überschrieben werden.


