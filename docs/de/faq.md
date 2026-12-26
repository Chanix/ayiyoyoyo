---
layout: doc
title: "Häufig gestellte Fragen"
description: "Häufige Fragen zu ayiyoyoyo Produkten und Entwicklung: Unterschied zu Pake, Systemunterstützung, Tags, Datenpositionen, AI-Kanal sowie technische Fehlerbehebung."
---

# Häufig gestellte Fragen {#faq}

## Produktbezogen

### ayiyoyoyo und Pake / Nativefier unterscheiden sich wie?

Pake und Nativefier konvertieren hauptsächlich Webseiten in Desktop-Hüllen; neben der Verpackung von Webseiten ermöglicht ayiyoyoyo es Mini-Apps, lokale Dateien zu lesen und zu schreiben, SQLite zu verbinden und die Verwaltung von Installationen, Aktualisierungen und Rollbacks zu steuern. Bei minimaler Webseiten-Hülle sind Pake/PakePlus besser geeignet; bei Bedarf an lokalen Fähigkeiten und langfristiger Verwaltung wählen Sie ayiyoyoyo. Eine vollständige Gegenüberstellung finden Sie in [Wahl und Vergleich](/de/compare).

### Muss man Programmieren können?

Nicht unbedingt. DevKit kann über eine Webadresse Mini-Apps erstellen, der Manager kann installieren, aktualisieren und Eigenschaften bearbeiten; um erweiterte Funktionen wie lokale Dateien oder Datenbanken zu nutzen oder Code nachträglich zu schreiben, wenn ein KI-Tool schreibt.

### Ist es kostenlos?

Die Basis und der Manager von ayiyoyoyo verwenden das MIT-Protokoll; die Plattform ist frei und Open Source. Es gibt keine Gebühren pro Erstellung, keine Pro-Erstellungsgrenzen oder eine Paywall; das Repository begrüßt Issues, Feedback und Sponsoring.

### Welche Systeme werden unterstützt?

Derzeit werden Windows 10/11 x64, macOS Intel (gemessen mit 12.7) und Linux x86_64 (gemessen mit Deepin 23) unterstützt. ARM64 ist derzeit nicht offiziell unterstützt; Installer für Windows, macOS `.app`/DMG und Code-Signing sind in späteren Versionen geplant.

### Wo werden die Daten von Mini-Apps gespeichert?

Sie werden im Verzeichnis `appdata/data/<appchip-id>/` von ayiyoyoyo gespeichert; Browser-Cache und Login-Zustand befinden sich in `appdata/wvdata/<appchip-id>/`. Beim Schließen und Neustarten bleiben die Daten erhalten; beim Upgrade einer Mini-App bleiben die Daten erhalten; bei Migration oder Backup genügt es, das gesamte Oberverzeichnis zu kopieren.

### Wie werden Tags verwendet?

- Mini-Apps können in `appchip.json` `tags` schreiben (String-Array, höchstens 8 Elemente, jeweils nicht mehr als 12 Zeichen);
- Sie können auch im Manager rechtsklicken → „Eigenschaften“ und Tags bearbeiten; nach Speicherung werden sie wieder in `appchip.json` der Mini-App geschrieben;
- Die Kategorienleiste filtert nach „Alle / Fest / Alle Tags“ und zeigt die Anzahl an, die Suche wirkt innerhalb der aktuellen Kategorie;
- Inbegriffene Mini-Apps haben keinen eigenen Listendatei, die Tags können nicht bearbeitet werden;
- Beim Upgrade einer Mini-App wird auf `appchip.json` im neuen Paket abgestellt; wenn Sie die ursprünglichen Tags langfristig beibehalten möchten, fügen Sie sie in den Quellcode der Mini-App als `appchip.json` ein.

### Wann kann AI Creation verwendet werden?

Es befindet sich im Entwicklungsstadium Phase 1.5; geplant sind Befehlszeile, Vorlagen, Agent Skills und MCP; nach Abschluss wechselt die Startseite von „Entwicklung“ zu der offiziellen Anbindung mit einer echten Demonstration. Details finden Sie unter [AI Creation-Kanal](/de/ai-create).

## Entwicklung und Fehlersuche

### localStorage IndexedDB Cookie

ayiyoyoyo verwendet bei der Standardstartung des lokalen Servers zufällige Ports; die Browserkern (wie WebView2 oder WebKit) betrachten dies als eine völlig neue Quelle (Origin).

Aufgrund der Sicherheitsrichtlinien des Browsers werden localStorage, IndexedDB und Cookie auf Basis von „Protokoll + Domain + Port“ isoliert, was dazu führt, dass die lokalen persistierenden Daten beim nächsten Start vollständig verloren gehen.

Lösung:

- Im `appchip.json` über den Feldwert `port` den Port angeben;
- Auf die Verwendung von localStorage, IndexedDB und Cookie verzichten;
- Die integrierte Datenspeicherlösung von ayiyoyoyo verwenden (`__A.storage`, `__A.fs`, `__A.sqlite3` usw.).

### Vue

Vue Router bietet hauptsächlich drei Routing-Modi: Hash, HTML5 / History und Memory / Abstract. Achten Sie darauf, im Feld `url` von `appchip.json` die richtigen Werte einzugeben, zum Beispiel `"/"`.

### Position, Größe und Titel des Fensters sind beschrieben, aber wirken nicht.

Mit hoher Wahrscheinlichkeit ist der Präfix für den Feldnamen falsch geschrieben. Die Basis erkennt nur neue Feldnamen mit Anfangsbuchstaben `win_` / `wv_`; das Präfix `main_win_*` aus älteren Versionen wurde bereits ignoriert, und unbekannte Schlüssel in `appchip.json` führen nicht zu Fehlermeldungen, sondern werden stillschweigend mit den Standardwerten ausgeführt.

Typisches Symptom: In der Liste steht `"main_win_width": 1024`, aber das Fenster ist tatsächlich 800×600.

Kontrolliere die Feldliste in [Kurzbeschreibung der Mini-App - appchip.json](/de/what-is-appchip#appchip-json) und passe sie entsprechend an.

### Der Öffnen einer Remote-Website ist sehr langsam, es bleibt ständig ein leeres Bildschirm.

Die Basis enthält bereits in der Remote-Modus-Einstellung eine Warte-Seite und einen Timeout-Notfallmechanismus (bei Domain-Auflösungsfehlern oder Verbindungszeitüberschreitungen werden Gründe und die Schaltfläche „Wiederholen“ angezeigt), sodass es nicht endlos leer bleibt. Wenn du trotzdem langsam findest, liegt das an der eigenen Antwortgeschwindigkeit der Website.

Details zum Feld `win_url_timeout` siehst du in [Betriebsmodus - Remote-Server-Modus](/de/run-modes#remote-mode).

### Der `__A` im Seiteninhalt ist undefined.

`__A` (`window.ayiyoyoyo.api`) wird erst nach Abschluss des Seitenladen injiziert. In beiden Fällen kann es zu Überschneidungen kommen:

- Der Skript läuft bereits vor der Injektion ab – erhört `ayiyoyoyoReady`-Ereignisse oder prüft `window.__A`;
- Die Seite befindet sich in einem **Sub-Framework** (z. B. `iframe srcdoc`) – `__A` wird nur im Hauptframework injiziert, im Sub-Framework gibt es ihn nativ nicht.

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

### Muss die Versionnummer der Mini-App mit der Basisversion übereinstimmen?

**Nein, das ist nicht notwendig – beide sind vollständig unabhängig.** `version` in `appchip.json` ist die eigene Version der Mini-App, die beliebig gewählt werden kann (z. B. `1.0.0`); die Basisversion (wie `26.12.27`) hat damit nichts zu tun. Im integrierten „Mini-App-Manager“ wird die Basisversion angezeigt, nicht die Version der Mini-App.

### Warum gibt es keine Option „Alle aktualisieren“?

Aktuelle Version entfernt den Schalter für Batch-Updates, um eine langanhaltende Blockierung der Oberfläche bei langsamer Internetverbindung zu vermeiden; bitte aktualisiere einzelne Mini-Apps im Manager über die rechte Maustaste → „Update prüfen“. Fehlgeschlagene Updates beeinträchtigen keine anderen Mini-Apps.

