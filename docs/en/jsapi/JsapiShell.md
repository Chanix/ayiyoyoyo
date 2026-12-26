---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

System Shell interaction.

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

Open a path or URL using the system's default method.

Depending on the target type, hand it over to the operating system's default handling:
- Directory: Open in file manager
- File: Open with the registered default program
- URL: Open with the default browser

| Parameters | Type | Description |
|:---|:---|:---|
| target | string | Local path or URL. |

| Return value | Description |
|:---|:---|
| boolean | Returning true upon successful opening action, otherwise false. |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

