---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

File system operations.

Provides capabilities for reading and writing text, binary, directories, etc., to run with the current user's permissions.

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

Obtain the filename portion of a path.

::: info Note
Return an empty string on an exception occurrence.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Return value | Description |
|:---|:---|
| string | File name; returns empty string on failure. |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

Copy files or directories.

::: info Note
Files use shutil.copy2 (preserving metadata); directories use shutil.copytree.
Default overwrite=False; failure occurs if the target already exists.
When directory overwrite=True, the entire target directory is replaced (without merging): first fully copied to a temporary directory,
then overwritten in; on failure, the original target directory remains unchanged—no half-content appears.
Overlap of source and target (same path / target within source / source within target) is rejected.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| src | string | Source path. |
| dst | string | Destination path. |
| overwrite | boolean | (Optional) Whether to overwrite when the target already exists. Default: false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

Get the parent directory part of the path.

::: info Note
Return an empty string on an exception occurrence.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Return value | Description |
|:---|:---|
| string | Parent directory; returns empty string on failure. |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Determine whether the path exists.

::: info Note
Internally swallow OSError; returns False for cases such as insufficient permissions or invalid paths; non-path values like path being None also return False.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Return value | Description |
|:---|:---|
| boolean | Whether the path exists. |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

Extract the archive file (zip or tar.gz).

- Supports \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\`; backslashes in member paths are uniformly treated as \`/\`,
For \`strip\_top=True\`, discard the first level of directories (applies to both zip and tar)
- Validate completely first, then extract (absolute path / \`..\` traversal / member type: only accepts regular files and directories;
tar additionally rejects all symbolic links and hard links; after extraction, zip restores permissions based on external attributes)
- Zip bomb prevention: directly reject if the number of entries exceeds 100000 or the total size declared for extraction exceeds 2 GiB; no files are created.
- First, navigate to the temporary directory next to the target directory; submit only after all operations succeed: if the target does not exist, rename the entire directory;
When the target already exists, merge by file (overwrite files with the same name, preserving any other existing files).
If verification or decompression fails, no partial content will be left behind, and the existing target directory will not be modified

::: info Note
Automatically select implementation based on extension: **zip for Windows and tar.gz for Unix are both supported**:
:::

| Parameters | Type | Description |
|:---|:---|:---|
| archive | string | Path to the archive file. |
| dest | string | Target directory (automatically created if it does not exist). |
| strip_top | boolean | (Optional) Whether to discard the first level of directories. Default: false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| files | number | Number of files extracted |
| dest | string | Target directory |
| msg | string | Result description |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

Determine whether a path is a directory.

::: info Note
Internally swallow OSError; cases such as insufficient permissions or invalid paths also return False.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Return value | Description |
|:---|:---|
| boolean | Whether the path is a directory. |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

Determine whether a path is a file.

::: info Note
Internally swallow OSError; cases such as insufficient permissions or invalid paths also return False.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Return value | Description |
|:---|:---|
| boolean | Whether the path is a file. |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

Join paths.

::: info Note
Join using system delimiters, automatically handling excess delimiters.
Return an empty string when no arguments are provided or an exception occurs.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| parts | string | Path segments, variable parameters. |

| Return value | Description |
|:---|:---|
| string | Result of joining, empty string on failure. |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

List directory contents (non-recursive).

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Directory path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| entries | array \| null | Entry list, each entry containing: |
| name | string | Name |
| path | string | Full path |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | Number of bytes (directory is 0) |
| mtime | number | Modification timestamp |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

Recursively create directories (including all required parent directories).

::: info Note
No error if the directory already exists.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Directory path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| created | boolean | Whether this is a new creation (already exists → false) |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

Read binary files and return base64.

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | File path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| base64 | string \| null | Base64 content (on success) |
| size | number \| null | Number of bytes (on success) |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

Read text files.

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | File path. |
| encoding | string | (Optional) Encoding, default 'utf-8-sig'. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| text | string \| null | File content (on success) |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

Delete a file or empty directory.

::: info Note
When the path does not exist, it is treated as deleted and success is returned.
Failure occurs if the directory is non-empty; use rmtree instead.
Symbolic links (including those pointing to directories, dangling ones) only delete the link itself, without touching the target of the link.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

Rename or move files/directories.

::: info Note
Underlying os.replace: files with the same name are overwritten directly; when moving a directory, the target must not exist or be an empty directory.
(POSIX can overwrite empty directories; on Windows, failure occurs if the target directory already exists); non-empty directories, files↔directories, across disks/volumes
Move operations all fail and return ok=false (they do not automatically switch to copy+delete).
:::

| Parameters | Type | Description |
|:---|:---|:---|
| src | string | Source path. |
| dst | string | Destination path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

Recursively delete a directory and its contents.

::: info Note
When the path does not exist, it is treated as deleted and success is returned.
Symbolic links (including those pointing to directories, dangling ones) only delete the link itself, without proceeding into it.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Directory path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

Calculate the sha256 of a file (streaming read, without loading the entire file into memory).

::: info Note
Used to verify the downloaded upgrade package: first compute the hash, then compare it with the value in the manifest; only when they match does decompression occur.
Default is 1 MB per read; even a 25 MB package will not experience memory spikes.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | File path. |
| chunk_size | number | (Optional) Number of bytes read each time; default is 1 MB, range is 4 KB ~ 16 MB. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| sha256 | string | Hex lowercase digest; empty string on failure |
| size | number | Number of file bytes |
| msg | string | Result description |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

Obtain metadata for the path.

::: info Note
Normal path follows symbolic links (consistent with the base \`stat\`); floating symbolic links are not considered "non-existent" —
Return ok=True, info being the information about the link itself (is_symlink=True, is_file/is_dir=False).
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | Path. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| info | object \| null | Metadata, including size / mtime / ctime / is_file / is_dir / is_symlink / mode |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

Write base64 to binary file (atomic write).

::: info Note
Default mkdir=False; error if parent directory does not exist.
Compatible with data URL prefixes (data:image/png;base64,xxx).
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | File path. |
| b64 | string | Base64 string. |
| mkdir | boolean | (Optional) Automatically create parent directory if it does not exist. Default false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| size | number \| null | Number of bytes written (on success) |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

Write text file (atomic write: temporary file + replacement).

::: info Note
Default mkdir=False; error if parent directory does not exist.
Write using utf-8 consistently; no BOM. Atomic write (temporary file + fsync + replacement); original file permissions preserved on POSIX.
:::

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | File path. |
| text | string | Text content. |
| encoding | string | (Optional) Encoding, default 'utf-8'. |
| mkdir | boolean | (Optional) Automatically create parent directory if it does not exist. Default false. |

Return value: `object`

| Field | Type | Description |
|:---|:---|:---|
| ok | boolean | Whether successful |
| msg | string | Result description |
| size | number \| null | Number of bytes written (on success) |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

