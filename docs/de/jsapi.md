---
layout: doc
---

# Übersicht über JS-Erweiterungsobjekte

Nach Abschluss des Fensterladens wird das System das Objekt `window.ayiyoyoyo` hinzufügen, das von JavaScript aufgerufen werden kann.
Durch diese Mini-App können verbesserte Funktionen wie die Verwaltung lokaler Ressourcen (z. B. Lesen und Schreiben lokaler Dateien, lokale Benachrichtigungen) genutzt werden.

Nach erfolgreicher Erstellung von `window.ayiyoyoyo` wird der Event `ayiyoyoyoReady` ausgelöst.
Nach Auslösung dieses Events kann das Objekt in JavaScript verwendet werden. Andernfalls tritt ein Fehler auf; dieses Problem kann durch das Abhören des Events gelöst werden.

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

Nach Auslösung des `ayiyoyoyoReady`-Events wird außerdem der Event onloaded ausgelöst und die Datei js/mainwin_on_loaded.js im Verzeichnis der Mini-App (sofern vorhanden) aufgerufen.

## Eigenschaften

| Name               | Typ   | Beschreibung                 | Version   |
|--------------------|--------|----------------------|------------|
| `api`              | object | JS-Erweiterungsobjekt          | 26.11.11.1 |
| `appchip_dir_data` | string | Verzeichnis für die Datenspeicherung der Mini-App | 26.11.11.1 |
| `appchip_id`       | string | Identifikator der Mini-App         | 26.11.11.1 |
| `cwd`              | string | Arbeitsverzeichnis             | 26.11.11.1 |
| `debug`            | bool   | Debug-Zustand             | 26.11.11.1 |
| `dir_home`         | string | Benutzer-Hauptverzeichnis           | 26.11.11.1 |
| `dir_temp`         | string | Aktuelles temporäres Systemverzeichnis     | 26.11.11.1 |
| `pid`              | number | Aktueller Prozessnummer           | 26.11.11.1 |
| `platform`         | string | Webview-Plattform         | 26.11.11.1 |
| `sep_env`          | string | Umgebungsvariablen-Trennzeichen       | 26.11.11.1 |
| `sep_path`         | string | Verzeichnispfad-Trennzeichen       | 26.11.11.1 |
| `token`            | string | Token                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | Basisversionnummer          | 26.12.12.1 |
| `version_python`   | string | Integrierte Python-Version     | 26.12.12.1 |

[//]: # (\| `os_type`            \| string \| Betriebssystem \| geplant \|)

[//]: # (\| `os_arch`            \| string \| Hardwarearchitektur \| geplant \|)

## API-Anfrage und -Rückgabe

Zur einfachen Nutzung hat `ayiyoyoyo` die Erweiterungen nach Funktion in mehrere Module unterteilt, die unter `window.ayiyoyoyo.api` verfügbar sind. Durch
Anrufe über eine Art wie `window.ayiyoyoyo.api.<模块名>.<函数名>` erfolgen.
Alle erweiterten Aufruffunktionen liefern Promise als Rückgabewert. Für die einfache Verständlichkeit werden in der Dokumentation die Rückgabewerte wie üblich beschrieben.

::: info Hinweis
Zu asynchroner Programmierung (z. B.: callback, then, await, async...),
Siehe bitte [JavaScript-bezogene Dokumentation](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript).
:::

ayiyoyoyo erweitert Module und Funktionen mit einer prinzipiell selektiven Haltung; die bestehenden Erweiterungen erfüllen die meisten gängigen Anwendungsfälle.

Falls Sie das gewünschte Modul nicht finden können, können Sie [hier Ihre Anforderung einreichen](https://github.com/Chanix/ayiyoyoyo/issues).
Wir werden regelmäßig organisieren, prüfen, ob Erweiterungen vorgenommen werden sollen, und eine Priorisierung festlegen, um Schritt für Schritt die Verbesserung voranzutreiben.

- Behebung der bestehenden API-Fehler, höhere Priorität
- Hohe Nachfrage, von mehreren Personen eingereicht, höhere Priorität
- Von Projektbeitragenden vorgeschlagen, höhere Priorität

Entschuldigen Sie die begrenzte Zeit und Ressourcen – alle Anforderungen werden so gut wie möglich terminiert umgesetzt, jedoch kann nicht garantiert werden, dass sie tatsächlich umgesetzt werden oder wann.

::: warning Systemkompatibilität
Aufgrund von Unterschieden in den Betriebssystemen gibt es bei bestimmten Modulen und Funktionen Abweichungen oder werden diese nur von begrenzten Betriebssystemen unterstützt.

Wir werden so weit wie möglich die Plattformübergreifende Konsistenz gewährleisten, doch Entwickler müssen dennoch auf Unterschiede achten und **gute Tests durchführen**.
:::

## Merkhilfe



```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

Zum Beispiel sind die folgenden Aufrufe äquivalent:

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

