---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

Aktionen im Dateisystem.

Bietet Fähigkeiten zum Lesen und Schreiben von Text, Binärdaten, Verzeichnisoperationen usw., läuft mit den Berechtigungen des aktuellen Benutzers.

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

Erhalten des Dateinamensabschnitts einer Pfadangabe.

::: info Hinweis
Gibt eine leere Zeichenkette zurück, wenn ein Fehler auftritt.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Dateiname; bei Fehlern ist dies eine leere Zeichenkette. |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

Datei oder Verzeichnis kopieren.

::: info Hinweis
Für Dateien: shutil.copy2 (Beibehaltung der Metadaten); für Verzeichnisse: shutil.copytree.
Standardmäßig overwrite=False; bei Vorhandensein des Ziels erfolgt ein Fehler.
Wenn overwrite=True für das Verzeichnis, wird das gesamte Zielverzeichnis ersetzt (ohne Fusionierung): Zuerst wird es vollständig in das temporäre Verzeichnis kopiert,
danach erfolgt die Einfügung; bei Fehler bleibt das ursprüngliche Zielverzeichnis unverändert, halbierte Inhalte treten nicht auf.
Überschneidungen von Quelle und Ziel (gleiche Pfade / Ziel liegt innerhalb der Quelle / Quelle liegt innerhalb des Ziels) werden abgelehnt.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| src | string | Quellpfad. |
| dst | string | Zielpfad. |
| overwrite | boolean | (Optional) Übernehmen bei Vorhandensein des Ziels. Standardmäßig false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

Erhalten des übergeordneten Verzeichnispfads der Dateipfad.

::: info Hinweis
Gibt eine leere Zeichenkette zurück, wenn ein Fehler auftritt.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Parent-Verzeichnis, bei Fehler leer als String. |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Prüfen, ob der Pfad existiert.

::: info Hinweis
Intern OSError verschlucken; Situationen wie unzureichende Rechte oder ungültige Pfade liefern ebenfalls False zurück; Nicht-Pfad-Werte wie path=None liefern ebenfalls False zurück.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ob der Pfad existiert. |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

Archivdateien (zip oder tar.gz) entpacken.

- Unterstützt \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\`; Schrägstriche in Mitgliedpfaden werden einheitlich als \`/\` behandelt,
Bei \`strip\_top=True\` wird die erste Ebene des Verzeichnisses verworfen (wirkt für sowohl zip als auch tar)
- Zuerst vollständige Prüfung, dann Entpacken (absolute Pfade / \`..\` durchschneiden / Mitgliedtyp: Nur normale Dateien und Verzeichnisse akzeptiert;
tar lehnt alle Symlink- und Hardlinks separat ab; bei zip werden nach dem Entpacken die Rechtebits an den externen Eigenschaften wiederhergestellt)
- Zip-Bomb-Schutz: Wenn die Anzahl der Einträge über 100000 liegt oder die gesamte Entpackungsgröße mehr als 2 GiB beträgt, wird direkt abgelehnt, ohne dass irgendwelche Dateien erstellt werden
- Zuerst in ein temporäres Verzeichnis neben dem Zielverzeichnis entpacken, erst nach vollständigem Erfolg übertragen: Wenn das Ziel nicht existiert, wird es komplett umbenannt;
Wenn das Ziel bereits existiert, werden die Dateien zusammengeführt (namensgleiche Dateien überschrieben, andere vorhandene Dateien bleiben erhalten).
Prüfung oder Entpacken fehlschlägt – es hinterlässt kein halbes Inhalt und ändert auch nicht die vorhandenen Zielverzeichnisse

::: info Hinweis
Automatische Auswahl der Implementierung nach Dateinamen, \*\*zip unter Windows und tar.gz unter Unix werden unterstützt\*>:
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| archive | string | Pfad des Archivs. |
| dest | string | Zielverzeichnis (wird automatisch erstellt, wenn es nicht existiert). |
| strip_top | boolean | (Optional) Entfernen der ersten Ebene des Verzeichnisses. Standard: false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| files | number | Anzahl der extrahierten Dateien |
| dest | string | Zielverzeichnis |
| msg | string | Ergebnisbeschreibung |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

Prüfen, ob ein Pfad ein Verzeichnis ist.

::: info Hinweis
Intern OSError verschluckt – bei fehlenden Rechten, ungültigen Pfaden usw. wird ebenfalls False zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ist der Pfad ein Verzeichnis? |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

Prüfen, ob der Pfad ein Datei ist.

::: info Hinweis
Intern OSError verschluckt – bei fehlenden Rechten, ungültigen Pfaden usw. wird ebenfalls False zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ist der Pfad eine Datei? |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

Verbinden von Pfaden.

::: info Hinweis
Verbinden mit Systemtrennzeichen, automatische Behandlung von überflüssigen Trennzeichen.
Bei keinen Parametern oder bei einem Fehler wird eine leere Zeichenkette zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| parts | string | Pfadfragmente, variabler Parameter. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Ergebnis der Verbindung; bei Fehler ist es eine leere Zeichenkette. |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

Auswählen des Inhalts eines Verzeichnisses (ohne Recursivität).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zu einem Verzeichnis. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| entries | array \| null | Eintragliste, jeder Eintrag enthält: |
| name | string | Name |
| path | string | Vollständige Pfadangabe |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | Anzahl Bytes (für Verzeichnisse 0) |
| mtime | number | Änderungsdatumstempel |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

Recursives Erstellen von Verzeichnissen (inklusive aller erforderlichen übergeordneten Verzeichnisse).

::: info Hinweis
Fehlt es bereits, wird kein Fehler ausgelöst.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zu einem Verzeichnis. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| created | boolean | Ob diesmal neu erstellt wurde (vorhanden: false) |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

Lese das Binärfile und gebe den Inhalt als base64 zurück.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zum Datei- oder Ordner-File. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| base64 | string \| null | Inhalt des base64 (bei Erfolg) |
| size | number \| null | Anzahl der Bytes (bei Erfolg) |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

Lese das Textfile.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zum Datei- oder Ordner-File. |
| encoding | string | (Optional) Kodierung, Standard 'utf-8-sig'. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| text | string \| null | Inhalt des Files (bei Erfolg) |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

Lösche ein File oder einen leeren Ordner.

::: info Hinweis
Wenn der Pfad nicht existiert, gilt dies als Löschvorgang erfolgreich; Erfolg zurückgeben.
Wenn die Verzeichnisstruktur nicht leer ist, erfolgt ein Fehler – verwenden Sie rmtree.
Symbolische Verweise (einschließlich solcher, die auf Verzeichnisse verweisen, sind leere) werden nur das Verweisobjekt selbst gelöscht, nicht der Verweisziel.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

Umbenennen oder Verschieben von Dateien/Verzeichnissen.

::: info Hinweis
Im Hintergrund: os.replace: Dateien mit gleichem Namen werden direkt überschrieben; bei der Verschiebung eines Verzeichnisses muss der Zielpfad nicht existieren oder ein leeres Verzeichnis sein.
(POSIX kann leere Verzeichnisse überschreiben; auf Windows führt die Existenz des Zielverzeichnisses zum Fehler); nicht-leere Verzeichnisse, Dateien↔Verzeichnisse, Übertragung über Festplatten/Volumes
Jede Verschiebung scheitert und gibt ok=false zurück (automatische Änderung in Kopieren+Löschen erfolgt nicht).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| src | string | Quellpfad. |
| dst | string | Zielpfad. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

Recursives Löschen von Verzeichnissen und deren Inhalt.

::: info Hinweis
Wenn der Pfad nicht existiert, gilt dies als Löschvorgang erfolgreich; Erfolg zurückgeben.
Symbolische Verweise (einschließlich solcher, die auf Verzeichnisse verweisen, sind leere) werden nur das Verweisobjekt selbst gelöscht, nicht eingebunden.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zu einem Verzeichnis. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

Berechnung des sha256-Hashes einer Datei (streaming-Lesen, keine gesamte Datei in RAM lesen).

::: info Hinweis
Verwendet zur Prüfung heruntergeladener Upgrade-Pakete: Zuerst wird der Hash berechnet und mit dem Wert im Verzeichnis verglichen; nur wenn übereinstimmend, wird das Paket entpackt.
Standardmäßig wird jeweils 1 MB gelesen; auch bei Paketen von 25 MB treten keine Memory-Spike-Ereignisse auf.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zum Datei- oder Ordner-File. |
| chunk_size | number | (Optional) Anzahl der Bytes pro Lesen, Standardwert: 1 MB, Bereich: 4 KB bis 16 MB. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| sha256 | string | Hexadezimaler kleiner Hash; bei Fehler leerer String |
| size | number | Anzahl der Datei-Bytes |
| msg | string | Ergebnisbeschreibung |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

Erhalten der Metadaten des Pfads.

::: info Hinweis
Normale Pfadfolge folgt Symbolverlinkungen (entspricht \`stat\`); hängende Symbolverlinkungen gelten nicht als „nicht existierend“——
Gibt ok=True zurück, info enthält die Informationen des Links selbst (is_symlink=True, is_file/is_dir=False).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| info | object \| null | Metadaten, enthalten: size / mtime / ctime / is_file / is_dir / is_symlink / mode |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

Schreibt Base64 in eine Binärdatei (atomares Schreiben).

::: info Hinweis
Standard: mkdir=False, Fehler bei Nichtvorhandensein des übergeordneten Verzeichnisses.
Kompatibel mit dem data-URL-Prefix (data:image/png;base64,xxx).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zum Datei- oder Ordner-File. |
| b64 | string | base64-Zeichenkette. |
| mkdir | boolean | (Optional) Automatische Erstellung bei Nichtvorhandensein des übergeordneten Verzeichnisses. Standard: false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| size | number \| null | Anzahl geschriebener Bytes (bei Erfolg) |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

Schreiben in Textdatei (atomisches Schreiben: temporäre Datei + Ersetzen).

::: info Hinweis
Standard: mkdir=False, Fehler bei Nichtvorhandensein des übergeordneten Verzeichnisses.
Schreiben mit utf-8, BOM nicht schreiben. Atomisches Schreiben (temporäre Datei + fsync + Ersetzen), ursprüngliche Dateirechte bleiben auf POSIX erhalten.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | Pfad zum Datei- oder Ordner-File. |
| text | string | Textinhalt der Datei. |
| encoding | string | (Optional) Kodierung, Standard: 'utf-8'. |
| mkdir | boolean | (Optional) Automatische Erstellung bei Nichtvorhandensein des übergeordneten Verzeichnisses. Standard: false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |
| size | number \| null | Anzahl geschriebener Bytes (bei Erfolg) |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

