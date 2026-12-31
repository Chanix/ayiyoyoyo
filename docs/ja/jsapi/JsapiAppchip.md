---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

ミニアプリの管理、実行、インストール、アンインストール、パッケージ化などを含む。

::: warning 警告
このモジュールはayiyoyoyo専用であり、必要でない場合は使用しないでください。
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

指定ミニアプリに新バージョンがあるか確認する（確認のみ、ダウンロード・インストールなし）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | 確認処理が完了したかどうか（ネットワークまたは形式エラーの場合は false）。 |
| appchip_id | string \| null | ミニアプリ識別子。 |
| current | string \| null | ローカルバージョン。 |
| latest | string \| null | 更新ソース上のバージョン。 |
| has_update | boolean | アップグレード可能かどうか。 |
| source | string \| null | インターフェース表示用の更新ソースドメイン名。 |
| msg | string | 説明文。 |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

新しいミニアプリを作成（空白スケルトンから開始）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| config | object | ミニアプリ設定、idとnameを必須として含める必要がある。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 作成結果、ok / id / msg / path / icon を含む。 |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

新しいミニアプリ（ローカルサイトをパッケージ化）を作成する。

指定されたローカルサイトのディレクトリ全体を、新しいミニアプリの webroot/ 下にコピーし、入口は index.html 固定とする。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| config | object | ミニアプリ設定、フィールドは下の @example を参照。 |
| src_dir | string | ローカルサイトディレクトリの完全なパス。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 作成結果、ok / id / msg / path / icon を含む。 |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

新しいミニアプリ（リモートサイトをパッケージ化）を作成する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| config | object | ミニアプリ設定、フィールドは下の @example を参照。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 作成結果、ok / id / msg / path / icon を含む。 |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

指定されたミニアプリが既にインストールされているかどうかを判断する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | ミニアプリ識別子 |

| 戻り値 | 説明 |
|:---|:---|
| boolean | ミニアプリの存在有無。 |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

指定ミニアプリのプログラムディレクトリを取得する。

::: info 注意
パスは規格に従って連結するのみで、指定ミニアプリが実際に存在するかどうかはチェックしない。
組み込みミニアプリにはディスクディレクトリがなく、Noneを返す。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| string \| null | ミニアプリのディレクトリの絶対パス；組み込みミニアプリはnullを返す。 |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

指定ミニアプリのデータディレクトリを取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| string | ミニアプリのデータディレクトリの絶対パス。 |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

指定ミニアプリのブラウザコントロールデータディレクトリを取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| string | ミニアプリのブラウザコントロールデータディレクトリの絶対パス。 |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

リモートサイトのタイトル、説明、アイコンの候補を検出する（読み取り専用、ファイル書き込みなし）。

ミニアプリのみを静的 HTML/アイコンで取得し、ページの JS は実行しない。リクエストとリダイレクトは公開ネットワークアドレスの検証を通過する、
タイムアウトと応答サイズに制限がある。スキャン失敗時は例外を投げず、戻り値の ok は false となる。呼び出し側は
引き続き suggested_name と suggested_id を使用して作成を続行できる。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| url | string | スキャンするウェブサイトのアドレスで、http:// または https:// で始まる必要がある。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
|  |  | site_name、icons、suggested_name、suggested_id、warnings、msg； |
|  |  | icons の各項目には url、source、sizes、preview_png（64px PNG の data URL）が含まれる。 |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

指定された URL からミニアプリをインストールする（上書きインストール）。リンクは zip 直リンクでも、更新リスト update.json の更新でもよい。

::: info 注意
- リンク内容を自動認識：ダウンロードされた内容が合法な更新リスト（version / url / sha256 を含む）である場合、
リストの処理フローに従って処理する——リスト内の url が指す zip をダウンロードし、sha256（および size、リストで提供されている場合はそれも）を検証する、
さらにパッケージ内の appchip.json の version がリストと一致するかを確認する。一致しない場合は zip 直リンクでインストールする。
- 更新リストのアドレスは appchip.json の \`update\_url\` である：同じリンクは初回インストールにも、
また「更新チェック」にも使用できる。
- これは明示的なインストール動作です：既にインストールされている場合、上書き再インストールまたは古いバージョンへの再インストールを許可します（checkUpdate は昇格のみで降格は行いません）。
- プログラムディレクトリのみを置換し、ミニアプリのデータディレクトリと webview データディレクトリは保持されます。どのステップでも失敗しても既存のプログラムディレクトリは変更されません。
- GitHub アドレスへの直接接続に失敗した場合、自動的に加速ノードを試行して再試行します。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| url | string | zip ファイルのダウンロードアドレス、または update.json（更新リスト）のアドレス。 |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| version | string \| null | 実際にインストールされたバージョン（パッケージ内の appchip.json の version）。 |
| previous | string \| null | インストール前に既にインストールされていたバージョン；初回インストール時は null。 |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

zip ファイルからミニアプリをインストールする（上書きインストール）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| zip_file | string | zip ファイルパス。 |

| 戻り値 | 説明 |
|:---|:---|
| object | インストール結果、ok / id / msg を含む。 |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

指定小アプリの新バージョンをダウンロードしてインストールする（プログラムディレクトリを上書きし、データディレクトリは保持する）。

::: info 注意
全プロセスは一時ディレクトリ内で完了し、いかなるステップでも失敗しても既存のプログラムディレクトリは変更しない：
update.json を取得 → zip をダウンロード → sha256 チェック / サイズ確認 → パッケージ内の id とバージョンをチェック
→ 上書きインストール（古いディレクトリは移動し、失敗時はロールバック）。
:::

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |
| expect_version | string | （オプション）ユーザーが確認済みの目標バージョン。入力時に更新ソースと一致する |

戻り値：`object`

| フィールド | タイプ | 説明 |
|:---|:---|:---|
| ok | boolean | インストールに成功したかどうか。 |
| appchip_id | string \| null | ミニアプリ識別子。 |
| previous | string \| null | アップグレード前のバージョン。 |
| version | string \| null | 実際にインストールされたバージョン。 |
| msg | string | 説明文。 |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

同じディレクトリ内に DEBUG 版（Kit）実行ファイルがあるかどうかを判断する。

| 戻り値 | 説明 |
|:---|:---|
| boolean | Kit版が利用可能かどうか。 |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

インストール済みのすべての小アプリの一覧を取得（'_' で始まる小アプリは含まない）。

| 戻り値 | 説明 |
|:---|:---|
| array | ミニアプリIDの昇順に並べられたオブジェクト一覧。 |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

インストール済みの小应用を配布可能なzipファイルとしてパッケージ化する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | ミニアプリ識別子。 |
| out_dir | string | 出力ディレクトリの完全なパス。 |

| 戻り値 | 説明 |
|:---|:---|
| object | パッケージ結果、ok / id / msg / path / size / overwrittenを含む。 |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

指定の小アプリのデータディレクトリの内容を空にし、ディレクトリ自体は保持する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 結果として、ok / id / msgを含む。 |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

指定の小アプリのブラウザデータディレクトリの内容を空にし、ディレクトリ自体は保持する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 結果として、ok / id / msgを含む。 |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

指定の小アプリを独立プロセスとして実行する（終了を待たない）。

in_debug_mode に基づいてプロダクション版またはDEBUG版（Kit）の実行ファイルを実行する：
- in_debug_mode=True → 同じディレクトリ内の xxxKit バージョンを起動する；
- in_debug_mode=False → 現在の実行ファイル（プロダクション版）を起動する；
- in_debug_mode=None → ayiyoyoyo.is_debug を取得する（デフォルト動作）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |
| params | string | （オプション）追加のコマンドラインパラメータ、shell規則に従って解析される。デフォルトは ""。 |
| in_debug_mode | boolean | （オプション）DEBUGモードで実行するかどうか。 |

| 戻り値 | 説明 |
|:---|:---|
| number | 新たに起動されたミニアプリのプロセス番号（PID）。 |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

指定されたミニアプリを実行し、その実行完了を待ち、実行結果を返す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | （オプション）ミニアプリ識別子。デフォルトは null（つまり現在のミニアプリ）。 |
| params | string | （オプション）追加のコマンドラインパラメータ、shell規則に従って解析される。デフォルトは ""。 |
| in_debug_mode | boolean | （オプション）DEBUGモードで実行するかどうか。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 実行結果、retcode / stdout / stderr を含む。 |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

ミニアプリのタグを設定して appchip.json に書き戻す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | ミニアプリ識別子 |
| tags | array | タグ一覧；自動スペース除去・重複除去；最大16個、各タグは12文字以内 |

| 戻り値 | 説明 |
|:---|:---|
| object | 設定結果、ok / id / tags / msg を含む |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

指定ミニアプリをアンインストールする。

- purge がTrueの場合、ミニアプリのプログラムパッケージ、データディレクトリ、Webviewデータディレクトリを削除する；
- purgeがFalseの場合、プログラムパッケージのみを削除し、データは保持する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| appchip_id | string | ミニアプリ識別子。 |
| purge | boolean | （オプション）すべての関連データを完全に削除するかどうか。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| object | アンインストール結果、ok / id / msg を含む。 |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

