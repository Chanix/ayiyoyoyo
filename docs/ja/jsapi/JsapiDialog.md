---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

ネイティブシステムのダイアログに対するサポートを提供する

以下の種類をサポート：
- ファイルを開く
- ファイルを保存する
- フォルダを選択する
- 確認ボックス

パラメータ内のファイル拡張子の定義：

タイプ1 (\*.ext11;\*.ext12;\*.ext13...) \| タイプ2 (\*.ext21;\*.ext22;\*.ext23...) ...

例：
テキストファイル (\*.txt;\*.md) \| プログラムソース (\*.c;\*.py;\*.java;\*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

確認ダイアログ

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| message | string | (オプション) ダイアログ内容、デフォルトは ''。 |
| title | string | (オプション) ダイアログタイトル、デフォルトは ''。 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | 選択「確認」→ true、その他は false。 |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(directory, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

フォルダー（ディレクトリ）選択ダイアログ

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| directory | string | (オプション) 開かれたディレクトリパス、デフォルトは null。 |
| allow_multiple | boolean | (オプション) マルチ選択を許可するかどうか、デフォルトは false。 |

| 戻り値 | 説明 |
|:---|:---|
| array \| null | 選択したすべてのファイルリスト、キャンセルまたは他の退出で null に戻る。 |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## openFile(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

ファイルダイアログを開く

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| directory | string | (オプション) 開かれたディレクトリパス、デフォルトは null。 |
| file_types_in_str | string | (オプション) ファイル拡張子、デフォルトは " (\*.\*)"。本モジュールのファイル拡張子定義説明を参照。 |
| allow_multiple | boolean | (オプション) マルチ選択を許可するかどうか、デフォルトは false。 |

| 戻り値 | 説明 |
|:---|:---|
| array \| null | 選択したすべてのファイルリスト、キャンセルまたは他の退出で null に戻る。 |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## saveFile(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

名前を付けて保存ダイアログ

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| directory | string | (オプション) 開かれたディレクトリパス、デフォルトは null。 |
| file_types_in_str | string | (オプション) ファイル拡張子、デフォルトは " (\*.\*)"。本モジュールのファイル拡張子定義説明を参照。 |

| 戻り値 | 説明 |
|:---|:---|
| array \| null | 選択したすべてのファイルリスト、キャンセルまたは他の退出で null に戻る。 |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

