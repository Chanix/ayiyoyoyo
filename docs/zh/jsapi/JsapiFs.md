---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

文件系统操作。

提供读写文本、二进制、目录操作等能力，以当前用户权限运行。

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

获取路径的文件名部分。

::: info 注意
发生异常时返回空字符串。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

| 返回值 | 说明 |
|:---|:---|
| string | 文件名，失败时为空字符串。 |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

复制文件或目录。

::: info 注意
文件用 shutil.copy2（保留元数据）；目录用 shutil.copytree。
默认 overwrite=False，目标已存在则失败。
目录 overwrite=True 时整体替换目标目录（不合并）：先完整拷到临时目录，
成功后再换入；失败时原目标目录保持原样，不会出现半截内容。
源和目标重叠（相同路径 / 目标在源内 / 源在目标内）会被拒绝。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| src | string | 源路径。 |
| dst | string | 目标路径。 |
| overwrite | boolean | (可选) 目标已存在时是否覆盖。默认 false。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

获取路径的父目录部分。

::: info 注意
发生异常时返回空字符串。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

| 返回值 | 说明 |
|:---|:---|
| string | 父目录，失败时为空字符串。 |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

判断路径是否存在。

::: info 注意
内部吞掉 OSError，权限不足、路径非法等情况也返回 False；path 为 None 等非路径值同样返回 False。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

| 返回值 | 说明 |
|:---|:---|
| boolean | 路径是否存在。 |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

解压归档文件（zip 或 tar.gz）。

- 支持 \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\`；成员路径里的反斜杠统一按 \`/\` 处理，
  \`strip\_top=True\` 时丢掉第一层目录（zip 与 tar 都生效）
- 先完整校验再解压（绝对路径 / \`..\` 穿越 / 成员类型：只接受普通文件与目录；
  tar 另拒绝所有符号链接与硬链接；zip 解压后按外部属性还原权限位）
- 防 zip bomb：条目数超过 100000 或声明的解压总大小超过 2 GiB 时直接拒绝，不创建任何文件
- 先解到目标目录旁的临时目录，全部成功后才提交：目标不存在时整体改名；
  目标已存在时按文件合并（覆盖同名文件，保留其它已有文件）。
  校验或解压失败不会留下半截内容，也不会改动已有目标目录

::: info 注意
按扩展名自动选择实现，\*\*Windows 的 zip 与 Unix 的 tar.gz 都支持\*\*：
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| archive | string | 归档文件路径。 |
| dest | string | 目标目录（不存在会自动创建）。 |
| strip_top | boolean | (可选) 是否丢弃第一层目录。默认 false。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| files | number | 解出的文件数 |
| dest | string | 目标目录 |
| msg | string | 结果描述 |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

判断路径是否为目录。

::: info 注意
内部吞掉 OSError，权限不足、路径非法等情况也返回 False。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

| 返回值 | 说明 |
|:---|:---|
| boolean | 路径是否为目录。 |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

判断路径是否为文件。

::: info 注意
内部吞掉 OSError，权限不足、路径非法等情况也返回 False。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

| 返回值 | 说明 |
|:---|:---|
| boolean | 路径是否为文件。 |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

拼接路径。

::: info 注意
用系统分隔符拼接，自动处理多余的分隔符。
无参数或发生异常时返回空字符串。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| parts | string | 路径片段，可变参数。 |

| 返回值 | 说明 |
|:---|:---|
| string | 拼接结果，失败时为空字符串。 |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

列出目录内容（不递归）。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 目录路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| entries | array \| null | 条目列表，每项含： |
| name | string | 名称 |
| path | string | 完整路径 |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | 字节数（目录为 0） |
| mtime | number | 修改时间戳 |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

递归创建目录（含所有需要的父目录）。

::: info 注意
目录已存在时不报错。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 目录路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| created | boolean | 是否本次新建（已存在为 false） |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

读取二进制文件并返回 base64。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 文件路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| base64 | string \| null | base64 内容（成功时） |
| size | number \| null | 字节数（成功时） |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

读取文本文件。

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 文件路径。 |
| encoding | string | (可选) 编码，默认 'utf-8-sig'。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| text | string \| null | 文件内容（成功时） |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

删除文件或空目录。

::: info 注意
路径不存在时视为已删除，返回成功。
目录非空时会失败，请用 rmtree。
符号链接（含指向目录的、悬空的）只删除链接本身，不碰链接目标。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

重命名或移动文件/目录。

::: info 注意
底层是 os.replace：同名文件直接覆盖；目录移动时目标必须不存在或为空目录
（POSIX 可覆盖空目录，Windows 上目标目录已存在会失败）；非空目录、文件↔目录、跨磁盘/卷
的移动都会失败并返回 ok=false（不会自动改为复制+删除）。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| src | string | 源路径。 |
| dst | string | 目标路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

递归删除目录及其内容。

::: info 注意
路径不存在时视为已删除，返回成功。
符号链接（含指向目录的、悬空的）只删除链接本身，不跟进去。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 目录路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

计算文件的 sha256（流式读取，不把整个文件读进内存）。

::: info 注意
用于校验下载下来的升级包：先算哈希再和清单里的值比对，一致才解压。
默认每次读 1 MB，25 MB 的包也不会出现内存尖峰。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 文件路径。 |
| chunk_size | number | (可选) 每次读取的字节数，默认 1 MB，范围 4 KB \~ 16 MB。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| sha256 | string | 十六进制小写摘要；失败时为空串 |
| size | number | 文件字节数 |
| msg | string | 结果描述 |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

获取路径的元信息。

::: info 注意
普通路径跟随符号链接（与 Python \`stat\` 一致）；悬空符号链接不算「不存在」——
返回 ok=True，info 为该链接自身的信息（is\_symlink=True、is\_file/is\_dir=False）。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 路径。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| info | object \| null | 元信息，含 size / mtime / ctime / is\_file / is\_dir / is\_symlink / mode |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

将 base64 写入二进制文件（原子写）。

::: info 注意
默认 mkdir=False，父目录不存在则报错。
兼容 data URL 前缀（data:image/png;base64,xxx）。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 文件路径。 |
| b64 | string | base64 字符串。 |
| mkdir | boolean | (可选) 父目录不存在时是否自动创建。默认 false。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| size | number \| null | 写入字节数（成功时） |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

写入文本文件（原子写：临时文件 + 替换）。

::: info 注意
默认 mkdir=False，父目录不存在则报错。
写入统一用 utf-8，不写 BOM。原子写（临时文件 + fsync + 替换），POSIX 上保留原文件权限。
:::

| 参数 | 类型 | 说明 |
|:---|:---|:---|
| path | string | 文件路径。 |
| text | string | 文本内容。 |
| encoding | string | (可选) 编码，默认 'utf-8'。 |
| mkdir | boolean | (可选) 父目录不存在时是否自动创建。默认 false。 |

返回值：`object`

| 字段 | 类型 | 说明 |
|:---|:---|:---|
| ok | boolean | 是否成功 |
| msg | string | 结果描述 |
| size | number \| null | 写入字节数（成功时） |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```
