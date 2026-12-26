---
layout: doc
---

# 小アプリとは何か {#what-is-appchip}

小アプリ(Appchip)はayiyoyoyo上で実行される単位であり、各小アプリは独立したアプリである。

## 小アプリの構成

小アプリとはディレクトリの一つであり、以下のファイルを含む：

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

小アプリの設定ファイルで、小アプリのメタ情報と設定パラメータを定義する。形式は次の通り：

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

フィールド説明：

| フィールド                                | タイプ   | デフォルト値           | 説明                                                    | バージョン       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | 小アプリの一意識別子                                          | 26.11.11.1 |
| `name`                              | string | $id              | ミニアプリ名                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | バージョン番号                                                  | 26.11.11.1 |
| `description`                       | string | ""               | ミニアプリ説明                                              | 26.11.11.1 |
| `tags`                              | 配列  | []               | タグ一覧（最大8個、各タグは12文字以内）；マネージャーはタグ別にフィルタリング；`__A.appchip.setTags`経由でも書き戻し可能 | 26.12.27   |
| `author`                            | string | ""               | 著者                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | 更新ソースアドレス(update.json)、右クリックメニューに「更新を確認」が表示される     | 26.12.12.2 |
| `url`                               | string | "/"              | 入口アドレス                                                | 26.11.11.1 |
| `html`                              | string | null             | HTMLコード、`url`より優先                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | ウィンドウタイトル                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | ウィンドウ幅                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | ウィンドウ高さ                                                | 26.11.11.1 |
| `win_x`                             | number | null             | ウィンドウ左上角 X 座標、null は中央配置を表す                        | 26.11.11.1 |
| `win_y`                             | number | null             | ウィンドウ左上角 Y 座標、null は中央配置を表す                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | ウィンドウ最小幅、0 は制限なしを表す                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | ウィンドウ最小高さ、0 は制限なしを表す                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | 起動時にウィンドウを非表示                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | 閉じるときに確認ダイアログを表示                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | ウィンドウをトップに配置                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | ウィンドウはサイズ調整可能                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | フルスクリーン起動                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | ウィンドウ閉じるとトレイに隠れる（`__A.tray`が必要）                   | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | ウィンドウ透明（背景透明、ページ側で透明背景を設定する必要あり）            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | ウィンドウに枠なし（タイトルバーと枠なし、ドラッグ/閉じるはページ側で処理する必要あり） | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | ページ全体をドラッグ可能なウィンドウ（`win_frameless`と併用）             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | リモートサイト待機ページのタイムアウト秒数、0は直接ナビゲートを停止                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | ブラウザで外部リンクを開く                                    | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | ダウンロードを許可                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | ファイルリンクを許可                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | デバッグモードではデバッグウィンドウを自動開く                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | リモートデバッグポート                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | ドラッグ領域マッチングモード                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | webview2 コンポーネントパス                                       | 26.11.11.1 |
| `port`                              | int    | 0                | ローカルサービスで使用するポート番号                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | ローカルサービスはsslを使用                                        | 26.11.11.1 |
| `user_agent`                        | string | システムデフォルト         | 指定UserAgent                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | 訪問者モード：ローカルストレージなどのブラウザデータは保持しない                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | プロキシモールドアドレス、Windowsのみ有効                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | 選択したページの文字を許可                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | データディレクトリは作成せず、ウィンドウ位置などの属性は保存されない                    | 26.12.12.2 |

::: danger 注意
ミニアプリの識別子は重複を避けるためにツールで生成してください。`ayiyoyoyo`または`_`で始まるものは保持用途として使用し、使用しないでください。
:::

### js/ {#js}

イベント処理スクリプトを保存。

命名規則：`mainwin_on_<事件名>.js`

対応するイベントが発生したとき、このファイルを読み取り、ページに注入して実行する。

サポートされるイベント：

| イベント      | ファイル名                    | トリガータイミング                    | バージョン       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | メインウィンドウの読み込み完了後            | 26.11.11.1 |
| shown     | `mainwin_on_shown.js`     | メインウィンドウ表示後                | 26.11.11.1 |
| maximized | `mainwin_on_maximized.js` | メインウィンドウ最大化後              | 26.11.11.1 |
| minimized | `mainwin_on_minimized.js` | メインウィンドウ最小化後              | 26.11.11.1 |
| restored  | `mainwin_on_restored.js`  | メインウィンドウの最大化/最小化から復元後 | 26.11.11.1 |
| 移動     | `mainwin_on_moved.js`     | メインウィンドウが移動後                | 26.11.11.1 |
| サイズ変更済み   | `mainwin_on_resized.js`   | メインウィンドウが拡大後                | 26.11.11.1 |

イベントスクリプトはページの `window` にアクセスできるため、DOMを直接操作したり、拡張機能を呼び出したりできます。

::: tip ヒント
移動とサイズ変更のイベントにはドリフト処理が適用されています。

ソースコードを制御できないウェブページに注入する必要がある場合は、mainwin_on_loaded.js に記述できます。
:::

### webroot/

ウェブサイトのルートディレクトリで、フロントエンドリソース（HTML / CSS / JS / 画像など）を保存します。

- **ローカルサイトをパッケージ化する場合**：`webroot/` にはサイトファイルが含まれ、`url` は通常 `index.html` です
- **リモートサイトをパッケージ化する場合**：`webroot/` は存在せず、`url` は直接リモートアドレスです

### appchip.ico

ミニアプリのアイコン、オプション。`appchip.json` と同じディレクトリに置けばよく、設定内で宣言する必要はありません。

