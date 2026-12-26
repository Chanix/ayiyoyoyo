---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

Prozessverwaltung und -operationen.

Bietet die Möglichkeit, externe Programme auszuführen, Prozesse abzufragen und zu steuern.

::: info Hinweis
Die Schnittstellen zur Beendigung von Prozessen (kill / terminate / suspend) sind zerstörerisch,
Der Aufrufer muss das Zielprozess selbst überprüfen. Alle Methoden liefern eine einheitliche Struktur; bei Fehler
wird ok=False zurückgegeben, anstatt eine Ausnahme zu werfen.
:::
::: danger Gefahr
Durch dieses Modul kann jede beliebige Prozess ausgeführt werden (innerhalb der Benutzerrechte), Risiken tragen die Nutzer selbst.
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Führe das angegebene ausführbare Programm aus (ohne Wartezeit), gebe die Prozessnummer zurück.

::: info Hinweis
Wenn bin\_name der Befehlname ist (und nicht die absolute Pfadangabe), muss er im PATH enthalten sein;
Innere Befehle wie cmd (z. B. dir, echo) müssen über \`cmd /c\` aufgerufen werden.
params wird nach POSIX-Shell-Regeln interpretiert; Windows-Pfade mit Leerzeichen müssen durch Anführungszeichen eingeschlossen werden.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| bin_name | string | Pfad zum ausführbaren Programm oder Befehlname. |
| params | string \| array | (Optional) Zusätzliche Befehlsargumente. Zeichenketten werden nach Shell-Regeln interpretiert |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| pid | number \| null | Prozessnummer |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

Führe das angegebene ausführbare Programm aus und warte auf dessen Beendigung, gebe das Ausführungsergebnis zurück.

::: info Hinweis
Wenn bin\_name der Befehlname ist (und nicht die absolute Pfadangabe), muss er im PATH enthalten sein;
Innere Befehle wie cmd (z. B. dir, echo) müssen über \`cmd /c\` aufgerufen werden.
params-Zeichenkette wird nach Shell-Regeln interpretiert (in Windows werden Backslashes als Pfadwörter beibehalten; Leerzeichen in Pfaden müssen durch Anführungszeichen eingeschlossen werden),
Auch kann man direkt eine Zeichenketten-Array übergeben (ohne Aufteilung, empfohlen).
Die Ausgabe wird automatisch anhand der lokalen Kodierung/UTF-8 erkannt und dekodiert (kein mehr hardcoded utf-8).
Überschreitet die Timeout-Zeit, wird das Subprozess gestoppt und ok=false zurückgegeben (der Meldung steht 'Timeout' voran).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| bin_name | string | Pfad zum ausführbaren Programm oder Befehlname. |
| params | string \| array | (Optional) Zusätzliche Befehlszeilenparameter. Standardwert: "" |
| timeout | number | (Optional) Wartezeit bis Timeout (in Sekunden). null bedeutet, dass man ständig wartet. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Ob die Ausführung erfolgreich war (bedeutet nicht, dass der Exit-Code 0 ist) |
| retcode | number \| null | Prozess-Rückgabewert |
| stdout | string | Standardausgabe |
| stderr | string | Standardfehlerausgabe |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Prüft, ob der angegebene Prozess existiert.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Existiert der Prozess? |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

Erhalten Sie detaillierte Informationen über den angegebenen Prozess.

::: info Hinweis
info ist das Ergebnis von psutil.Process.as\_dict(), die Feldnamen finden sich in der Dokumentation von psutil, sie können je nach Version variieren.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| info | object \| null | Prozess-Informationendictionary (Ergebnis von as\_dict von psutil) |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

Zwingen Sie den angegebenen Prozess zum Beenden.

::: info Hinweis
Unter UNIX sendet SIGKILL; unter Windows verwendet TerminateProcess.
:::
::: danger Gefahr
Der Prozess wird sofort beendet, ohne die Möglichkeit, Daten zu sichern.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

Erhalten Sie eine Liste der PIDs aller aktuellen Prozesse.

| Rückgabewert | Beschreibung |
|:---|:---|
| array | Liste der Prozess-IDs. |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

Wiederaufnahme des angegebenen Prozesses.

::: info Hinweis
SIGCONT in UNIX senden; alle Threads in Windows wiederherstellen.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

Signal an ein bestimmtes Prozesskonto senden.

::: info Hinweis
In UNIX entspricht dies os.kill(pid, sig);
In Windows werden nur SIGTERM, CTRL\_C\_EVENT und CTRL\_BREAK\_EVENT unterstützt,
wobei SIGTERM als Alias von kill() gilt.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |
| signal | number | Signalwert (siehe Konstanten des signal-Moduls). |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

Das bestimmte Prozesskonto suspendieren.

::: info Hinweis
SIGSTOP in UNIX senden; alle Threads in Windows suspendieren.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

Das bestimmte Prozesskonto beenden.

::: info Hinweis
SIGTERM in UNIX senden; in Windows entspricht dies kill().
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| pid | number | Prozess-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.process.terminate(1234);
```

