---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

ファイルをダウンロードし、同期結果、非同期で読み取れる進捗状況、およびキャンセル機能を提供する。

設計ポイント：
- ダウンロードはブロッキング状態から開始し、ダウンロード完了時に{ok, path, size, error}を返す。フロントエンドでは直接awaitする。
- ダウンロードはbridgeワークスレッドで実行され、いかなるGUIにも干渉せず、スレッドセーフです。
- progress() はロックされた辞書を一つだけ読み取り可能で、download がブロッキングしている間に並行して呼び出されることができる。
- cancel()はキャンセルフラグを設定し、ダウンロードスレッドは次の読み取りループのチェック後に中断する。
- 同時に1つのダウンロードのみ許可：並行呼び出し download は即座に error='Another download is in progress.' を返します。
- 指定Refererをサポート。
- ファイル名の出典優先順位：明示的な file_name > Content-Disposition > URL パス。
- overwrite=True（デフォルト）の場合は同名ファイルを上書きする；overwrite=Falseの場合は自動的に(1)、(2)という接尾辞を付ける。

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

現在のダウンロードをキャンセルするよう要求します。

ミニアプリの設定キャンセルフラグのみを設定し、実際の中断はダウンロードスレッドの次回読み取りループチェック時に発生する。
read()自体はsocket上でブロッキングし、最大で1つのブロック読み取り時間またはタイムアウトを待ちます。

| 戻り値 | 説明 |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

ファイルを同期ダウンロードし、終了までブロックしてから返却する。

::: info 注意
ファイル名の出典優先順位：明示的な file_name > Content-Disposition > URL パス。
保存ディレクトリは save_dir によって決定され、空の場合は現在の作業ディレクトリを使用する。
ダウンロード中は一時ファイルを先に作成し、最終ファイル名が確定した後に原子的に名前変更を行う。
overwrite=True（デフォルト）の場合は同名ファイルを上書きする；overwrite=Falseの場合は自動的に(1)、(2)という接尾辞を付ける。
同一時間には1つのダウンロードのみ許可され、既にダウンロードが進行中の場合は即座に error='Another download is in progress.' を返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| url | string | ダウンロード先、http/https のみサポートされる。 |
| file_name | string | (オプション) ファイル名または絶対パス。空の場合はサーバーまたはURLによって決定される。 |
| save_dir | string | (オプション) 保存ディレクトリ。空の場合は現在の作業ディレクトリを使用する。 |
| referer | string | (オプション) Refererヘッダー、空の場合は送信しない。 |
| overwrite | boolean | (オプション) 対象ファイルが既に存在する場合に上書きするかどうか。デフォルトはtrue。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 成功したかどうか |
| path | string \| null | 実際に保存される絶対パス、失敗時はnull |
| size | number \| null | ファイルのバイト数、失敗時はnull |
| error | string | エラーメッセージ、成功時は空文字列；キャンセル時は'Cancelled by user.' |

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

現在のダウンロード進捗を取得する。

downloadがブロックしている間に並行して呼び出すことができる。返り値はスナップショットである。

| 戻り値 | 説明 |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

