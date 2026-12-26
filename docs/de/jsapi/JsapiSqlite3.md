---
layout: doc
---

# ayiyoyoyo.api.sqlite3 <Badge type="tip" text="Since 26.11.11.1" />

SQLite-Datenbankoperationen.

Bietet Verbindungen zu SQLite-Datenbanken, Abfragen, Ausführung, Transaktionssteuerung usw.

Verbindung mit einer ganzzahligen ID gekennzeichnet; die Frontend speichert diese ID, um sie bei späteren Aufrufen verwenden zu können.
Alle Methoden returnieren strukturierte Ergebnisse; bei Fehlern wird dies über das Feld „ok“ unterschieden, ohne eine Ausnahme zu werfen.

Der BLOB (\`bytes\`) aus den Suchergebnissen wird als base64-String zurückgegeben (mit \`fs.writeBase64\` kann er wieder in ein Dateiobjekt umgewandelt werden),
Lässt die gesamte Aufrufung nicht zu einem Fehler führen.

Konnergesuche auf derselben Verbindung werden im Basismodul automatisch serialisiert ausgeführt (ein Schlüssel pro Verbindung), wobei verschiedene Verbindungen sich gegenseitig nicht beeinträchtigen.

::: info Hinweis
Gemäß dem SQL-Standardtransaktionsmodell: Verbindung im autocommit-Modus (\`isolation\_level=None\`),
\`execute\` / \`executeMany\` Standard (\\`auto\_commit=False\`) startet zuerst den Transaktionsvorgang (\\`BEGIN\`) und führt anschließend aus,
Erfordert die explizite Aufrufung von \`commit\`, um auf dem Datenträger zu landen; \`rollback\` rückgängig macht; DDL (Tabellen erstellen usw.) erfolgt ebenfalls innerhalb des Transaktionskontexts.
Wenn Sie eine sofortige Abgabe nach Ausführung einer einzelnen SQL-Anweisung wünschen, können Sie \`auto\_commit=True\` übergeben (dabei wird kein Transaktionskonto automatisch eröffnet; die Anweisung selbst wird automatisch abgeschlossen).
Achtung: Anweisungen wie \`VACUUM\`, \`PRAGMA journal\_mode=WAL\` usw., die innerhalb einer Transaktion nicht ausgeführt werden dürfen, müssen \`auto\_commit=True\` übergeben werden.
:::

## begin(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#begin}

Aktives Starten der Transaktion.

::: info Hinweis
\`execute\` / \`executeMany\`（\`auto\_commit=False\`） öffnen automatisch Transaktionen; in der Regel ist eine manuelle Aufrufung nicht erforderlich.
Diese Methode dient zur klaren Definition der Transaktionsgrenzen; ein erneuter Aufruf während einer bereits laufenden Transaktion führt zu einem Fehler und gibt ok=false zurück.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ausführungsergebnis. |

```javascript
await __A.sqlite3.begin(connId);
```

## close(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#close}

Schließen der angegebenen Verbindung.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.sqlite3.close(connId);
```

## closeAll() <Badge type="tip" text="Since 26.11.11.1" /> {#closeAll}

Schließen aller Verbindungen.

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Sind alle erfolgreich? |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.sqlite3.closeAll();
```

## commit(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#commit}

Commit der Transaktion.

::: info Hinweis
Commitiert werden „alle noch nicht abgeschlossenen Aktionen“, nicht einzelne SQL-Befehle.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ausführungsergebnis. |

```javascript
await __A.sqlite3.commit(connId);
```

## connect(database, timeout, uri) <Badge type="tip" text="Since 26.11.11.1" /> {#connect}

Öffnet eine SQLite-Datenbankverbindung.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| database | string | Pfad zur Datenbankdatei oder ':memory:'. |
| timeout | number | (Optional) Sperrwartetimer (in Sekunden). Standard 5,0. |
| uri | boolean | (Optional) Ob database anhand des URIs analysiert wird. Standard false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| connId | number \| null | Verbindungs-ID, die bei späteren Aufrufen verwendet wird |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.sqlite3.connect('C:/data/my.db');
if (res.ok) console.log(res.connId);
```

## execute(conn_id, sql, params, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Führt SQL (INSERT / UPDATE / DELETE / DDL) aus, das keine Abfrage ist.

::: info Hinweis
Standardmäßig (\`auto\_commit=False\`): Zuerst \`BEGIN\` startet die Transaktion und dann wird ausgeführt; Commit muss aufgerufen werden, damit die Änderungen gespeichert werden;
Wenn sich der aktuelle Aufruf bereits in einer Transaktion befindet, wird direkt ausgeführt. Bei Übermittlung von \`auto\_commit=True\` wird keine Transaktion gestartet; nach Ausführung wird sofort Commit durchgeführt
(Sätze wie (\`VACUUM\`, \`PRAGMA journal\_mode=WAL\` usw.), die nicht innerhalb einer Transaktion stehen dürfen, müssen damit verwendet werden.)
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |
| sql | string | SQL-Anweisung. |
| params | array | (Optional) Parameterliste für parametrisierte Abfragen. |
| auto_commit | boolean | (Optional) Automatische Commit-Aktion. Standard: false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| rowcount | number \| null | Anzahl betroffener Zeilen |
| lastrowid | number \| null | letztes eingefügtes automatisch erhöhtes ID |
| msg | string | Ergebnisbeschreibung |

```javascript
// 默认：执行后未提交，需要手动 commit
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom']);
await __A.sqlite3.commit(connId);

// 显式要求立即提交
await __A.sqlite3.execute(connId, 'INSERT INTO users (name) VALUES (?)', ['Tom'], true);
```

## executeMany(conn_id, sql, params_list, auto_commit) <Badge type="tip" text="Since 26.11.11.1" /> {#executeMany}

Batch- Ausführung derselben SQL-Anweisung.

::: info Hinweis
Standardmäßig (\`auto\_commit=False\`): Zuerst \`BEGIN\` öffnet den Transaktionsblock, bevor ausgeführt wird (wenn bereits in einer Transaktion, wird direkt ausgeführt),
Commit muss aufgerufen werden, damit Daten gespeichert werden; bei Übergabe von \`auto\_commit=True\` wird keine Transaktion geöffnet, Ausführung führt sofort zu Commit.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |
| sql | string | SQL-Anweisung. |
| params_list | array | Liste der Parameterliste. |
| auto_commit | boolean | (Optional) Automatische Commit-Aktion. Standard: false. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| rowcount | number \| null | Anzahl betroffener Zeilen |
| msg | string | Ergebnisbeschreibung |

```javascript
await __A.sqlite3.executeMany(connId,
    'INSERT INTO users (name) VALUES (?)',
    [['Tom'], ['Jerry']]);
await __A.sqlite3.commit(connId);
```

## getTableList(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getTableList}

Erhalten aller Tabellennamen in der Datenbank.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| tables | array \| null | Liste der Tabellennamen |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.sqlite3.getTableList(connId);
console.log(res.tables);
```

## isConnected(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#isConnected}

Prüfen, ob die angegebene Verbindung existiert.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Existenz der Verbindung. |

```javascript
const ok = await __A.sqlite3.isConnected(connId);
```

## queryDicts(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryDicts}

Ausführen einer SELECT-Anfrage und zurückgeben aller Ergebniszeilen (in Objektform).

Jede Zeile ist ein Dictionary mit Schlüsseln als Spaltennamen.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |
| sql | string | SELECT-Anweisung. |
| params | array | (Optional) Parameterliste für parametrisierte Abfragen. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| rows | array \| null | Ergebniszeilen, jede Zeile ist ein Dictionary |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.sqlite3.queryDicts(connId, 'SELECT * FROM users');
// res.rows = [{id: 1, name: 'Tom'}, {id: 2, name: 'Jerry'}]
```

## queryOne(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryOne}

Führe eine SELECT-Abfrage aus und gib die erste Zeile zurück.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |
| sql | string | SELECT-Anweisung. |
| params | array | (Optional) Parameterliste für parametrisierte Abfragen. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| row | object \| null | Erste Datensätze; bei keinem Ergebnis ist es null. |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.sqlite3.queryOne(connId, 'SELECT * FROM users WHERE id = ?', [1]);
if (res.ok && res.row) console.log(res.row.name);
```

## queryRows(conn_id, sql, params) <Badge type="tip" text="Since 26.11.11.1" /> {#queryRows}

Führe eine SELECT-Abfrage aus und gib alle Ergebniszeilen (in Listeform) zurück.

Jede Zeile ist eine Liste von Werten, die mit columns verwendet werden.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |
| sql | string | SELECT-Anweisung. |
| params | array | (Optional) Parameterliste für parametrisierte Abfragen. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Erfolgreich? |
| columns | array \| null | Liste der Spaltennamen |
| rows | array \| null | Ergebniszeilen; jede Zeile ist eine Liste von Werten |
| msg | string | Ergebnisbeschreibung |

```javascript
const res = await __A.sqlite3.queryRows(connId, 'SELECT id, name FROM users');
// res.columns = ['id', 'name']
// res.rows    = [[1, 'Tom'], [2, 'Jerry']]
```

## rollback(conn_id) <Badge type="tip" text="Since 26.11.11.1" /> {#rollback}

Rolle die Transaktion zurück.

::: info Hinweis
Es werden „alle noch nicht abgeschlossenen Operationen“ zurückgeholt.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| conn_id | number | Verbindungs-ID. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ausführungsergebnis. |

```javascript
await __A.sqlite3.rollback(connId);
```

