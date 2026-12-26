---
layout: doc
---

# Debugging-Methoden {#debugging}

ayiyoyoyo bietet ein Debugging-Erlebnis, das mit Web-Entwicklung übereinstimmt.

## Debugging-Modus

Die Debugging-Funktion ist nur unter **ayiyoyoyoKit.exe** verfügbar. Bei Start mit `ayiyoyoyo.exe` ist es der Produktionsmodus, keine Debugging-Tools werden bereitgestellt.

Wenn Sie die kleine App mit ayiyoyoyoKit starten, wird automatisch geöffnet:

- Ein Terminalfenster, das den Ausführungsprotokoll und Fehlerinformationen anzeigt
- Browser-Entwickler-Tools (DevTools)

## Terminalfenster

Das Terminalfenster zeigt die Grundlagen-Diagnoseinformationen von ayiyoyoyo an.

## DevTools

DevTools sind das Hauptwerkzeug zur Fehlersuche im Frontend-Code, identisch mit den Entwicklertools von Chrome.

### Öffnen

- **Automatisches Öffnen**: beim Start mit ayiyoyoyoKit
- **Manuelles Öffnen**: Führe die Mini-App mit ayiyoyoyoKit aus, klicke im Browser mit der rechten Maustaste und wähle „Prüfen“

### Häufig verwendete Funktionen

- **Console**: `console.log` anzeigen, JS ausführen
- **Elements**: DOM anzeigen und bearbeiten
- **Network**: Netzwerkanfragen anzeigen
- **Sources**: Breakpoint-Debugging

Weitere Tipps findest du in der [Chrome DevTools-Dokumentation](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## Auffrischen und Neustarten

- **Seite auffrischen**: Rechtsklick auf die Seite → „Aufräumen“ wählen
- **Mini-App neu starten**: `appchip.json` ändern oder großflächige Codeänderungen vornehmen, dann Fenster schließen und neu starten

