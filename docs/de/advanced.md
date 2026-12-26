---
layout: doc
title: "Fortgeschrittene Nutzung"
description: "ayiyoyoyo Leistungshinweise, Stil und JS-Insertion, Tastenkürzel, Ziehen und Anleitung zum Skriptentwickeln."
---

# Fortgeschrittene Nutzung {#advanced}

## Leistung und Cross-Prozessaufrufe

ayiyoyoyo läuft auf System-WebView + Native-Host und eignet sich für Entwicklungs-Effizienz-Tools, internen Tools und lokale Mini-Apps; nicht für Systeme mit extremen Anforderungen an Reaktionszeit.

Aufrufe zwischen WebView (JavaScript) und Basis kosten Zeit (ein Crossing-Aufruf etwa 1,5–2 Millisekunden). Bei Effizienzgewinn sollten Rück- und Vorbewegungen minimiert werden:

- Um 20 kleine Dateien zu lesen: Versuchen Sie, sie in Batch-Aktionen zu kombinieren, um Crossing-Aufrufe im Loop zu reduzieren;
- Um die Fenstergröße zu folgen: `setInterval` abfragen statt zu polling, stattdessen `js/mainwin_on_resized.js` schreiben, damit die Basis nach dem Vorgang eine Meldung sendet;
- Aktionen, die in einen einzigen Aufruf integriert werden können, sollen integriert werden; Neukompilierungen erfolgen in Unterprozessen (`__A.process`).

## Seitenstil umschreiben

Im injizierten JS kann man DOM und CSS manipulieren, ursprüngliche Werbebanner entfernen, nicht benötigte Module löschen und sogar das Interface neu gestalten.

Events nach dem Laden der Seite können in `js/mainwin_on_loaded.js` geschrieben werden; beachte, dass `__A` erst nach dem Laden der Seite injiziert wird; bei Bedarf `ayiyoyoyoReady` abhören oder `window.__A` polling (siehe [Häufige Fragen](/de/faq)).

## Tastenkürzel und injizierter JS

- **Tastenkürzel innerhalb der Seite** (wirken nur, wenn das Fenster das Fokus-Objekt erhält): direkt `document.addEventListener('keydown', ...)` verwenden;
- **Globale Tastenkürzel** (aktivieren auch, wenn die Anwendung nicht im Vordergrund ist): [`__A.hotkey`](/de/jsapi/JsapiHotkey) verwenden, reiner Benutzerberechtigungszugriff, kein Administrator erforderlich; Unterstützt sowohl eingebaute Aktionen (`toggle` / `show` / `hide` / `quit` / `reload`) als auch Seiten-Rückrufe;
- Event-Skripte können in die Seite injiziert werden und `window` abfragen, geeignet zum Abhören von Seitenevents, Verarbeitung von Tastatur-Tastenkürzeln usw.

## Ziehen und System-Eingaben

Ziehen, Scrollen und spezielle Klicks in Web können mit JS gesteuert werden (Browser-Ereignisse wie `dragstart` / `wheel` / `pointerdown` funktionieren in WebView einwandfrei).

Wenn es darum geht, System-Ebene-Eingaben wie „andere Software bedienen“ zu simulieren, verfügt die Basis derzeit **keine** integrierten Automatisierungsmodule; zunächst können Sie mit `__A.process` externe Tools oder Systembefehle aufrufen.

## Skriptentwicklung

Injizierbare Skripte in Mini-Apps können den DOM der Seite manipulieren, die `__A`-Erweiterung aufrufen; viele Aufgaben, die Browser-Erweiterungen erledigen können, sind hier ebenfalls möglich und es ist außerdem möglich, lokale System-APIs aufzurufen.

Bitte nutzen Sie diese Funktionen nur in Mini-Apps/Webseiten, denen Sie vertrauen, und halten Sie sich an die Nutzungsbedingungen der Zielwebsite.

## Lernmaterialien

- [Übersicht über Mini-Apps](/de/what-is-appchip): Listenfelder, Ordnerstruktur, Event-Skripte
- [Betriebsmodi](/de/run-modes): Remote / lokaler Server / Datei / Inline HTML
- [Entwicklungsprozess](/de/workflow): Von der Erstellung bis zur Verbreitung
- [JS-Erweiterungen und API](/de/jsapi): 19 Gruppen JSAPI-Referenzen
- [Methode zur Fehlersuche](/de/debugging): Logs, DevTools, Remote-Debugging

