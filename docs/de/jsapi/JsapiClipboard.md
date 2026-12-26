---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

Bietet Lesen/Schreiben des System-Snapshots, unterstützt Text und Bilder.
Bilder werden im PNG-Format mit base64-Kodierung übertragen.

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

Leeren Sie den Snapshot.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ursache des Fehlschlags, bei Erfolg leer. |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

Liest ein Bild aus der Zwischenablage und gibt ein PNG in base64-Kodierung zurück.

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Daten eines PNG-Bildes in base64-Kodierung; wenn im Zwischenablagefenster kein Bild vorhanden ist oder die Abfrage fehlschlägt, wird eine leere Zeichenkette zurückgegeben |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

Liest den Text aus der Zwischenablage.

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Text aus der Zwischenablage; wenn die Zwischenablage leer ist oder die Abfrage fehlschlägt, wird eine leere Zeichenkette zurückgegeben |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

Schreibt ein in base64-kodiertes Bild in die Zwischenablage.

::: info Hinweis
Kompatibel mit dem Präfix \`data:image/png;base64,...\` (wird automatisch entfernt); base64 wird im strengen Modus überprüft,
Ungültige Daten führen zu ok=false. Leere Zeichenketten führen zu ok=false (msg='Empty image data.').
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| base64_data | string | Daten eines in base64-kodierten Bildes (PNG/JPG sind möglich, intern werden sie auf RGBA-Pixel umgewandelt) |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ursache des Fehlschlags, bei Erfolg leer. |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

Schreibt Text in die Zwischenablage.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| text | string | Text zum Kopieren, standardmäßig leere Zeichenkette |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ursache des Fehlschlags, bei Erfolg leer. |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

