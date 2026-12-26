---
layout: doc
title: "Was ist ayiyoyoyo?"
description: "ayiyoyoyo ist die lokale Basis für Mini-Apps: Webseiten und KI-Tools in Desktop-Mini-Apps umwandeln, die Dateien lesen und schreiben können, SQLite verbinden und installier- und aktualisierbar sind."
---

# Was ist ayiyoyoyo? {#what-is-ayiyoyoyo}

**ayiyoyoyo ist die lokale Basis für Mini-Apps**: Webseiten und KI-Tools in Desktop-Mini-Apps umwandeln, die lokale Dateien lesen und schreiben können, SQLite verbinden und installier- sowie aktualisierbar sind.

In einem Satz: **Es verpackt nicht nur Webseiten, sondern ist auch eine Plattform für den Betrieb, die Erstellung und Verwaltung lokaler Mini-Apps.**

![Softwarearchitektur von ayiyoyoyo](/soft_arch.png "ayiyoyoyo 软件架构")

## Woraus besteht es?

- **Basis (Runtime)**: Die Benutzeroberfläche wird über den System-WebView bereitgestellt; es sind 19 Gruppen JSAPIs (157 Methoden) integriert, sodass die Frontend-Komponente direkt lokale Funktionen wie Dateien, SQLite, Prozesse, Clipboard, Taskleiste und Hotkeys aufrufen kann.
- **Mini-App (appchip)**: Kernbetriebseinheit auf der Basis. Jede Mini-App verfügt über eigene `appchip.json`, Programmdirectory, Datendirectory und Browser-Datendirectory.
- **Mini-App-Manager**: Standard-Mini-Apps. Suche, Sortierung, Festlegen, Kategorisierung nach Tags, Installation, Überprüfung von Updates, Bearbeitung von Eigenschaften erfolgen hier.
- **DevKit**: Werkzeugset für Mini-Apps; unterstützt intelligente Verpackung aus URLs, Verpackung lokaler Websites oder Erstellung von Mini-Apps aus leerem Speicher.
- **Verteilungs- und Upgrade-Protokoll**: Ein `update.json`-Link dient sowohl als Upgradequelle als auch als Installation-Link; Upgrades ersetzen nur die Programmdateien, behalten Benutzerdaten bei und unterstützen Rollback der Basis.

## Hauptfunktionen

- **Lokale Funktionen**: JavaScript liest und schreibt über `__A` Dateien, greift auf SQLite zu, führt Unterprozesse aus und ruft System-APIs auf; alles, was eine Webseite kann, kann auch eine Webseite tun, und lokale Aufgaben, die eine Webseite nicht erledigen kann, können ebenfalls abgewickelt werden.
- **Vier Betriebsmodi**: Remote-Server-Modus, lokaler Server-Modus, Dateimodus, Inline-HTML-Modus; siehe [Betriebsmodi](/de/run-modes).
- **Lebenszyklus von Mini-Apps**: Installation (zip / Link), Überprüfung von Updates, Fehler ohne Beschädigung bestehender Dateien, Upgrades behalten Daten bei; das Update-Protokoll siehe [Veröffentlichung und Upgrade](/de/appchip-update).
- **Grüne Mobilität**: Sofort einsatzbereit nach Entpacken, keine Registry-Einträge, kein Abhängigkeitsinstaller; Migration oder Backup erfordert nur Kopieren des gesamten Verzeichnisses.
- **Plattformübergreifend**: Windows / Linux / macOS; in macOS 12.7 Intel, deepin 23 und Windows 11 auf echten Geräten getestet (ARM64 wird derzeit noch nicht offiziell unterstützt).
- **Tags und Kategorisierung**: `tags`-Feld von `appchip.json` (maximal 8, jeweils bis zu 12 Zeichen); die Kategorienleiste des Managers lässt sich filtern und durchsuchen nach „Alle / Festlegen / Alle Tags“.
- **Kanal für AI-Erstellung (in Entwicklung)**: Planung: Über CLI, Vorlagen, Agent-Skills und MCP soll die AI direkt Mini-Apps erstellen, validieren, installieren und verwalten; siehe [Kanal für AI-Erstellung](/de/ai-create).

## Für wen geeignet

- Nutzer, die häufig genutzte Websites in Mini-Apps umwandeln möchten und gleichzeitig ihre Login-Daten sowie lokale Daten behalten wollen;
- Entwickler, die lokale HTML-/lokale Tools in installierbare und aktualisierbare Mini-Apps umwandeln müssen;
- Nutzer, die effiziente Werkzeuge für das Verwalten mehrerer Mini-Apps und die kontrollierte Installation und Aktualisierung wünschen;
- Personen, die lokale Tools mit AI erstellen möchten, anstatt eine weitere Web-Tab-Fenster zu haben (Entwicklung des AI-Kanals).

Wenn Sie nur die kleinste Web-Desktop-Hülle benötigen, sind Pake / PakePlus möglicherweise besser geeignet; eine vollständige Gegenüberstellung finden Sie in [Auswahl und Vergleich](/de/compare).

## Sicherheitsrisiken

ayiyoyoyo verwendet integrierte Browserkomponenten im System und bietet Erweiterungen für die Verwaltung lokaler Ressourcen, daher können bestimmte Sicherheitssoftware-Routinen Risikoverhalten melden; dies ist auf Funktion und Betriebsweise zurückzuführen und kein Virus oder Trojaner.

Mini-Apps werden von ayiyoyoyo oder Dritten bereitgestellt, und ayiyoyoyo kann nicht garantieren, dass jede Mini-App funktional und zweckgebunden ist. Die aktuelle Version verfügt über keinen Berechtigungs-Sandbox: Mini-Apps können auf Ressourcen zugreifen, die im Rahmen der aktuellen Benutzerberechtigungen verfügbar sind; beim Verpacken von Remote-Websites können auch die Remote-Seiten die injizierten `__A`-Funktionen nutzen. **Führen Sie nur Mini-Apps und Websites aus, denen Sie vertrauen.**

## Lizenzierung und Kosten

ayiyoyoyo verwendet das MIT-Lizenzmodell; die Plattform ist kostenlos und Open Source. Für die Nutzung der Software und mögliche Folgen tragen Sie selbst die Verantwortung; ayiyoyoyo bietet keine ausdrücklichen oder stillschweigenden Garantien.

Wenn Sie das Projekt unterstützen möchten, können Sie in dem Repository einen Issue einreichen, Erfahrungen teilen oder die Entwicklung sponsern. ayiyoyoyo ~

