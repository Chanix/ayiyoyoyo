---
layout: doc
title: "Vergleich und Auswahl: Pake vs ayiyoyoyo"
description: "ayiyoyoyo und Pake / PakePlus / Nativefier / WebCatalog – Was ist der Unterschied, und wann sollte man welches wählen?"
---

# Wahl und Vergleich {#compare}

ayiyoyoyo ist kein „kleineres Pake“. Die von beiden gelösten Probleme überschneiden sich, aber ihr Schwerpunkt liegt woanders:

- **Pake / PakePlus / Nativefier**: Webseiten in eine eigenständige Desktop-Anwendungshülle kompilieren; der Fokus liegt auf schneller Verpackung und geringem Volumen.
- **ayiyoyoyo**: Lokale Mini-App-Basis; neben der Verpackung von Webseiten ermöglicht sie es Mini-Apps, lokale Dateien zu lesen und zu schreiben, SQLite zu verbinden und bietet Installations-, Aktualisierungs-, Rollback-Funktionen, Manager-Erstellungsassistenten sowie (entwicklungsbedingte) AI-Erstellungskanäle.

Wenn nur eine minimale Webseitenhülle benötigt wird, sind Pake / PakePlus oft besser geeignet; wenn lokale Fähigkeiten oder langfristige Verwaltung von Mini-Apps erforderlich sind, ist ayiyoyoyo besser geeignet.

## Schnelle Einschätzung

| Ihre Anforderungen | Die passendere Wahl |
|---|---|
| Nur minimale Webseitenhülle, minimales Volumen angestrebt | Pake / PakePlus |
| Web-Arbeitsplatz mit mehreren Accounts und Räumen erforderlich | WebCatalog usw. |
| Benötigt lokale Fähigkeiten wie lokale Dateien und SQLite | **ayiyoyoyo** |
| Benötigt Installation, Aktualisierung und Rollback von Mini-Apps | **ayiyoyoyo** |
| Möchte Webseiten oder AI-Tools in verwaltbare Desktop-Anwendungen umwandeln | **ayiyoyoyo** |
| System ist sehr alt (z. B. macOS 12 Intel) oder erfordert offline, grün und tragbar | **ayiyoyoyo** (im Test in der Unterstützungsliste) |

## Hauptunterschied

| Dimensionen | Pake-artige Wrapper-Tools | ayiyoyoyo |
|---|---|---|
| Positionierung | Webseiten-Wrapper bei der Kompilierung | Lokaler Runtime für Mini-Apps + Plattformmanagement |
| Erzeugtes Produkt | Eine unabhängige Desktop-Anwendung | Base + Installierbare Mini-App (appchip) |
| Lokale Funktionen | Hauptsächlich WebView-Hülle und Browseroptionen | JSAPI bietet Zugriff auf lokale Fähigkeiten wie Dateien, SQLite, Prozesse, Clipboard, Taskleiste, Hotkeys usw. |
| Installation und Upgrade | Neubau/Ersatz der Anwendung | Installation im Manager, Überprüfung von Updates, Rollback, Datenbehalten |
| Erstellungsmethode | Befehlszeile / Desktop-Konfiguration | Manager-Erstellungsassistent; Kanal zur AI-Erstellung (in Entwicklung) |
| Betriebsmodus | Hauptsächlich über Remote-URL | Remote/Lokaler Server/Dateien/Inline-HTML |
| Art der Projekte | Pake CLI ist unter GPL-3.0 Open Source, das Desktop-Tool ist ein kostenpflichtiges Produkt; PakePlus ist unter MIT | MIT Open Source, Plattform kostenlos; optionale Dienste wie Bereitstellung von eigenständigen Anwendungen |
| Geeignete Einsatzszenarien | Nur ein leichter Webzugang | Kleine Tools, die lokale Logik, Daten, Updateverwaltung oder AI-generierte Inhalte benötigen |

> Die Funktionen und Preise von Pake / PakePlus / WebCatalog können sich ändern; bitte achten Sie auf die jeweiligen offiziellen Websites und Repositorys.

## Beziehung zu anderen Lösungen

- **Nativefier**: Klassisches Tool zur Umwandlung von Webseiten in Desktop-Anwendungen, das Repository ist archiviert; bei alternativen Lösungen, die gepflegt werden müssen, können Pake oder ayiyoyoyo in Betracht gezogen werden.
- **WebCatalog**: Arbeitsplatz mit mehreren Accounts und mehreren Räumen sowie abonnementbasierter Desktop-Client; wenn lokale Datei-/Datenbankfähigkeiten benötigt werden, deckt es diese nicht ab.
- **Electron / Tauri**: Entwicklungsframeworks, keine Endprodukte. ayiyoyoyo nutzt die System-WebView; Electron verfügt über Chromium im Inneren, Tauri nutzt die System-WebView + Rust. Die Wahl des Frameworks und der Plattform für Mini-Apps sind nicht dasselbe Thema.
- **Chrome/Edge-PWA-/App-Modus**: kostenlos, ohne Installation, geeignet als reiner Webseiten-Zugang; kann jedoch keine lokale Dateien lesen oder schreiben, keinen lokalen Datenbankzugriff ermöglichen und keine einheitliche Verwaltung von Mini-App-Aktualisierungen bieten.

## Warum nicht Tauri – und wie es sich von Tauri unterscheidet {#why-not-tauri}

Sowohl die Rust-Ausgabe von ayiyoyoyo als auch Tauri nutzen Rust mit dem System-WebView (WebView2 auf Windows, WebKitGTK auf Linux, WKWebView auf macOS), sodass die Fensteroberflächen-Schicht technisch ähnlich ist. Sie lösen unterschiedliche Probleme: Tauri ist ein Framework für Anwendungsentwicklung, während ayiyoyoyo eine Runtime- und Managementplattform für lokale Appchips ist.

- **Tauri**: zur „Erstellung einer einzelnen Desktop-Anwendung“. Jede Anwendung ist ein Rust-Projekt mit eigenem Toolchain, Tauri-Konfiguration, Befehlen/Plugins sowie pro-Anwendung Build-, Packaging-, Signierung- und Verteilungsprozessen.
- **ayiyoyoyo**: zur „ einmaligen Installation der Basis, anschließend dynamischer Installation und Verwaltung kleiner Anwendungen“. Ein Appchip ist ein HTML/JS-Verzeichnis – keine Kompilierung, kein Rust erforderlich. Die Basis stellt eine gemeinsame JSAPI `__A`/`__C`, einen Manager, DevKit, sowie Funktionen zur Installation/Deinstallation/Update/Rollback und vorinstallierte Anwendungen bereit.

| Dimension | Tauri | ayiyoyoyo |
|---|---|---|
| Rolle | Framework für Desktop-Anwendungsentwicklung | Runtime + Managementplattform für lokale Appchips |
| Anwendungsentwicklung | Ein Rust-Projekt pro Anwendung; kompiliert und gepackt | HTML/JS-Appchips; keine Kompilierung, kein Rust |
| Lokale Funktionen | Von der Anwendung definierte Befehle oder Plugins mit konfigurierten Berechtigungen | Integrierte einheitliche JSAPI (Dateien, Speicher, Download, HTTP, Prozess, Tray, Hotkeys usw.) mit konsistentem Cross-Plattformverhalten |
| Installation & Upgrade | Implementiert pro Anwendung oder über Tauri Updater | Der Manager verwaltet Installation, Deinstallation, Update, Rollback und Datenaufbewahrung; die Basis aktualisiert sich automatisch |
| Verteilung | Jede Anwendung wird separat gebaut, signiert und verteilt | Eine portable Basis + dynamisch installierte Appchips |
| Runtime-Abhängigkeiten | System-WebView (Tauri kann ihn initialisieren) | System-WebView; die Basis selbst ist ein einzelnes Exe ohne Python- oder VC++-Runtime-Abhängigkeit |

Wählen Sie Tauri, wenn Sie eine einzelne vollständige Desktop-Anwendung bauen und vertreiben möchten und bereit sind, ihr Rust-Projekt sowie das Berechtigungs-/Plugin-System zu pflegen. ayiyoyoyo versucht nicht, ein weiteres Tauri zu sein; es verleiht web-/HTML-Appchips lokale Funktionen und Lebenszyklusverwaltung unter einem einzigen Rahmen. Für einen einzelnen Web-Wrapper reichen bereits Tauri oder Pake aus – eine Umgestaltung dieser Basis für diesen Zweck wäre nicht sinnvoll. Wir behalten das leichte wry/tao-WebView-Shell, sodass wir die portable Layout-Struktur, das Auto-Update-Protokoll, JSAPI-Kompatibilität sowie Größe und Startcharakteristiken vollständig steuern können.

## Wann ayiyoyoyo wählen?

- Mini-Tools benötigen die Fähigkeit, lokale Dateien, SQLite, CSV zu lesen und zu schreiben oder lokale Systemfähigkeiten aufzurufen;
- Es ist erforderlich, mehrere Mini-Apps in einen Manager zu integrieren, der Installationen, Updates, Rollbacks durchführen und Daten beibehalten kann;
- Wollen Sie im Manager schnell über eine Webadresse erstellen oder in Zukunft die AI direkt dazu nutzen, kleine Apps zu erstellen;
- Benötigen Sie grüne Mobilität, Kompatibilität mit älteren Systemen oder Offline-Verwendung im lokalen Netzwerk (innerhalb der unterstützten System-/Architekturen).

## Wann sollte man ayiyoyoyo nicht wählen?

- Nur eine möglichst kleine Web-Desktop-Hülle;
- Benötigen Sie SaaS-Funktionen wie mehrere Benutzer-Arbeitsplätze, Teamräume, Cloud-Synchronisation usw.;
- Benötigen Sie offizielle Unterstützung für ARM64, offizielles Code-Zeichen oder eine One-Click-Installationspaket (derzeit noch in Planung/in späteren Versionen).

Verwandt: [Was ist ayiyoyoyo](/de/what-is-ayiyoyoyo) · [Schnellstart](/de/getting-started) · [Kanal zur AI-Erstellung (im Entwicklungsstadium)](/de/ai-create)

