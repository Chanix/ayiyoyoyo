---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

Bietet Lesen und Schreiben von Umgebungsvariablen.

::: info Hinweis
Geltungsbereich ist der aktuelle Prozess sowie die von ihm gestarteten Unterprozesse (z. B. Programme, die mit \_\_A.process starten);
Änderungen werden nicht im Betriebssystem persistiert (Windows Registrierung / Linux Shell-Einstellungen), sie gelten abgeschlossen, sobald der Prozess beendet wird.
Auf Windows unterscheidet sich die Groß-/Kleinschreibung bei Variablennamen nicht; nach dem Schreiben werden sie standardmäßig in Großbuchstaben gespeichert; auf Linux wird die Groß-/Kleinschreibung beachtet.
Nicht-string-Werte werden immer mit str() konvertiert und anschließend geschrieben (Hinweis: true in JS wird zu 'True' statt 'true').
:::
::: danger Gefahr
items()/values() exportieren alle Umgebungsvariablen (können sensible Informationen wie Schlüssel enthalten);
set() kann Variablen wie PATH ändern und den Verhalten von Unterprozessen beeinflussen. Nutzer übernehmen das Risiko selbst.
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

Lesen der Umgebungsvariablen.

::: info Hinweis
Wenn default nicht None ist, wird es nach str() umgewandelt und zurückgegeben (z. B. Übergabe von 42 liefert '42').
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| name | string | Variablennamen. |
| default | any | (Optional) Standardwert, wenn die Variable nicht existiert. Standard ist null. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string \| null | Wert der Variablen (str), oder str(default); bei default = null wird null zurückgegeben. |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

Prüfen, ob die Umgebungsvariable existiert.

::: info Hinweis
Auf Windows erfolgt die Abgleichung ohne Groß-/Kleinschreibung; ein leerer Zeichenfolgenwert gilt ebenfalls als vorhanden.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| name | string | Variablennamen. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Wenn vorhanden, returnt true, sonst false. |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

Erhalten Sie eine Snapshot aller Umgebungsvariablen (Schlüssel-Wert-Paare).

::: danger Gefahr
Exportieren Sie alle Umgebungsvariablen, möglicherweise enthalten sie sensible Informationen wie Schlüssel. Risiko selbst übernehmen.
:::

| Rückgabewert | Beschreibung |
|:---|:---|
| dict[str, str] | Dictionarieschlüssel-Wert-Paare für Umgebungsvariablen. Auf Windows sind die Schlüssel Großbuchstaben. |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

Erhalten Sie eine Snapshot der Schlüssel aller Umgebungsvariablen.

| Rückgabewert | Beschreibung |
|:---|:---|
| array | Liste der Umgebungsvariablennamen. Auf Windows sind sie Großbuchstaben. |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

Löschen Sie eine Umgebungsvariable und geben Sie ihren ursprünglichen Wert zurück.

::: info Hinweis
Wenn default nicht None ist, wird er nach der Konvertierung durch str() zurückgegeben.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| name | string | Variablennamen. |
| default | any | (Optional) Der Standardwert, der zurückgegeben wird, wenn die Variable nicht existiert. Standardwert ist null. |

| Rückgabewert | Beschreibung |
|:---|:---|
| string \| null | Der ursprüngliche Wert der gelöschten Variablen (str), oder str(default); bei default = null wird null zurückgegeben. |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

Setzen Sie Umgebungsvariablen. Wenn value None ist, entspricht dies dem Löschen der Variablen.

::: info Hinweis
Nicht None-Werte werden durch str() zu einem String umgewandelt und anschließend geschrieben (true → 'True').
Wirkt nur auf den aktuellen Prozess und seine Unterprozesse; bleibt nicht persistent im System.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| name | string | Variablennamen. Dürfen nicht leer sein, dürfen kein '=' oder Leerzeichen enthalten. |
| value | any | (Optional) Variablenwert. Standardwert ist null (deaktiviere diese Variable). |

| Rückgabewert | Beschreibung |
|:---|:---|
| null | Keine Rückgabewert. |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## unset(name) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

Entfernt Umgebungsvariablen. Bei fehlender Variable erfolgt ein stummes Erfolgsende.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| name | string | Variablennamen. |

| Rückgabewert | Beschreibung |
|:---|:---|
| null | Keine Rückgabewert. |

```javascript
await __A.env.unset('MY_VAR');
```

## update(mapping) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

Setzt Umgebungsvariablen in großen Mengen.

::: info Hinweis
Semantisch mit set übereinstimmend: Werte werden durch str() umgewandelt; Schlüsselwerte None werden gelöscht.
Die gesamte Gruppe wird innerhalb des Modulzugs sequenziell ausgeführt; ungültige Variablennamen führen zu einem Fehler (Schlüssel, die bereits zuvor geschrieben wurden, werden nicht zurückgesetzt).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| mapping | dict[str, any] | Mapping von Variablennamen zu Werten. |

| Rückgabewert | Beschreibung |
|:---|:---|
| null | Keine Rückgabewert. |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

Erstellen eines Snapshots aller Variablenwerte.

::: danger Gefahr
Exportieren aller Variablenwerte, möglicherweise mit sensiblen Informationen wie Schlüsseln. Risiko selbst übernehmen.
:::

| Rückgabewert | Beschreibung |
|:---|:---|
| array | Liste der Variablenwerte. |

```javascript
const vals = await __A.env.values();
```

