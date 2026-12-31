---
layout: doc
title: "Download von ayiyoyoyo"
description: "Download der neuesten Version von ayiyoyoyo: Grüne ZIP-Datei für Windows, macOS und Linux, mit SHA256-Prüfsumme und Systemanforderungen."
---

# Download von ayiyoyoyo {#download}

Alle Versionen von ayiyoyoyo sind auf GitHub Releases veröffentlicht; derzeit ist eine grüne ZIP-Datei verfügbar (schnell entpackt und sofort nutzbar).

**Download der neuesten Version:** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## Wählen Sie Ihre Plattform

| Plattform | Datei herunterladen | Systemanforderungen | Status |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 und höher + WebView2 | Verifiziert (Windows 11) |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 und höher Intel | Verifiziert (macOS 12.7) |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | Verifiziert (deepin 23) |
| Windows / Linux / macOS ARM64 | — | — | Noch nicht offiziell unterstützt |

> Derzeit als unverschlüsselter Vorab-Compressed-Archive veröffentlicht; es wurden noch keine Windows-Installer, macOS `.app` / DMG oder Linux `.deb` bereitgestellt; diese werden in späteren Versionen hinzugefügt.

## Nach dem Herunterladen

1. Herunterladen des Compressed-Archives für die jeweilige Plattform sowie der Datei `.sha256` desselben Namens;
2. Prüfung SHA256 (optional, aber empfohlen):
   - Windows: `certutil -hashfile <文件名> SHA256`
   - Linux: `sha256sum <文件名>`
   - macOS: `shasum -a 256 <文件名>`
3. Extrahieren in eine beliebige Datei, zum Beispiel `C:\ayiyoyoyo` oder `/home/user/ayiyoyoyo`;
4. Starten:
   - Windows: Doppelklicken auf `ayiyoyoyo.exe` im Oberordner
   - Linux: Doppelklicken auf `ayiyoyoyo.desktop` oder ausführen von `bin/ayiyoyoyo`
   - macOS: Ausführen von `bin/ayiyoyoyo`

Detaillierte Schritte und Systemanforderungen siehe [Schnellstart](/de/getting-started).

## Aufrüsten und Rollback

- **Mini-App-Aufrüsten**: Rechtsklick im Manager auf die Mini-App → „Update prüfen“, ersetzen nur die Programmdateien, Benutzerdaten bleiben erhalten.
- **Basis-Upgrade**: im Mini-App-Manager Einstellungen → Über → „Auf Updates prüfen“ öffnen und dann auf „Basis-Upgrade“ klicken (Single-Payload-Prüfung, vorherige Version bleibt erhalten, Rollback möglich). Beim manuellen Ersetzen ayiyoyoyo schließen, `appdata/` sichern, nur Programmdateien/-ordner ersetzen und `appdata/` niemals löschen.
- **Basis-Rollback**: `ayiyoyoyo.exe --rollback` (Windows-Startsymbol oben) bzw. `bin/ayiyoyoyo --rollback` (Linux/macOS) ausführen, um auf die in `last-good-version.txt` notierte oder die vorherige verfügbare Version (inkl. altem `bin/`) zurückzukehren.
- Massen-Updates finden im Manager unter Einstellungen → Mini-Apps statt; eine einzelne Mini-App aktualisieren Sie per Rechtsklick → Mehr... → Auf Updates prüfen.

## Version und Prüfung

- Die GitHub-Releases-Seite listet das vollständige Paket, die Update-Datei, `sha256` und die Release-Notes für jede Plattform auf.
- Prüfen Sie den Inhalt der Datei auf einen SHA-256-Wert (64-Bit-Hexadezimalkleinschreibung) der entsprechenden Datei.
- Falls die Herunterladung unterbrochen wurde oder die Prüfung nicht übereinstimmt, laden Sie bitte erneut herunter und führen Sie keine weitere Entpackung und Ausführung durch.

## Alte Versionen

In der Liste der Labels auf GitHub Releases finden Sie historische Versionen:

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## Verwandte Links

- [Schnellstart](/de/getting-started)
- [Wahl und Vergleich](/de/compare)
- [Häufig gestellte Fragen](/de/faq)
- [Quellcode des Projekts (Dokumentation und Website)](https://github.com/Chanix/ayiyoyoyo)

