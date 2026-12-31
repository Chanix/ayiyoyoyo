---
layout: doc
title: "Kanal für AI-Erstellung (in Entwicklung)"
description: "ayiyoyoyo plant, wie AI lokale Mini-Apps erstellen, validieren, installieren und verwalten kann: CLI, Vorlagen, Agent-Skills und MCP."
---

# Kanal für AI-Erstellung (in Entwicklung) {#ai-create}

::: warning Aktueller Status
Der Kanal für die Erstellung durch AI befindet sich noch in **Phase 1.5 Entwicklung** und ist noch nicht als offizielles Feature verfügbar. Diese Seite beschreibt die geplanten Fähigkeiten und Grenzen, die spezifischen Schnittstellen und Befehle gelten jedoch den Dokumentationen zum Launch.
:::

## Zielerfahrung

Es wird erwartet, dass Nutzer in der AI-Programmierassistentin / Agent eine Anforderung äußern, zum Beispiel:

> „Eine lokale Buchhaltungshilfe erstellen, die mit SQLite speichert und CSV exportieren kann.“

Der Agent kann dies selbst erledigen:

```
写小应用（appchip.json + webroot/js）
→ 校验清单与文件
→ 打包成 zip
→ 安装到 ayiyoyoyo
→ 打开窗口并验证数据写入
```

Nutzer müssen `appchip.json` nicht manuell eingeben und sollten möglichst auch keinen Pfad zwischen mehreren Oberflächen kopieren müssen.

## Geplante Bestandteile

| Teil | Funktion | Status |
|---|---|---|
| `ayiyoyoyo` CLI | Führt ohne Oberfläche die Erstellung, Validierung, Verpackung, Installation, Auflistung/Öffnen von Mini-Apps aus; unterstützt `--json` und stabile Ausgabecodes | Planung |
| Mini-App-Vorlagen | Bietet ein kopierbares Rückgrat für lokale Daten, Dateiverarbeitung usw. | Planung |
| `appchip.json` JSON Schema | Lässt Werkzeuge/Editoren Felder und Typen überprüfen | Planung |
| Produkt-Level-`llms.txt` | Lässt AI Produktbeschreibungen, Einstieg, Einschränkungen und Beispiele extrahieren | Derzeit gibt es nur eine Referenz zu JSAPI (`/llms.txt`); im Plan für den Produktzugang |
| Offizieller Agent Skill | Gibt AI an, wann ayiyoyoyo gewählt werden soll, wie er erstellt/überprüft/installiert/behandelt wird | Planung |
| MCP-Server | Exponiert Erstellung, Überprüfung, Packen, Installation, Öffnen usw. als Werkzeuge für MCP-Unterstützte Clients | Planung |

## Warum appchip als AI-Produkt gewählt wird

- Es ist eine **lokale Verzeichnisstruktur + Liste**, die AI wie bei der Erstellung eines normalen Frontend-Projekts generieren kann;
- Es gibt klare `appchip.json` und Verpackungs-/Aktualisierungsprotokolle; das Produkt kann überprüft, installiert und aktualisiert werden;
- Mini-Apps können lokale Dateien lesen und schreiben sowie SQLite nutzen; sie eignen sich für „lokale Mini-Tools generiert durch AI“ und nicht nur für Webseiten;
- Der Basisframework ist für Fenster, Datenordner, Updates und Rollback verantwortlich; die KI muss keine eigene Desktop-Hülle schreiben.

## Was kann man aktuell zuerst tun

Bis der KI-Kanal offiziell freigegeben ist, bleiben die bestehenden Erstellungsmethoden weiterhin verfügbar:

1. Öffne den Mini-App-Manager → `＋ 添加` → `新建小应用`, um die Erstellungsoberfläche zu öffnen;
2. Wähle in der Oberfläche „Remote-Website verpacken“, „Lokale Website verpacken“ oder „Von Grund auf neu“;
3. Ändere die Tags im Manager-Eigenschaften-Bereich (maximal 16, jeweils maximal 12 Zeichen);
4. Entwickler können sich an [Übersicht der Mini-App](/de/what-is-appchip), [Entwicklungsprozess](/de/workflow) und [JSAPI-Hinweise](/de/jsapi) orientieren.

## Ausführungskriterien (Plan)

Wenn Phase 1.5 abgeschlossen ist, werden mit echten Agenten mindestens 2 Szenarien über öffentliche Dokumentation und CLI durchlaufen und erfüllt sein:

- Von natürlicher Sprache bis zur Erstellung, Überprüfung, Verpackung, Installation und Start – der gesamte Prozess erfordert keine manuelle Änderung von JSON;
- Bei Fehlern kann die KI selbstständig aufgrund von `--json`-Fehlern reparieren und erneut versuchen;
- Mindestens eine Durchlauf wird auf allen drei Plattformen Windows / Linux / macOS erfolgreich durchlaufen.
- Startseite: Den AI-Block von „Entwicklung“ auf den offiziellen Zugang umstellen.

Verwandt: [Wahl und Vergleich](/de/compare) · [Veröffentlichung und Upgrade](/de/appchip-update)

