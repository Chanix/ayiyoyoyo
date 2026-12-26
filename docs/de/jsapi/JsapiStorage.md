---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

KV-Speicher auf Mini-App-Ebene.

Zweck dieses Moduls: schnelle Ersatzlösung für localStorage, um einfaches KV-Speichern zu ermöglichen.

::: info Hinweis
- Die Schnittstelle dieses Moduls entspricht genau localStorage, jedoch erfolgt die Anfrage asynchron;
- Es werden keine Storage-Ereignisse bereitgestellt; mehrere Fenster können gleichzeitig schreiben – letztlich wird der Letzte geschrieben;
- Daten werden im Verzeichnis appdata/data/<appchip\_id>/\_storage.json gespeichert;
- Um die Datenkonsistenz zu gewährleisten, erfolgen jede Les- und Schreiboperation als Dateioperation; große Mengen häufiger Operationen können Leistungsprobleme verursachen;
- Bei Beschädigung von \`\_storage.json\` (nicht JSON / kein Objekt) wird nicht weiter geschrieben, indem ein leerer Speicherstand angenommen wird: Zuerst wird die ursprüngliche Datei als
\`\_storage.json.corrupt.bak\` gesichert und die aktuelle Anfrage mit einem Fehler zurückgegeben; spätere Anfragen setzen den leeren Speicherstand fort (alte Daten befinden sich im Sicherungsdatei).
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

Alle Schlüssel-Wert-Paare löschen.

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

Wert des angegebenen Schlüssels lesen.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| key | string | Schlüssel. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string \| null | Wert; bei fehlendem Schlüssel wird null zurückgegeben. |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

Gibt den Schlüssel mit dem angegebenen Index zurück, in der Reihenfolge der Einfügung.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| index | number | Index, beginnend bei 0. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string \| null | Schlüssel; Überschreitung führt zu null. |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

Ruft die Anzahl der Schlüssel ab.

::: info Hinweis
length ist ein Attribut von localStorage; da jsapi asynchron aufgerufen wird, wurde dies als Methode implementiert.
:::

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Anzahl der Schlüssel. |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

Löscht den angegebenen Schlüssel.

::: info Hinweis
Fehlt der Schlüssel, gilt dies als erfolgreich.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| key | string | Schlüssel. |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

Setzt einen Schlüssel-Wert-Paar.

::: info Hinweis
value wird zu einem String gespeichert: Der String bleibt unverändert, \`null\` wird als \`'null'\` gespeichert, boolesche Werte als \`'true'\` / \`'false'\`,
Andere Typen werden nach \`str()\` umgewandelt. Die Speicherstruktur bitte zuerst mit JSON.stringify konvertieren.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| key | string | Schlüssel. |
| value |  | Wert, beliebiger Typ, siehe obige Beschreibung. |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

