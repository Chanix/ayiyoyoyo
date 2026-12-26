---
layout: doc
title: "Dateien und Verzeichnisse"
description: "Beschreibung der Oberverzeichnis-, bin- und Datenverzeichnisse von ayiyoyoyo."
---

# Dateien und Verzeichnisse {#dirs-and-files}

ayiyoyoyo ist ein grünes Softwareprodukt; alle Dateien befinden sich im selben Verzeichnis, die Struktur sieht ungefähr so aus:

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

Oberste Verzeichnis kann an beliebiger Stelle platziert werden, zum Beispiel `C:\ayiyoyoyo`. In den Dokumenten wird dieses Oberste Verzeichnis mit `ayiyoyoyo/` bezeichnet.

::: tip Initiator
Das `ayiyoyoyo.exe` auf der Windows-Oberfläche ist ein sehr kleiner Initiator; es legt das Arbeitsverzeichnis auf das Oberste Verzeichnis fest und startet anschließend die Hauptprogramme im `bin/`.

Im Linux-/macOS-Betriebssystem ist `bin/ayiyoyoyo` ein Startskript, während das eigentliche Hauptprogramm `bin/ayiyoyoyo.bin` ist; starten Sie es bitte über das Oberste Verzeichnis oder das Skript, um `bin/locales/` und `bin/assets/` korrekt zu finden.
:::

## ayiyoyoyo/bin/

Speichert den Programmkern und Dateien zur Runtime-Unterstützung. Beim Upgrade des Betriebssystems ersetzen Sie einfach `bin/` (Der Updater lädt zuerst die Prüfsumme herunter; bei Fehlern wird zurückgerollt).

ayiyoyoyo hat zwei ausführbare Eingänge: **ayiyoyoyo** und **ayiyoyoyoKit** (= ayiyoyoyo + Debugging-Tools).

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

Beide haben dieselben Funktionen; ayiyoyoyoKit enthält einige Debugging-Tools:

- In der Terminalfensterzeile werden unterstützende Debugging-Informationen wie Betriebsprotokolle und Fehlermeldungen angezeigt;
- Es können die Entwicklertools des Browsers geöffnet werden;
- Durch Klicken mit der rechten Maustaste im Hauptfenster der Mini-App wird ein Kontextmenü geöffnet;
- Es werden Browser-Tastenkombinationen unterstützt, zum Beispiel Ctrl + Vorherige/Weiter Seite.

### ayiyoyoyo/bin/assets/

Ressourcen zur Sicherstellung von Fenster- und Tray-Icons:

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

Mini-App ohne eigenes Icon verwendet das hier angegebene Sicherheitsbild. **Löschen Sie diesen Ordner nicht.**

### ayiyoyoyo/bin/locales/

Sprachpakete für die integrierten Texte im Interface, `en.json` (englische Sicherung, nicht im Release-Paket enthalten) und `zh_hans.json` (vereinfachtes Chinesisch). Beim Start des Programms wird nach `locales/` in der **Arbeitsverzeichnis** gesucht; kopieren Sie daher das Hauptprogramm aus `bin/` nicht einzeln, um es zu starten, sonst kehren alle Interface-Texturen zu englisch zurück.

### ayiyoyoyo/bin/version.json

Aktuelle Basisversion und Build-Informationen, die beim Starten und Aktualisieren gelesen werden.

## ayiyoyoyo/appdata/

Speichert alle Laufzeitdaten.

### ayiyoyoyo/appdata/appchips/

Speichert alle installierten Mini-Apps; jede Mini-App ist in einem Unterordner gespeichert, der Name des Ordners ist die Identifikation der Mini-App (appchip id).

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip Standardmäßig befinden sich Mini-Apps nicht in diesem Ordner.
„Mini-App-Manager“ (`__default__`) sind integrierte Mini-Apps, die in das Programm kompiliert werden; **sie** erzeugen keinen Ordner unter `appchips/`. Sie sehen nur `data/__default__/` und `wvdata/__default__/`, das sind ihre Daten und Cache.
:::

### ayiyoyoyo/appdata/data/

Speichert die Daten jeder Mini-App; jede Mini-App ist in einem Unterordner gespeichert.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

Daten des Webviews für jede Mini-App (Cache, Cookies, LocalStorage usw.), je Mini-App ein Unterverzeichnis.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## Migration, Backup und Bereinigung

- Backup/Migration: Nach dem Schließen von ayiyoyoyo kopieren Sie das gesamte Oberverzeichnis;
- Deinstallation der Mini-App: Löschen Sie `appchips/<id>`, `data/<id>`, `wvdata/<id>`;
- Vollständige Deinstallation: Löschen Sie das gesamte Oberverzeichnis – keine Registrierung im Registry, kein Systemmüll hinterlassen.

