---
layout: doc
---

# ayiyoyoyo.api.python <Badge type="tip" text="Since 26.11.11.1" />

Python-Unterstützung

Bietet dem Frontend die Möglichkeit, Python-Quellcode/Dateien auszuführen.

Begrenzungen und Einschränkungen:
- Die Umgebungen zwischen Skripten sind voneinander isoliert; bei jeder Ausführung wird ein neuer Namespace erstellt;
- Die Basis injiziert keine Host-Objekte aktiv (der Namespace enthält nur \_\_name\_\_ / \_\_file\_\_ / \_\_builtins\_\_),
jedoch ist \_\_builtins\_\_ vollständig; Skripte können weiterhin Host-Module importieren, deren Quelle sie selbst vertrauen müssen;
- Skripte können frei beliebige installierte PyPI-Pakete importieren;
- Kein Ausführungs-Timer: Ein Tod-Cycle im Skript führt dazu, dass diese Aufrufsequenz nicht zurückkehrt (blockiert die Hauptthread der Basis nicht);
- Mehrfachaufrufe werden auf der Basisseite sequenziell ausgeführt – die stdout-Redirection ist prozessweit global; Parallelität führt zu Blockaden;
- Die Ergebnisse werden über \_\_result\_\_ an JS zurückgegeben.

Rückgabe-Struktur (alle Methoden gleich):
\`\`\`
{'ok': True,  'result': <\_\_result\_\_>, 'error': '', 'traceback': '', 'stdout': '...'}
{'ok': False, 'result': None, 'error': '...', 'traceback': '...', 'stdout': '...'}
\`\`\`

::: info Hinweis
\_\_result\_\_ wird in Python → JavaScript umgewandelt; nur bestimmte Typen werden unterstützt:
|   Python   | JavaScript     |
|:------:|:-------|
| bool | boolean |
| int / float | number |
| str | string |
| list / tuple | Array |
| dict | Object |
:::
::: danger Gefahr
Durch dieses Modul können Sie die leistungsstarken Fähigkeiten von Python nutzen; Risiken tragen Sie selbst.
:::

## exec(pysrc) <Badge type="tip" text="Since 26.11.11.1" /> {#exec}

Führen Sie einen Abschnitt Python-Quellcode aus und geben Sie ein strukturiertes Ergebnis zurück.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pysrc | string | Python-Quellcode |

| Rückgabewert | Beschreibung |
|:---|:---|
| dict[str, any] | Siehe obige \_\_Rückgabe-Struktur\_\_ |

```javascript
await __A.python.exec("__result__ = 12345");
```

## execFile(py_filepath) <Badge type="tip" text="Since 26.11.11.1" /> {#execFile}

Ausführen des angegebenen Python-Datei.

::: info Hinweis
Die relative Pfadangabe wird anhand des aktuellen Arbeitsverzeichnisses des Prozesses (appdata) interpretiert; es wird empfohlen, den absoluten Pfad zu übergeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| py_filepath | string | Pfad zur Python-Datei |

| Rückgabewert | Beschreibung |
|:---|:---|
| dict[str, any] | Siehe obige \_\_Rückgabe-Struktur\_\_ |

```javascript
await __A.python.execFile("D:/appchips/hello/plugins/hello.py");
```

