---
layout: doc
title: "Dateien und Verzeichnisse"
description: "Beschreibung der Oberverzeichnis-, bin- und Datenverzeichnisse von ayiyoyoyo."
---

# Dateien und Verzeichnisse {#dirs-and-files}

ayiyoyoyo ist ein grünes Softwareprodukt; alle Dateien befinden sich im selben Verzeichnis, die Struktur sieht ungefähr so aus:

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

Oberste Verzeichnis kann an beliebiger Stelle platziert werden, zum Beispiel `C:\ayiyoyoyo`. In den Dokumenten wird dieses Oberste Verzeichnis mit `ayiyoyoyo/` bezeichnet.

::: tip Seit 26.12.31 werden keine Mini-Apps vorinstalliert; `appchips/` ist anfangs leer und enthält nur vom Benutzer installierte oder erstellte Mini-Apps.
:::

::: tip Initiator
Das `ayiyoyoyo.exe` auf der Windows-Oberfläche ist ein sehr kleiner Initiator; es legt das Arbeitsverzeichnis auf das Oberste Verzeichnis fest und startet anschließend die Hauptprogramme im `bin/`.

Unter Linux/macOS ist `bin/ayiyoyoyo` ein Startskript und die eigentliche Runtime ist `bin/ayiyoyoyo.bin`; starten Sie über das oberste Verzeichnis oder das Skript, damit die Dateien in `bin/` korrekt gefunden werden.
:::

## ayiyoyoyo/bin/

Enthält die Runtime-Binaries und Metadaten. Bei einem Basis-Upgrade wird `bin/` ersetzt (der Updater lädt zuerst herunter und prüft; bei Fehlern wird zurückgerollt).

ayiyoyoyo hat einen einzigen Runtime-Einstieg (eine einzelne Rust-EXE):

- Produktionsmodus: `ayiyoyoyo` / `ayiyoyoyo.exe` direkt starten
- Debug-Modus: `--debug` anhängen, aktiviert Debug-Logs, DevTools, das Standard-Kontextmenü und Debug-Shortcuts
- Windows-Runtime ist `bin/ayiyoyoyo.exe`; Linux/macOS nutzen das Startskript `bin/ayiyoyoyo` + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

Aktuelle Basisversion, Plattform- und Build-Fingerabdruck-runtime_id-Informationen werden beim Start und bei Updates gelesen. `bin/` enthält außerdem Lizenz- und Drittanbieterhinweise wie `LICENSE` und `THIRD_PARTY_NOTICES.txt`.

## ayiyoyoyo/appdata/

Speichert alle Laufzeitdaten.

### ayiyoyoyo/appdata/appchips/

Speichert alle installierten Mini-Apps; jede Mini-App ist in einem Unterordner gespeichert, der Name des Ordners ist die Identifikation der Mini-App (appchip id).

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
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

