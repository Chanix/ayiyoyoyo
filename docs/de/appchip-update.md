---
layout: doc
---

# Veröffentlichung und Upgrade {#appchip-update}

Nach Abschluss der Entwicklung und Verpackung einer Mini-App muss diese an den Nutzer weitergegeben werden, um später neue Versionen zu veröffentlichen. Dieser Artikel erläutert das Vertriebs- und Upgrade-Protokoll für Mini-Apps von ayiyoyoyo: Konfiguration der Updatequelle, Erstellung des Update-Listen-Inhalts, Hosting der Dateien sowie die Installation und Upgrade-Methoden auf Seiten des Nutzers.

> Eine Sätze: **Ein `update.json`-Link ist sowohl Quelle für das Upgrade als auch Installationslink.**

## Gesamter Prozess

1. Im `appchip.json` Angabe der Versionnummer `version` und der Update-Adresse `update_url`;
2. Verpackung ergibt zip;
3. Erstellung des Update-Listen-Inhalts `update.json` (Version, zip-Adresse, sha256, Größe);
4. Upload von zip und `update.json` an einen beliebigen Ort mit Unterstützung für http/https-Zugriff;
5. Übermittlung von `update_url` an den Nutzer – der Nutzer kann sie erstmals „über den Link installieren“; nach erfolgreicher Installation klicken Sie mit der rechten Maustaste auf „Update prüfen“, um auf die folgenden Versionen zu upgraden.

## 1. Angabe von Version und Updatequelle in appchip.json

Beschreibung der Felder siehe [Übersicht Mini-App - appchip.json](/de/what-is-appchip#appchip-json). Die beiden Felder, die mit Veröffentlichung und Upgrade zusammenhängen:

```json
{
  "id": "myapp",
  "version": "1.0.1",
  "update_url": "https://example.com/appchip/myapp/update.json"
}
```

| Felder | Beschreibung |
|---|---|
| `version` | Versionnummer, darf nur aus **Zahlen und Punkten** bestehen (z. B. `1.0.1`, `26.12.12.2`), Standard: `0.0.0.1`; für Vorabveröffentlichungen verwenden Sie die Nummer aus dem vierten Abschnitt (z. B. `1.0.0.1`), schreiben Sie keine Endungen oder Präfixe wie `-beta`, `v1.0` |
| `update_url` | Adresse für die Updateliste von `update.json`, nur unterstützt `http` / `https`; empfohlen ist eine langfristig unveränderliche (festgelegte) Adresse |

- Wenn nicht `update_url` angegeben wird = Diese Mini-App bietet keine Updates an, im Rechtsklickmenü des Managers erscheint „Update prüfen“ nicht;
- Aufrüsten ist nur aufsteigen, nicht absteigen: Die Versionnummer in der Liste muss höher als die lokale Version sein, um als Update gelten zu können;
- Bei jeder Veröffentlichung muss `version` in `appchip.json` mit `version` übereinstimmen, das in `update.json` angegeben ist (das Protokoll überprüft dies);
- Nach Änderungen an `update_url` muss neu gepackt und veröffentlicht werden; Nutzer nutzen erst die neue Adresse nach Installation der neuen Version.

## 2. Packen

Packen Sie wie in [Verpackung und Verteilung](/de/packaging) beschrieben („Mini-App packen“ für DevKit oder `__A.appchip.pack`). Empfohlen ist, die Dateinamen im zip-Format mit der Versionnummer zu versehen (z. B. `myapp-1.0.1.zip`), und **diese zip-Datei ist die finale hochgeladene Datei**.

::: warning
`sha256` in `update.json` wird berechnet auf Grundlage der final hochgeladenen zip-Datei. Im zip werden Dateistamtime stehen, beim erneuten Packen desselben Verzeichnisses ergeben sich unterschiedliche Bytes und Hashes – sie stimmen nicht überein. Packen Sie nicht nach Berechnung des Hashes oder nach dem Hochladen erneut.
:::

## 3. Erstellen der Updateliste update.json

```json
{
  "version": "1.0.1",
  "url": "myapp-1.0.1.zip",
  "sha256": "d1c4bb39cb369ba4103f2c6e2306700316d41495a9f0068556a02979e05638f6",
  "size": 324
}
```

| Felder | Pflichtfeld | Beschreibung |
|---|---|---|
| `version` | Ja | Neue Versionnummer muss mit `^\d+(\.\d+)*$` (Zahlen und Punkte) übereinstimmen, andernfalls ist die gesamte Liste ungültig |
| `url` | Ja | Downloadadresse von zip, `http` / `https`; **Unterstützt relative Adressen** (relative Adressierung innerhalb von `update.json` selbst), auch absolute Adressen auf anderen Hosts sind möglich (z. B. CDN) |
| `sha256` | Ja | SHA-256 des zip-Dateis, 64-Bit-Hexadezimalwert; fehlend oder falsche Formatierung führt zu direktem Update-Ablehnung |
| `size` | Nein | Anzahl Bytes des zip-Dateis; Prüfung bei Vorhandensein, Abbrücke bei Nichtübereinstimmung |

Andere Felder in der Liste, die nicht bekannt sind, werden vom Client ignoriert.

Entweder Methode 1 oder 2 zur Generierung:

- **Verwendung der von der Basis-Repository bereitgestellten Tools** (empfohlen): Ausführen im Root-Verzeichnis des ayiyoyoyo-core-Repositories

  ```
  python tools/make_update_json.py myapp-1.0.1.zip --version 1.0.1
  ```

Der Skript liest das aktuelle zip, berechnet `sha256` / `size` und schreibt `url` in `update.json` als Dateinamen von zip (relative Adresse, geeignet für zip und `update.json` im selben Verzeichnis). Bei zip auf anderen Adressen wird `--url https://...` hinzugefügt. Er prüft außerdem selbst, ob die Inhalte der Liste innerhalb des Pakets verarbeitbar sind, ob `version` innerhalb des Pakets gleich `--version` ist und ob `id` vorhanden ist.
- **Selbst generieren**: Füllen Sie wie in der Tabelle oben aus; `sha256` berechnet mit `sha256sum myapp-1.0.1.zip` (Linux) oder `certutil -hashfile myapp-1.0.1.zip SHA256` (Windows).

## 4. Hosting

Jedes statische Hosting, das über http/https zugänglich ist: eigener Server, Object Storage, GitHub Release-Assets usw. Beachten Sie folgende Punkte:

- `update.json` muss **kurze Caching-Zeit** haben (`Cache-Control: no-cache` oder `max-age=60`), andernfalls speichern Server oder CDN die alte Liste im Cache, und Nutzer können die neue Version nicht immer erkennen;
- Der Dateiname von zip enthält die Versionnummer (z. B. `myapp-1.0.1.zip`); auf dieselbe URL sollte man nicht mit unterschiedlichen Inhalten wechseln – wenn sich der Inhalt ändert, muss der Dateiname geändert werden;
- Liste-Element zip `url` kann auf andere Hosts verweisen (z. B. das zip in einen CDN oder Cloud Storage legen), der Client wird es nach `update.json` analysieren;
- Empfohlen ist die Verwendung von HTTPS für die gesamte Website: `sha256` schützt nur vor Übertragungsfehlern und Versionenmischungen, kann nicht verhindern, dass ein Man-in-the-Middle sowohl die Liste als auch das zip gleichzeitig manipuliert.

## 5. Benutzerseite: Installation und Überprüfung von Updates

### Erste Installation (über den Link installieren)

1. Öffne „Mini-App-Manager“ → „＋ Hinzufügen“ → „Mini-App installieren…“;
2. Paste `update_url` (die Adresse von `update.json`) oder die direkte Link zu zip in das Feld „Über den Link installieren“;
3. Klicke auf „Installieren“. Die Basis lädt die Liste und installiert das heruntergeladene zip nach `sha256` / `size`-Prüfung; nach Abschluss der Installation ist `update_url` bereits in der Liste der Mini-App enthalten, danach kannst du Updates überprüfen.

### Aufrüsten (Überprüfung von Updates)

1. Rechtsklick auf die Mini-App im „Mini-App-Manager“ → „Updates überprüfen“;
2. Wenn es eine neue Version gibt, wird ein Bestätigungsfeld mit Versionnummer und Quelldomäne angezeigt; bestätige, dann lade, prüfe und ersetze die Programmdateien;
3. Öffne die Mini-App erneut, damit sie wirksam wird (die geöffnete Fenster behält den alten Inhalt).

### Verhaltensregeln für Installation und Aufrüstung

- Bei beiden Methoden werden nur die Programmdateien ersetzt, die Benutzerdatenverzeichnis `appdata/data/<id>/` und das Browserdatenverzeichnis `appdata/wvdata/<id>/` bleiben unverändert;
- Falls bei irgendeinem Schritt – Download, Hashprüfung, Entpacken, Prüfung der Liste innerhalb des Pakets – ein Fehler auftritt, wird kein Byte des bestehenden Programmdatensatzes verändert;
- Prüfen Sie Updates – nur hoch, nicht runter; „Installieren über Link“ ist eine explizite Installation, die eine erneute Installation oder Rückspielen auf eine alte Version erlaubt;
- Bei Fehlern wird eine Fehlermeldung angezeigt, dies beeinträchtigt nicht die bereits installierten Mini-Apps;
- Tags, die der Nutzer im Manager bearbeitet hat, werden zurück in `appchip.json` geschrieben; beim Upgrade wird die Liste geändert, und es gilt das `tags` aus dem neuen Paket. Tags für langfristige Verteilung sollten in den Quellcode der Mini-App als `appchip.json` eingefügt werden.

## 6. Hardregeln des Protokolls

- Versionnummern dürfen nur Zahlen und Punkte sein; `1.1.0-beta`, `v1.1`, `1.1.0+2` sind stets ungültig;
- Prüfen Sie Updates – nur hoch, nicht runter: Eine Listeversion ≤ lokale Version gilt als „am neuesten Stand“;
- `sha256` ist obligatorisch (64-Bit-Hexadezimalwert), `size` muss bei Vorhandensein übereinstimmen;
- Im zip muss `appchip.json` enthalten sein (im Stammverzeichnis oder in einem Unterverzeichnis auf einer Ebene): sein `id` muss dem tatsächlich installierten ID der Mini-App entsprechen, sein `version` muss dem `version` entsprechen, das in `update.json` deklariert ist;
- Es werden nur ZIP-Pakete akzeptiert, keine Ordner;
- IDs, die mit `ayiyoyoyo` oder `_` beginnen, sind für den Verwendungszweck reserviert und dürfen nicht genutzt werden.

## 7. Häufig gestellte Fragen

**Nach Änderung von update.json – bleibt der Nutzer bei der Prüfung der Updates auf eine alte Version?**
Prüfen Sie zuerst den Cache des Hosts: `update.json` benötigt einen kurzen Cache; der Client fordert jedes Mal erneut die Liste an, aber wenn der Server oder CDN die alte Liste im Cache hält, kommt es zu einem „stillen Fehler“.

**Kann man zunächst das zip übertragen und dann update.json aktualisieren?**
Empfehlung: Laden Sie zuerst das zip-Archiv hoch und aktualisieren Sie anschließend `update.json`, um zu vermeiden, dass Nutzer eine Liste erhalten, während das zip-Archiv noch nicht bereit ist (404).

**Können Sie direkt einen Verzeichnis- oder Webseitenpfad angeben?**
Nein, das Protokoll akzeptiert nur zip-Dateien.

**Verwandte API**

- [`__A.appchip`](/de/jsapi/JsapiAppchip): `pack`, `checkUpdate`, `installUpdate`, `installFromUrl`

