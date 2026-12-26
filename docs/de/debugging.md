---
layout: doc
---

# Debugging-Methoden {#debugging}

ayiyoyoyo bietet Debugging-Erfahrungen wie in der Webentwicklung.

## Debugging-Modus

Mit `--debug` starten, um den Debugging-Modus zu aktivieren (ohne Parameter läuft der Produktionsmodus):

```shell
ayiyoyoyo --appchip __default__ --debug
```

Im Debugging-Modus werden automatisch aktiviert:

- Terminal-/Konsolenausgabe mit Protokollen und Fehlermeldungen
- Entwicklertools des Browsers (DevTools)

Beim Start aus einem Terminal gehen die Protokolle in dieses Terminal; unter Windows hängt `--debug` sich an eine vorhandene Konsole an oder öffnet ein neues Konsolenfenster. Ohne `--debug` ist das Standard-Kontextmenü deaktiviert und das Logging standardmäßig aus.

## Terminalfenster

Der Log-Level wird über die Umgebungsvariable `AYIYOYOYO_LOG` gesteuert (off / error / warn / info / debug); im Produktionsmodus ist Logging standardmäßig aus.

## DevTools

DevTools ist das wichtigste Werkzeug zum Debuggen von Frontend-Code und entspricht den Chrome-Entwicklertools.

### Öffnen

- **Automatisch öffnen**: beim Start mit `--debug` (kann in `appchip.json` mit `wv_open_devtools_in_debug: false` deaktiviert werden)
- **Manuell öffnen**: während `--debug` auf der Seite rechtsklicken und „Untersuchen“ wählen

### Häufig verwendete Funktionen

- **Console**: `console.log` ansehen, JS ausführen
- **Elements**: DOM ansehen und bearbeiten
- **Network**: Netzwerkanfragen ansehen
- **Sources**: Debugging mit Haltepunkten

Weitere Tipps siehe [Chrome DevTools-Dokumentation](https://developer.chrome.com/docs/devtools?hl=zh-cn).

## Remote-Debugging

Nur unter Windows (WebView2) unterstützt (wie in der Python-Version; Linux/macOS ignorieren dieses Feld). In `appchip.json` `wv_remote_debugging_port` setzen, um einen Remote-Debugging-Port zu öffnen:

```json
{
  "wv_remote_debugging_port": 9222
}
```

Dieses Feld gilt sowohl im Produktions- als auch im Debugging-Modus; nach Festlegen des Ports kann man sich mit `http://127.0.0.1:9222/json` verbinden und wie eine normale Webanwendung debuggen.

::: warning Im Produktionsmodus nicht stehen lassen
Der Port wird auch im Produktionsmodus geöffnet. Nach dem Debuggen das Feld entfernen, sonst erhält ein externes Programm einen Zugang zur Steuerung der Seite.
:::

Dieses Feature eignet sich für:

- Automatisierte Tests (Playwright, Selenium)
- Verbinden und Debuggen mit externen Werkzeugen

## Auffrischen und Neustarten

- **Seite auffrischen**: im Debugging-Modus rechtsklicken und „Neu laden“ wählen
- **Mini-App neu starten**: nach Änderungen an `appchip.json` oder größeren Codeänderungen das Fenster schließen und erneut starten
