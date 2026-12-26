---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

Unterstützt Dialoge des native Systems

Unterstützt folgende Varianten:
- Datei öffnen
- Datei speichern
- Ordner auswählen
- Bestätigungsfeld

Definition der Dateierweiterung in den Parametern:

Typ 1 (\*.ext11;\*.ext12;\*.ext13...) \| Typ 2 (\*.ext21;\*.ext22;\*.ext23...) ...

Beispiel:
Textdateien (\*.txt;\*.md) \| Quellcode von Programmen (\*.c;\*.py;\*.java;\*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

Bestätigungsdialog

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| message | string | (Optional) Inhalt des Dialogs, Standardwert: ''. |
| title | string | (Optional) Titel des Dialogs, Standardwert: ''. |

| Rückgabewert | Beschreibung |
|:---|:---|
| boolean | Wähle Bestätigen Zurück true, alle anderen false. |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(directory, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

Dialog zum Auswählen eines Ordners (Verzeichnisses)

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| directory | string | (Optional) Pfad zum geöffneten Verzeichnis, Standardwert: null. |
| allow_multiple | boolean | (Optional) Ob Mehrfachauswahl erlaubt ist, Standardwert: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| array \| null | Liste aller ausgewählten Dateien; Abbrechen oder Beenden mit „Anderes“ liefert null. |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## openFile(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

Datei-Dialog öffnen

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| directory | string | (Optional) Pfad zum geöffneten Verzeichnis, Standardwert: null. |
| file_types_in_str | string | (Optional) Dateierweiterung, Standardwert: " (\*.\*)". Siehe Beschreibung der Dateierweiterungsdefinitionen in diesem Modul. |
| allow_multiple | boolean | (Optional) Ob Mehrfachauswahl erlaubt ist, Standardwert: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| array \| null | Liste aller ausgewählten Dateien; Abbrechen oder Beenden mit „Anderes“ liefert null. |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## saveFile(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

Speichern unter Dialog

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| directory | string | (Optional) Pfad zum geöffneten Verzeichnis, Standardwert: null. |
| file_types_in_str | string | (Optional) Dateierweiterung, Standardwert: " (\*.\*)". Siehe Beschreibung der Dateierweiterungsdefinitionen in diesem Modul. |

| Rückgabewert | Beschreibung |
|:---|:---|
| array \| null | Liste aller ausgewählten Dateien; Abbrechen oder Beenden mit „Anderes“ liefert null. |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

