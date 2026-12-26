---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

Interaktion mit dem System Shell.

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

Mit der Standardmethode des Systems den Pfad oder URL öffnen.

Je nach Zieltyp dem Standardverarbeitungsverfahren des Betriebssystems übergeben:
- Verzeichnis: Im Dateimanager öffnen
- Datei: Mit dem registrierten Standardprogramm öffnen
- URL: Mit dem Standardbrowser öffnen

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| target | string | Lokaler Pfad oder URL. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Beim erfolgreichen Starten der Öffnungsaktion wird true zurückgegeben, sonst false |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

