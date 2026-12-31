---
layout: doc
title: "Schnellstart"
description: "Lade ayiyoyoyo herunter, lerne den Mini-App-Manager kennen und erstelle deine erste Mini-App."
---

# Schnellstart {#getting-started}

## Herunterladen

Die neueste Version wird einheitlich auf GitHub Releases veröffentlicht:

<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

Derzeit sind drei Plattform-Green-Archivpakete verfügbar (sofort nach Entpacken nutzbar):

| Plattform | Datei herunterladen | Beschreibung |
|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 11 wurde bereits getestet |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12.7 Intel wurde bereits getestet; `.app` / DMG werden später bereitgestellt |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | deepin 23 wurde bereits getestet |

- Neben jedem veröffentlichten Asset befindet sich ein `.sha256`-Prüfdatei; vollständige Plattformbeschreibungen und Prüfmethoden finden Sie auf [Downloadseite](/de/download).
- Derzeit handelt es sich um ein unsigniertes Vorab-Archivpaket; Installationspakete und Code-Signing werden in späteren Versionen bereitgestellt. Beim ersten Start können Systemsicherheitshinweise auftreten, was normal ist.
- ARM64 wird derzeit noch nicht offiziell unterstützt.

::: tip Verzeichnisnamen
Entpacken in ein beliebiges Verzeichnis ist möglich, z. B. `C:\ayiyoyoyo`, `/home/user/ayiyoyoyo`. Für Verzeichnisnamen empfiehlt sich die Verwendung ausschließlich von englischen Buchstaben, Zahlen, Unterstrich `_` und Bindestrichen `-`.
:::

## Laufende Abhängigkeiten

ayiyoyoyo hat die Laufumgebung so gut wie möglich gepackt; wenn der Start fehlerhaft ist, können Sie folgende Systemabhängigkeiten überprüfen:

### Windows

Benötigt Windows 10 oder neuer und verwendet WebView2, das im System integriert ist. Einige vereinfachte Systemversionen benötigen möglicherweise zusätzliche Installation; siehe [Anwendungen verteilen und WebView2-Runtime](https://learn.microsoft.com/zh-cn/microsoft-edge/webview2/concepts/distribution?tabs=dotnetcsharp) sowie [Microsoft Edge WebView2 herunterladen](https://developer.microsoft.com/zh-cn/microsoft-edge/webview2/consumer/).

### Linux

Benötigt GTK mit WebKit2 2.22 oder neuer, das im System integriert ist. Beispielsweise bei Debian/Ubuntu-Systemen:

```bash
sudo apt install gir1.2-gtk-3.0 gir1.2-webkit2-4.1
```

Andere Distributionen verwenden ihre jeweiligen Paketmanager; siehe dazu die entsprechenden Dokumentationen.

### macOS

Verwendet WKWebView, das im System integriert ist, ohne zusätzliche Abhängigkeiten; die aktuell veröffentlichte Paketversion ist für Intel x86_64; in macOS 12.7 wurde sie erfolgreich getestet.

## Starten

- **Windows**: Doppelklicken Sie auf `ayiyoyoyo.exe` im Oberverzeichnis (Initiator, der automatisch die Hauptanwendung aus `bin/` aufruft).
- **Linux**: Doppelklicken Sie auf `ayiyoyoyo.desktop` oder führen Sie `bin/ayiyoyoyo` im Terminal aus.
- **macOS**: Führen Sie `bin/ayiyoyoyo` im Terminal aus (die Doppelklick-Paketversion für `.app` ist derzeit noch nicht verfügbar).

::: tip Bin-Verzeichnis für Linux / macOS
`bin/ayiyoyoyo` ist der Startskript, das eigentliche Hauptprogramm ist `bin/ayiyoyoyo.bin`; starten Sie es aus dem Oberverzeichnis, um die Sprachpakete und Ressourcen korrekt zu finden.
:::

Neben der grafischen Benutzeroberfläche kann die Mini-App auch über die Befehlszeile gestartet werden; siehe [Befehlszeileneingaben](/de/cli-args).

## Kennen Sie den Mini-App-Manager

Beim ersten Start öffnet sich der „Mini-App-Manager“, eine integrierte Mini-App zur Verwaltung anderer Mini-Apps:

Seit 26.12.31 werden keine Mini-Apps vorinstalliert; beim ersten Start zeigt der Manager einen Leerzustand mit „Neue Mini-App / Mini-App installieren / Dokumentation“.

- **Oberer Bereich**: Suchfeld, Sortierung (Name / letzte Nutzung / Kennzeichnung; zunehmend / abnehmend), Aktualisieren, Themenwechsel, `设置`、`＋ 添加`.
  - Durch Klicken auf `＋ 添加` wird ein Menü geöffnet: `安装小应用` (Installation über Link oder ZIP) und `新建小应用` (Erstellungsoberfläche öffnen).
- **Kategorienleiste**: `全部`, `固定` und die jeweiligen Kategorie-Tags (mit Anzahl). Mit der Mausradtaste auf der Kategorienleiste lässt sich horizontal scrollen; wenn eine Zeile nicht vollständig angezeigt werden kann, erscheinen Pfeile nach links und rechts.
  - Das Suchfeld filtriert nur innerhalb der aktuellen Kategorie; die Anzahl der Kategorien ändert sich je nach Suchkriterien.
- **Mini-App-Karten**: Klicken, um zu öffnen; mit der rechten Maustaste können Sie fixieren/entfernen, Eigenschaften bearbeiten, Updates prüfen, deinstallieren usw.
- **Eigenschaftsfenster**: Hier können Sie Informationen ansehen und für normale Mini-Apps Tags bearbeiten (maximal 16, jeweils bis zu 12 Zeichen; Drücken von Enter oder Klicken auf „Hinzufügen“ zum Speichern). Integrierte Mini-Apps haben keinen eigenen Liste-Datei-File; Tags sind nicht bearbeitbar.

## Erstellen Sie die erste Mini-App

1. Manager öffnen → `＋ 添加` → `新建小应用` öffnet die Erstellungsoberfläche;
2. Wählen Sie „Webseite remote verpacken“ und fügen Sie einen öffentlichen Webadressen ein;
3. Warte auf die automatische Erkennung von Seitennamen, Beschreibungen und Icon-Kandidaten; Sie können den Namen, appchip id, das Icon und die Fenstergröße ändern;
4. Klicken Sie auf Erstellen, die neue Mini-App öffnet sich automatisch; nach dem Schließen wird sie im Manager neu gestartet, der Login-Zustand und die Daten bleiben erhalten.

Sie können auch „Lokales Webpaket verpacken“ oder „von Grund auf beginnen“. Nach dem Erstellen können Sie in den Manager rechtsklicken → „Eigenschaften“ und Tags bearbeiten; für Tags, die langfristig genutzt werden sollen, wird empfohlen, sie in das Feld `tags` von `appchip.json` einzutragen (bei einer Mini-App-Aufwertung gelten die neuen Paketlisten).

## Installation und Aktualisierung von Mini-Apps

- **Installation**: `＋ 添加` → `安装小应用`, fügen Sie die Adresse `update.json` oder den direkten Link zu einem Zip hinzu, oder wählen Sie ein lokales Zip.
- **Aktualisierung**: Rechtsklicken Sie in dem Manager auf die Mini-App → „Überprüfen auf Updates“ (nur Aufwertung, keine Deinstallation, ersetzen Sie die Programmdateien und behalten Sie die Benutzerdaten bei).
- Massen-Updates finden im Manager unter Einstellungen → Mini-Apps statt; eine einzelne Mini-App aktualisieren Sie per Rechtsklick → Mehr... → Auf Updates prüfen.

Weitere Informationen finden Sie in [Veröffentlichung und Aufwertung](/de/appchip-update).

## Migration und Backup

Für die Migration genügt es, die Verzeichnisse zu kopieren:

1. Schließen Sie ayiyoyoyo;
2. Kopieren Sie das gesamte oberste Verzeichnis an einen neuen Ort;
3. Führen Sie das ausführbare Datei-Objekt an dem neuen Ort aus.

Ein Backup erfolgt direkt durch das Backup des gesamten `ayiyoyoyo/`-Verzeichnisses; es ist keine Installation erforderlich, keine Registrierung notwendig und es werden keine Systemverzeichnisse bereinigt. Weitere Informationen finden Sie in [Dateien und Verzeichnisse](/de/dirs-and-files).

## Deinstallation und Bereinigung

- Deinstallieren einer Mini-App: Im Manager deinstallieren oder nach dem Schließen das entsprechende `appdata/appchips/<id>`, `appdata/data/<id>`, `appdata/wvdata/<id>` löschen.
- Vollständige Deinstallation von ayiyoyoyo: Entfernen Sie einfach die gesamte Oberverzeichnisstruktur.

