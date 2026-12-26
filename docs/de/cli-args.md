---
layout: doc
---

# Befehlszeileneingaben {#cli-args}

ayiyoyoyo unterstützt die Übertragung von Parametern über Befehlszeileneingaben zur Steuerung des Verhaltens.

## Parameterübersicht

| Parameter                 | Beschreibung                                                    |
|:---------------------|:--------------------------------------------------------|
| `--appchip <id>`     | Die zu startende Mini-App, Standardwert ist `__default__` (Mini-App-Manager)  |
| `--http-port <port>` | Port, auf dem der lokale HTTP-Dienst lauft (1–65535); bei Nichtangabe wird ein zufälliger Port zugewiesen   |
| `--params <text>`   | Zusätzliche Parameter für diesen Start, unverändert übergeben (durch Leerzeichen getrennt) |
| `--debug`            | Debug-Modus: Logs anzeigen, DevTools automatisch öffnen, Standard-Kontextmenü aktivieren |
| `--help`             | Hilfeinformationen anzeigen                                            |

Parameter werden einheitlich in Form von `--名字 值` angegeben (getrennt durch Leerzeichen, nicht `=`).

## Detaillierte Parameterbeschreibung

### --appchip

Die bei Start ausgeführte 小应用.

```shell
ayiyoyoyo --appchip my_appchip
```

### --params

Zusätzliche Parameter für diesen Start (durch Leerzeichen getrennt), werden unverändert an die Basis übergeben; `appchip.run` / `appchip.runWait` leiten `params` beim Start einer anderen Mini-App ebenfalls unverändert weiter.

```shell
ayiyoyoyo --appchip my_appchip --params "foo bar"
```

### --debug

Im Debug-Modus starten: Ausführungsprotokolle im Terminal/Konsole ausgeben, DevTools automatisch öffnen sowie das Standard-Kontextmenü und Debug-Shortcuts aktivieren. Ohne diesen Parameter ist das Standard-Kontextmenü deaktiviert und das Logging standardmäßig aus. Siehe [Debugging-Methoden](debugging).

```shell
ayiyoyoyo --appchip my_appchip --debug
```

### --http-port

Port, auf dem der lokale HTTP-Dienst lauft. **Nur im lokalen Server-Modus nützlich** (`url` ist weder `http(s)://` noch `file://`);
Im Remote-Site- und Datei-Modus werden keine lokalen Dienste gestartet; dieser Parameter hat keinen Einfluss auf diese Modi.

```shell
ayiyoyoyo --appchip my_appchip --http-port 18099
```

Priorität:

```
appchip.json 的 port 字段  >  --http-port  >  随机端口
```

Das heißt, wenn die 小应用 selbst `port` festlegt, wird dieser Parameter im Befehlszeilen-Interface ignoriert.

::: tip Bei einem festen Port gibt es einen festen origin.
Im lokalen Server-Modus bestimmt der Port die Quelle der Seite (origin). Wenn man in der 小应用 Browser-Speicher wie `localStorage` verwenden möchte,
muss der Port festgelegt werden (`port` oder `--http-port` von `appchip.json`); andernfalls sind die Daten bei jedem Start ungültig.
Siehe [Betriebsmodi](run-modes) für Details.
:::

### --help

Zeigt Hilfeinformationen an.

```shell
ayiyoyoyo --help
```

