---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

Verwalten von Mini-Apps, einschließlich Ausführen, Installation, Deinstallation, Paketieren usw.

::: warning Warnung
Dieser Modul ist ausschließlich für ayiyoyoyo vorgesehen; verwenden Sie ihn nicht, wenn nicht erforderlich.
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

Prüfen, ob eine bestimmte Mini-App ein neues Update hat (nur Prüfung, keine Herunterladung, keine Installation).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Prüft, ob der Prozess abgeschlossen wurde (false bei Netzwerk- oder Formatfehlern). |
| appchip_id | string \| null | Identifikator für die 小应用. |
| current | string \| null | Lokale Version. |
| latest | string \| null | Version auf dem Update-Source. |
| has_update | boolean | Kann eine Upgrade erfolgen? |
| source | string \| null | Aktualisieren Sie die Quelldomain, damit sie im Interface angezeigt wird. |
| msg | string | Beschreibungstext. |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

Erstellen einer neuen Mini-App (von einem leeren Skelett aus).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| config | object | Konfiguration der Mini-App, muss id und name enthalten. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Erstellungsergebnis, enthält ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

Erstellen einer neuen Mini-App (Verpackung einer lokalen Website).

Kopieren Sie die angegebene lokale Website-Verzeichnisstruktur vollständig unter webroot/ der neuen Mini-App, mit festem Eingang auf index.html.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| config | object | Konfiguration der Mini-App, Felder siehe unten @example. |
| src_dir | string | Vollständige Pfadangabe für die lokale Website-Verzeichnisstruktur. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Erstellungsergebnis, enthält ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

Erstellen einer neuen Mini-App (Verpackung einer Remote-Website).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| config | object | Konfiguration der Mini-App, Felder siehe unten @example. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Erstellungsergebnis, enthält ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

Prüfen, ob die angegebene Mini-App installiert ist.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | Mini-App-ID |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Existenz der Mini-App. |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

Abrufen des Programmverzeichnisses der angegebenen Mini-App.

::: info Hinweis
Pfad wird nur gemäß den Vorgaben zusammengesetzt; es wird nicht geprüft, ob die angegebene Mini-App tatsächlich existiert.
In-Konfiguration-Mini-Apps haben kein Dateisystem-Verzeichnis; zurückgegeben wird None.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| string \| null | Absolute Pfadangabe für das Mini-App-Verzeichnis; In-Konfiguration-Mini-Apps geben null zurück. |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

Abrufen des Datendateinamens der angegebenen Mini-App.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Die absolute Pfadangabe für den Datendateinamen der Mini-App. |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

Abrufen des Datendateinamens der Browsersteuerelemente der angegebenen Mini-App.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| string | Die absolute Pfadangabe für den Datendateinamen der Browsersteuerelemente der Mini-App. |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

Erkunden des Titels, der Beschreibung und der Icon-Kandidaten einer Remote-Website (nur Lesen, keine Dateiänderung).

Nur statisches HTML/Icon werden extrahiert, die Page-JS wird nicht ausgeführt; Anfragen und Redirectionen durchlaufen eine Prüfung der öffentlichen IP-Adresse,
Zeitüberschreitung und Größe der Antwort werden begrenzt. Ein Erkundungsfehler löst keine Ausnahme aus; im Rückgabewert ist ok false; der Aufrufer
kann weiterhin suggested_name und suggested_id verwenden, um die Erstellung fortzusetzen.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| url | string | Die Website-Adresse, die erkundet werden soll, muss mit http:// oder https:// beginnen. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
|  |  | site_name, icons, suggested_name, suggested_id, warnings, msg; |
|  |  | icons Jede Einheit enthält url, source, sizes, preview_png (data URL eines 64px-PNGs). |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

Installiere die Mini-App von der angegebenen URL (überdeckende Installation). Der Link kann ein direkter ZIP-Link oder eine Update-Liste update.json sein.

::: info Hinweis
- Automatische Erkennung des Linkinhalts: Wenn der heruntergeladene Inhalt eine legale Update-Liste mit version / url / sha256 enthält,
wird nach dem Verarbeitungsprozess der Liste vorgegangen – das ZIP, auf das der url in der Liste verweist, wird heruntergeladen, die sha256 geprüft (sowie size, falls die Liste diese bereitstellt),
und geprüft, ob die version in appchip.json im Paket mit der in der Liste übereinstimmt; andernfalls erfolgt die Installation über den direkten ZIP-Link.
- Die Adresse für die Update-Liste ist \`update\_url\` von appchip.json: Der gleiche Link kann sowohl für die erste Installation als auch
für „Überprüfung der Updates“ verwendet werden.
- Dies ist eine explizite Installationsaktion: Bei bereits installierter App ist ein Überdecken und erneutes Installieren oder Zurücksetzen auf die alte Version möglich (checkUpdate führt nur Upgrades durch, keine Downgrades).
- Nur der Programmdirectory wird ersetzt; die Datendirectory der Mini-App sowie der webview-Datendirectory bleiben erhalten; bei einem Fehler in jedem Schritt wird der bestehende Programmdirectory nicht verändert.
- Bei einem Fehler beim direkten Verbinden mit der GitHub-Adresse wird automatisch versucht, an einem beschleunigten Knoten erneut zu versuchen.
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| url | string | Die Downloadadresse des ZIP-Dateifiles oder die Adresse von update.json (Update-Liste). |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| version | string \| null | Die tatsächlich installierte Version (version in appchip.json im Paket). |
| previous | string \| null | Version, die bereits vorinstalliert ist; beim ersten Installieren ist sie null. |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

Installation der Mini-App aus dem zip-File (Übernahmeinstallation).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| zip_file | string | Pfad zum zip-File. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Installationsergebnis, enthält ok / id / msg. |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

Herunterladen und Installation der neuen Version der angegebenen Mini-App (Übernahme des Programmdatensatzes, Beibehaltung des Datendatensatzes).

::: info Hinweis
Der gesamte Prozess erfolgt in einem temporären Verzeichnis; bei Fehlern in einem Schritt wird der bestehende Programmdatensatz nicht verändert:
update.json extrahieren → zip herunterladen → sha256-Prüfung / Größe prüfen → id und Version im Paket prüfen
→ Übernahmeinstallation (alte Verzeichnisse werden verschoben, bei Fehler wird zurückgerollt).
:::

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |
| expect_version | string | (Optional) Die vom Benutzer bestätigte Zielversion. Bei Eingabe wird sie mit dem Update-Source verglichen. |

Rückgabewert: `object`

| Felder | Typ | Beschreibung |
|:---|:---|:---|
| ok | boolean | Ist die Installation erfolgreich? |
| appchip_id | string \| null | Identifikator für die 小应用. |
| previous | string \| null | Version vor dem Upgrade. |
| version | string \| null | Tatsächlich installierte Version. |
| msg | string | Beschreibungstext. |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

Prüfen, ob im selben Verzeichnis eine DEBUG-Version (Kit)-Ausführungsdatei vorhanden ist.

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Ob die Kit-Version verfügbar ist. |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

Erhalten der Liste aller installierten Mini-Apps (ohne Mini-Apps, die mit '\_' beginnen).

| Rückgabewert | Beschreibung |
|:---|:---|
| array | Liste von Objekten sortiert nach ID der Mini-App in aufsteigender Reihenfolge. |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

Pakieren der installierten Mini-Apps als verteilbaren zip.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | Identifikator für die 小应用. |
| out_dir | string | Vollständiger Pfad zum Ausgabeverzeichnis. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Paketergebnis, enthält ok / id / msg / path / size / überschrieben. |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

Leeren Sie den Inhalt des Datendateikatalogs der angegebenen Mini-App, behalten Sie den Dateikatalog selbst bei.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ergebnis, enthält ok / id / msg. |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

Leeren Sie den Inhalt des Browser-Datendateikatalogs der angegebenen Mini-App, behalten Sie den Dateikatalog selbst bei.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ergebnis, enthält ok / id / msg. |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

Führen Sie die angegebene Mini-App als eigenständigen Prozess aus (ohne auf ihr Ende zu warten).

Wählen Sie basierend auf in_debug_mode zwischen der Produktionsversion und der DEBUG-Version (Kit)-Ausführungsdatei:
- in_debug_mode=True → Starten Sie die xxxKit-Version im selben Verzeichnis;
- in_debug_mode=False → Starten Sie die aktuelle Ausführungsdatei (Produktionsversion);
- in_debug_mode=None → Nutzen Sie ayiyoyoyo.is_debug (Standardverhalten).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |
| params | string | (Optional) Zusätzliche Befehlszeilenparameter, die nach Shell-Regeln interpretiert werden. Standardwert: "" |
| in_debug_mode | boolean | (Optional) Ob in DEBUG-Modus ausgeführt wird. |

| Rückgabewert | Beschreibung |
|:---|:---|
| number | PID des neu gestarteten Mini-Apps. |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

Startet das angegebene Mini-App und wartet darauf, dass es vollständig ausgeführt wurde; gibt den Ausführungsergebnis zurück.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | (Optional) Identifikator der Mini-App. Standardmäßig null (d.h. die aktuelle Mini-App). |
| params | string | (Optional) Zusätzliche Befehlszeilenparameter, die nach Shell-Regeln interpretiert werden. Standardwert: "" |
| in_debug_mode | boolean | (Optional) Ob in DEBUG-Modus ausgeführt wird. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ausführungsergebnis, enthält retcode / stdout / stderr. |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

Setzt Tags des Mini-Apps und schreibt sie zurück in appchip.json.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | Mini-App-ID |
| tags | array | Liste der Tags; automatische Leerzeichenentfernung, Duplikate entfernen; maximal 16, jeweils nicht mehr als 12 Zeichen |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Ergebnis der Setzung, enthält ok / id / tags / msg |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

Deinstalliert das angegebene Mini-App.

- Wenn purge True ist, werden das Paket der Mini-App, die Datendateien und die Webview-Datendatei gelöscht;
- Wenn purge False ist, wird nur das Paket gelöscht, die Daten bleiben erhalten.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| appchip_id | string | Identifikator für die 小应用. |
| purge | boolean | (Optional) Entfernen Sie alle relevanten Daten vollständig. Standardwert: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Löschergebnis, enthält ok / id / msg. |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

