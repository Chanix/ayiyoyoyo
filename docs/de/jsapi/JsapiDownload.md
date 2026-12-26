---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

Datei herunterladen, mit Synchronisierungsergebnissen, abfragbarer Fortschrittsanzeige und Abbruchmöglichkeit.

Designmerkmale:
- download blockiert bis zum Ende des Downloads und gibt {ok, path, size, error} zurück; die Frontend-Seite wartet direkt darauf.
- download wird im Arbeitsthread der Bridge ausgeführt, ohne GUI zu beeinflussen, thread-sicher.
- progress() gibt einen gesperrten Dictionary zurück, der während des blockierenden downloads gleichzeitig aufgerufen werden kann.
- cancel() setzt das Abbruflag; der Download-Thread wird nach dem Prüfen im nächsten Leschleifenstopp beendet.
- Zu einem Zeitpunkt darf nur ein Download laufen: Ein gleichzeitiger Aufruf von download liefert sofort error='Another download is in progress.' zurück.
- Unterstützt angegebene Referer.
- Priorität der Dateinamenquelle: expliziter file_name > Content-Disposition > URL-Pfad.
- Bei overwrite=True (Standard) wird die Datei mit demselben Namen überschrieben; bei overwrite=False werden automatisch die Endungen (1), (2) hinzugefügt.

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

Die Anfrage beendet den aktuellen Download.

Es wird nur das Abbruch-Zeichen gesetzt; der tatsächliche Abbruch erfolgt bei der nächsten Prüfung des Leseprozesses im Download-Thread.
read() selbst blockiert am Socket und wartet maximal auf eine Zeit für Block-Lesevorgänge oder einen Timeout.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

Synchroner Dateidownload; Rückgabe erfolgt erst nach Beendigung des Vorgangs.

::: info Hinweis
Priorität der Dateinamenquelle: expliziter file_name > Content-Disposition > URL-Pfad.
Der Speicherordner wird durch save_dir bestimmt; bei Leere verwendet er den aktuellen Arbeitsordner.
Während des Downloads werden zunächst temporäre Dateien geschrieben; nach Festlegung des endgültigen Dateinamens erfolgt dann die atomare Umbenennung.
Bei overwrite=True (Standard) wird die Datei mit demselben Namen überschrieben; bei overwrite=False werden automatisch die Endungen (1), (2) hinzugefügt.
Zu einem Zeitpunkt darf nur ein Download laufen; wenn bereits ein Download läuft, wird sofort error='Ein weiterer Download ist im Gange.' zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| url | string | Download-Adresse, nur unterstützt http/https. |
| file_name | string | (Optional) Dateiname oder absolute Pfad. Wenn leer, wird durch Server oder URL bestimmt. |
| save_dir | string | (Optional) Speicherordner. Wenn leer, verwendet der aktuelle Arbeitsordner. |
| referer | string | (Optional) Referer-Header; wird nicht gesendet, wenn leer. |
| overwrite | boolean | (Optional) Ob das Zieldatei bereits existiert, überschrieben werden soll. Standardmäßig true. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| path | string \| null | Tatsächlicher absoluter Speicherpfad; bei Fehler null |
| size | number \| null | Anzahl der Dateibytes; bei Fehler null |
| error | string | Fehlermeldung, bei Erfolg leerer String; bei Abbruch 'Von Benutzer abgebrochen.' |

```javascript
const res = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    'https://example.com/page.html');
// 不覆盖同名文件
const res2 = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    '', '', false);
```

## progress() <Badge type="tip" text="Since 26.12.12.1" /> {#progress}

Abrufen des aktuellen Herunterladefortschritts.

Kann während der Blockierung von download gleichzeitig aufgerufen werden. Das Rückgabewert ist eine Snapshot-Ansicht.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

