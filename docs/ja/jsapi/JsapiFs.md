---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

ファイルシステム操作。

テキスト、バイナリ、ディレクトリ操作などの読み書き能力を提供し、現在のユーザー権限で実行する。

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

パスからファイル名部分を取得する。

::: info 注意
例外が発生した場合、空文字列を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

| 戻り値 | 説明 |
|:---|:---|
| string | ファイル名。失敗時は空文字列となる。 |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

ファイルまたはディレクトリをコピーする。

::: info 注意
ファイルの場合、shutil.copy2（メタデータを保持）を使用；ディレクトリの場合、shutil.copytreeを使用。
デフォルトではoverwrite=False。ターゲットが既に存在する場合は失敗する。
ディレクトリの場合、overwrite=Trueのときはターゲットディレクトリ全体を置き換える（マージせず）：まず一括で一時ディレクトリにコピーし、
成功した後に入れ替え；失敗時は元のターゲットディレクトリはそのまま維持され、途中の内容は現れない。
ソースとターゲットが重複する場合（同じパス / ターゲットがソース内にある / ソースがターゲット内にある）は拒否される。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| src | string | ソースパス。 |
| dst | string | 目標パス。 |
| overwrite | boolean | （オプション）目標が既に存在する場合の上書きかどうか。デフォルトは false。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

パスの親ディレクトリ部分を取得する。

::: info 注意
例外が発生した場合、空文字列を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

| 戻り値 | 説明 |
|:---|:---|
| string | 親ディレクトリ。失敗時は空文字列となる。 |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

パスが存在するかどうかを判断する。

::: info 注意
内部で OSError を捨て、権限不足やパスが不正などの場合も False を返す；path が None などの非パス値も同様に False を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | パスが存在するかどうか。 |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

アーカイブファイル（zip または tar.gz）を解凍する。

- \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\` をサポート；メンバーパス内の反斜線はすべて \`/\` として処理される、
\`strip\_top=True\` の場合、最初の階層ディレクトリを削除する（zip と tar の両方が有効）
- 完全にチェックした後に解凍する（絶対パス / \`..\` クロス / メンバータイプ：通常ファイルとディレクトリのみを許可；
tar はすべてのシンボルリンクとハードリンクも拒否する；zip は解凍後に外部属性に従って権限ビットを復元する）
- zip bomb 防止：項目数が 100000 を超える場合、または宣言された解凍総サイズが 2 GiB を超える場合は直接拒否し、いかなるファイルも作成しない
- まずターゲットディレクトリの隣にある一時ディレクトリに解凍し、すべて成功した後に提出する：ターゲットが存在しない場合は全体を改名する；
ターゲットが既に存在する場合はファイル単位でマージする（同名ファイルを上書きし、他の既存ファイルは保持する）。
チェックまたは解凍に失敗しても半分の内容は残らず、既存のターゲットディレクトリも変更されない

::: info 注意
拡張子に基づいて自動選択を実装し、\*\*Windows の zip と Unix の tar.gz の両方がサポートされる\*\*：
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| archive | string | アーカイブパス。 |
| dest | string | ターゲットディレクトリ（存在しない場合は自動的に作成される）。 |
| strip_top | boolean | (オプション) 最初の階層ディレクトリを削除するかどうか。デフォルトは false。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| files | number | 解読されたファイル数 |
| dest | string | 目標ディレクトリ |
| msg | string | 結果説明 |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

パスがディレクトリかどうかを判断する。

::: info 注意
OSError、権限不足、パス不正などの場合も False を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | パスがディレクトリかどうか。 |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

パスがファイルかどうかを判断する。

::: info 注意
OSError、権限不足、パス不正などの場合も False を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | パスがファイルかどうか。 |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

パスを結合する。

::: info 注意
システムの区切り文字で結合し、余分な区切り文字は自動処理する。
引数がない場合や例外が発生した場合は空文字列を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| parts | string | パスフラグメント、可変パラメータ。 |

| 戻り値 | 説明 |
|:---|:---|
| string | 結合結果、失敗時は空文字列。 |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

ディレクトリ内容を一覧表示（再帰なし）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ディレクトリパス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| entries | array \| null | エントリリスト、各項目には： |
| name | string | 名前 |
| path | string | 完全パス |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | バイト数（ディレクトリは 0） |
| mtime | number | タイムスタンプの変更 |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

再帰的にディレクトリを作成（必要なすべての親ディレクトリを含む）。

::: info 注意
既にディレクトリがある場合はエラーを出さない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ディレクトリパス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| created | boolean | 今回新規作成か（既に存在する場合は false） |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

バイナリファイルを読み取り、base64形式で返す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ファイルパス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| base64 | string \| null | base64内容（成功時） |
| size | number \| null | バイト数（成功時） |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

テキストファイルを読み取ります。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ファイルパス。 |
| encoding | string | （オプション）エンコーディング、デフォルト 'utf-8-sig'。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| text | string \| null | ファイル内容（成功時） |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

ファイルまたは空ディレクトリを削除する。

::: info 注意
パスが存在しない場合は削除済みと見なし、成功を返す。
ディレクトリが空でない場合は失敗するため、rmtreeを使用してください。
シンボルリンク（ディレクトリへのもの、懸垂型を含む）はリンク自体のみを削除し、リンク先には影響を与えない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

ファイル/ディレクトリの名前変更または移動。

::: info 注意
下層は os.replace：同名のファイルは直接上書きされる；ディレクトリ移動時、ターゲットは存在しないか空ディレクトリでなければならない
（POSIXでは空ディレクトリを上書き可能だが、Windowsではターゲットディレクトリが既に存在すると失敗する）；空でないディレクトリ、ファイル↔ディレクトリ、ディスク/ボリューム間の移動
はすべて失敗し、ok=falseを返す（自動的に複製＋削除に変わることはない）。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| src | string | ソースパス。 |
| dst | string | 目標パス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

再帰的にディレクトリとその内容を削除する。

::: info 注意
パスが存在しない場合は削除済みと見なし、成功を返す。
シンボルリンク（ディレクトリを指すもの、懸空的なものを含む）はリンク自体のみを削除し、中に入れない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ディレクトリパス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

ファイルの sha256 を計算する（ストリーム読み取り、ファイル全体をメモリに読み込まない）。

::: info 注意
ダウンロードしたアップグレードパッケージの検証に使用：先にハッシュを計算し、リスト内の値と比較する。一致した場合のみ解凍する。
デフォルトでは毎回 1 MB を読み取り、25 MB のパッケージでもメモリピークは発生しない。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ファイルパス。 |
| chunk_size | number | （オプション）毎回読み取るバイト数。デフォルトは 1 MB、範囲は 4 KB ～ 16 MB。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| sha256 | string | 16進小文字の摘要；失敗時は空文字列 |
| size | number | ファイルのバイト数 |
| msg | string | 結果説明 |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

パスに関するメタ情報を取得する。

::: info 注意
通常のパスはシンボルリンクに従う（Python \`stat\` と一致）。懸空的なシンボルリンクは「存在しない」とはみなさない——
ok=Trueを返し、infoはそのリンク自体の情報（is_symlink=True、is_file/is_dir=False）である。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | パス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| info | object \| null | 元情報、size / mtime / ctime / is_file / is_dir / is_symlink / modeを含む |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

base64をバイナリファイルに書き込む（原子書き込み）。

::: info 注意
デフォルトではmkdir=False、親ディレクトリが存在しない場合はエラーとなる。
data URLプレフィックス（data:image/png;base64,xxx）に対応。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ファイルパス。 |
| b64 | string | base64文字列。 |
| mkdir | boolean | （オプション）親ディレクトリが存在しない場合に自動的に作成するか。デフォルトはfalse。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| size | number \| null | 書き込みバイト数（成功時） |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

テキストファイルに書き込み（原子書き込み：一時ファイル + 置換）。

::: info 注意
デフォルトではmkdir=False、親ディレクトリが存在しない場合はエラーとなる。
統一用は utf-8、BOMは書き込まない。原子書き込み（一時ファイル + fsync + 置換）、POSIX上では元のファイル権限を保持。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | ファイルパス。 |
| text | string | テキスト内容。 |
| encoding | string | （オプション）エンコーディング、デフォルトは 'utf-8'。 |
| mkdir | boolean | （オプション）親ディレクトリが存在しない場合に自動的に作成するか。デフォルトはfalse。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| msg | string | 結果説明 |
| size | number \| null | 書き込みバイト数（成功時） |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

