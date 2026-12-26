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

## Remote-Debugging

In `appchip.json` wird `wv_remote_debugging_port` eingestellt, wodurch ein Remote-Debugging-Port geöffnet werden kann:

```json
{
  "wv_remote_debugging_port": 9222
}
```

Dieser Feldwert wirkt sich auf **beide exe-Versionen aus** (im Code gibt es keine Prüfung auf Debug-Modus), nach Festlegung des Ports sind die Debugging-Methoden identisch mit denen für das Debuggen von normalen Web-Anwendungen.

::: warning In der Produktionsversion sollte dieser Feldwert nicht verbleiben.
`ayiyoyoyoKit.exe` und `ayiyoyoyo.exe` nutzen dieselbe Codebasis und öffnen beide den Debugging-Port von WebView2.
Nach dem Debuggen sollten Sie diesen Feldwert löschen, sonst geben Sie einer externen Anwendung einen Eingang, um die Seite zu übernehmen.
:::

Diese Funktion eignet sich für:

- Automatisierte Tests schreiben (Playwright, Selenium)
- Debugging mit externen Tools verbinden

## Auffrischen und Neustarten

- **Seite auffrischen**: Rechtsklick auf die Seite → „Aufräumen“ wählen
- **Mini-App neu starten**: `appchip.json` ändern oder großflächige Codeänderungen vornehmen, dann Fenster schließen und neu starten

