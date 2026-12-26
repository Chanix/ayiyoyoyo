---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

Download a file, providing sync results, pollable progress, and cancellation capability.

Design considerations:
- download blocks until the download is complete, returning {ok, path, size, error}; frontend can directly await it.
- download runs on the bridge worker thread, without touching any GUI; thread-safe.
- progress() returns a read-only locked dictionary, which can be called concurrently during download blocking.
- cancel() sets the cancel flag; the download thread is interrupted after checking in the next read loop.
- Only one download is allowed at a time: concurrent calls to download immediately return error='Another download is in progress.'.
- Supports specifying Referer.
- File name source priority: explicit file_name > Content-Disposition > URL path.
- When overwrite=True (default), files with the same name are overwritten; when overwrite=False, suffixes (1) and (2) are automatically added.

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

Request cancels the current download.

It only sets the cancel flag; the actual interruption occurs during the download thread's next read loop check.
read() itself blocks on the socket, waiting at most for one chunk read time or timeout.

| Return value | Description |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

Synchronously downloads the file; returns only after blocking until completion.

::: info Note
File name source priority: explicit file_name > Content-Disposition > URL path.
The save_dir is determined by save_dir; if it's empty, the current working directory is used.
During download, a temporary file is written first; after the final file name is confirmed, it is renamed atomically.
When overwrite=True (default), files with the same name are overwritten; when overwrite=False, suffixes (1) and (2) are automatically added.
Only one download is allowed at a time; if an existing download is in progress, it immediately returns error='Another download is in progress.'.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| url | string | Download address, only supports http/https. |
| file_name | string | (Optional) File name or absolute path. Determined by the server or URL if empty. |
| save_dir | string | (Optional) Save directory. Uses the current working directory if empty. |
| referer | string | (Optional) Referer header; not sent if empty. |
| overwrite | boolean | (Optional) Whether to overwrite if the target file already exists. Default is true. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| path | string \| null | Actual absolute save path; null on failure |
| size | number \| null | File byte count, null on failure |
| error | string | Error message, empty string on success; 'Cancelled by user.' on cancellation. |

```javascript
const res = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    'https://example.com/page.html');
// 不覆盖同名文件
const res2 = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    '', '', false);
```

## progress() <Badge type="tip" text="Since 26.12.12.1" /> {#progress}

Get the current download progress.

Can be called concurrently during the download blocking period. The return value is a snapshot.

| Return value | Description |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

