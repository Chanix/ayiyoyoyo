---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

Bietet Steuerungsfunktionen für das Hauptfenster, einschließlich Anzeigen, Verbergen, Verschieben, Skalieren, Titel, Anzeige an der Spitze usw.

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

Erhaltet die Fensthöhe.

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Höhe (Pixel). |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

Erhaltet, ob das Fenster an der Spitze angezeigt wird.

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ob an der Spitze angezeigt. |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

Erhaltet den aktuellen Zustand des Fensters.

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Fenzzustand: -1 Unbekannt, 0 Minimiert, 1 Normal, 2 Maximiert |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

Erhaltet den Gesamtzustand des Fensters.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| x | number | X-Koordinate im oberen linken Eck des Fensters |
| y | number | Y-Koordinate im oberen linken Eck des Fensters |
| width | number | Breite des Fensters |
| height | number | Höhe des Fensters |
| title | string | Titel des Fensters |
| ontop | boolean | Oben anzeigen |
| state | number | Fenzzustand: -1 Unbekannt, 0 Minimiert, 1 Normal, 2 Maximiert |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

Erhalten des Fenstertitels

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Titel der aktuellen Fenster. |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

Erhalten der Fenstergröße.

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Breite (Pixel). |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

Erhalten der X-Koordinate im oberen linken Eck des Fensters.

| Rückgabewert | Beschreibung |
|:---|:---|
| number | X-Koordinate. |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

Erhalten der Y-Koordinate im oberen linken Eck des Fensters.

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Y-Koordinate. |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

Verbergen des Hauptfensters.

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

CSS injizieren.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| css | string | CSS-Quellcode. |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

HTML-Quellcode laden.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| htmlcode | string | HTML-Quellcode. |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

Angenommene URL laden.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| url | string | Ziel-URL. |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

Fenster maximieren.

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

Fenster minimieren.

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

Bewegen Sie das Fenster zu den angegebenen Koordinaten.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| x | number | X-Koordinate. |
| y | number | Y-Koordinate. |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

Aktuelle Seite aktualisieren.

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

Fenstergröße anpassen.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| width | number | Neue Breite. |
| height | number | Neue Höhe. |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

Von maximiert/minimiert zurück in den normalen Zustand.

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

Legen Sie fest, ob das Fenster oben angezeigt wird.

::: info Hinweis
Synchronisieren und Ergebnis zurückgeben (Plattformschicht ist thread-sicher behandelt: Bei WinForms erfolgt Invoke auf UI-Thread bei Threadschnittstellen, bei GTK geht es über idle\_add),
Keine Fire-and-Forget im Hintergrundthread mehr; Abrufsequenz und Rückgabewerte sind zuverlässig.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| on_top | boolean | Ob obenstehende Ansicht aktiviert werden soll, standardmäßig true. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ursache des Fehlschlags, bei Erfolg leer. |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

Setzen des Fenstertitels.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| title | string | Neuer Titel. |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

Anzeigen des Hauptfensters.

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

Wechseln in Vollbildmodus.

```javascript
await __A.mainwin.toggleFullscreen();
```

