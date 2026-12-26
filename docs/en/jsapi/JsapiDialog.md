---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

Provides support for native system dialogs

Supports the following types:
- Open file
- Save file
- Select folder
- Confirmation box

Definition of file extensions in parameters:

Type 1 (\*.ext11;\*.ext12;\*.ext13...) \| Type 2 (\*.ext21;\*.ext22;\*.ext23...) ...

For example:
Text files (*.txt;*.md) \| Source code of programs (*.c;*.py;*.java;*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

Confirmation dialog

| Parameters | Type | Description |
|:---|:---|:---|
| message | string | (Optional) Content of the dialog, default is ''. |
| title | string | (Optional) Dialog title, default is ''. |

| Return value | Description |
|:---|:---|
| boolean | Select Confirm to return true; otherwise return false. |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(directory, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

Folder (directory) selection dialog

| Parameters | Type | Description |
|:---|:---|:---|
| directory | string | (Optional) Path to the directory to open, default is null. |
| allow_multiple | boolean | (Optional) Whether multiple selections are allowed, default is false. |

| Return value | Description |
|:---|:---|
| array \| null | List of all selected files; cancel or other exit returns null. |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## openFile(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

Open file dialog box

| Parameters | Type | Description |
|:---|:---|:---|
| directory | string | (Optional) Path to the directory to open, default is null. |
| file_types_in_str | string | (Optional) File extensions, default is " (\*.\*)". See this module's extension definition notes. |
| allow_multiple | boolean | (Optional) Whether multiple selections are allowed, default is false. |

| Return value | Description |
|:---|:---|
| array \| null | List of all selected files; cancel or other exit returns null. |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## saveFile(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

Save As dialog box

| Parameters | Type | Description |
|:---|:---|:---|
| directory | string | (Optional) Path to the directory to open, default is null. |
| file_types_in_str | string | (Optional) File extensions, default is " (\*.\*)". See this module's extension definition notes. |

| Return value | Description |
|:---|:---|
| array \| null | List of all selected files; cancel or other exit returns null. |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

