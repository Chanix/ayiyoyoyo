---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

Allgemeine HTTP-Anfrage, die eine strukturierte Antwort zurückgibt.

Designmerkmale:
- request blockiert synchron, bis die Antwort erhalten ist; {ok, status, headers, text, json, error} zurückgegeben.
- ok=True bedeutet, dass die Anfrage abgeschlossen und die Antwort erhalten wurde (bedeutet nicht, dass status 2xx ist).
- ok=False bedeutet Fälle wie Verbindungsfehler, Zeitüberschreitung, DNS/SSL-Fehler usw., bei denen keine Antwort erhalten wird.
- Anforderungen werden auf der Basisseite gestellt, um die CORS/Origin-Beschränkungen des Frontends im inline HTML-Modus zu umgehen.
- Keine neuen Abhängigkeiten, basierend auf urllib.
- Fortschritt und Abbruch werden nicht unterstützt; für große Dateiübertragungen verwenden Sie JsapiDownload.

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

Ausführen einer HTTP-Anfrage, die blockiert, bis die Antwort erhalten ist.

::: info Hinweis
- method unterstützt GET/POST/PUT/DELETE/PATCH/HEAD usw., Groß-/Kleinschreibung ist unerheblich.
- Wenn body eine Zeichenkette ist, wird sie mit UTF-8-Kodierung gesendet; bei fehlender Angabe von Content-Type wird standardmäßig text/plain verwendet.
- Redirection wird folgen, aber nur http/https sind erlaubt, https darf nicht auf http heruntergestuft werden; das Redirection-Ziel führt ebenfalls die folgende Adressprüfung durch.
- Zugriff auf öffentliche Netzwerkadressen ist nur erlaubt: URL-Analyse auf Loopback/Intranet/Link-Local usw. (nicht öffentliche Netzwerkadressen) wird abgelehnt (SSRF-Schutz).
- TUN-Proxys wie Clash/mihomo lösen in der fake-ip-Modus den Domainnamen auf 198.18.0.0/15 (Standard: 198.18.0.1/16) auf.
Dieser Abschnitt wird nur freigegeben, wenn nach Domainnamen analysiert wird, um Fehlinterzeption von Anfragen nach dem Aktivieren des Proxys zu vermeiden; direkter Einsatz von IP-Adressen wird weiterhin abgelehnt.
- Maximale Größe des Antwortinhalts: 8 MiB; Überschreitung führt zum Rückgabewert ok=false und Beendigung der Lesung.
- timeout ist die maximale Gesamtzeit für die gesamte Anfrage (Verbindung + Wartezeit + Lesen).
- Schlüsselnamen in den Antwort-Headern werden einheitlich in Kleinbuchstaben umgewandelt.
- Wenn der Content-Type der Antwort application/json enthält, wird versucht, die Analyse auf das json-Feld zu lenken.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| method | string | HTTP-Methode, z. B. 'GET', 'POST'. |
| url | string | Anfrage-Adresse, nur http/https unterstützt. |
| headers | object | (optional) Anfrage-Header. Schlüssel-Wert-Paare werden zu Zeichenketten umgewandelt. |
| body | string | (Optional) Request-Text. Wenn null, wird kein Body gesendet. |
| timeout | number | (Optional) Gesamter Timeout der gesamten Anfrage (in Sekunden), Standardwert 30. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Ob die Anfrage abgeschlossen wurde und eine Antwort erhalten wurde |
| status | number \| null | HTTP-Statuscode, bei Fehler null |
| headers | object | Antwort-Header, Schlüsselnamen in Kleinbuchstaben |
| text | string \| null | Request-Text, bei Fehler null |
| json | any \| null | Ergebnis, wenn der Request-Text JSON ist und erfolgreich analysiert wurde |
| error | string | Fehlermeldung, bei Erfolg leerer String |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

