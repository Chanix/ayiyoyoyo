---
layout: doc
title: "ファイルとディレクトリ"
description: "ayiyoyoyoのトップレベルディレクトリ、bin実行時環境およびミニアプリデータディレクトリの説明。"
---

# ファイルとディレクトリ {#dirs-and-files}

ayiyoyoyoはグリーンソフトウェアで、すべてのファイルは同じディレクトリ内にあり、大まかな構造は以下の通り：

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

トップレベルディレクトリは任意の場所に配置できます。例えば`C:\ayiyoyoyo`です。ドキュメントではこのトップレベルディレクトリを`ayiyoyoyo/`と表記します。

::: tip 26.12.31 以降、ミニアプリは既定でプリインストールされません。`appchips/` は最初は空で、ユーザーがインストールまたは作成したミニアプリだけが表示されます。
:::

::: tip 起動器
Windowsのトップレベルにある`ayiyoyoyo.exe`は非常に小さな起動器で、作業ディレクトリをトップレベルディレクトリに設定し、その後`bin/`内のメインプログラムを起動します。

Linux / macOS の `bin/ayiyoyoyo` は起動スクリプトで、実際のランタイムは `bin/ayiyoyoyo.bin` です。`bin/` 内のファイルを正しく参照するため、トップレベルディレクトリまたはスクリプトから起動してください。
:::

## ayiyoyoyo/bin/

ランタイム本体とメタデータを格納します。ベースのアップグレード時は `bin/` を更新します（アップデーターが先にダウンロードと検証を行い、失敗時はロールバックします）。

ayiyoyoyo は単一のランタイムエントリ（Rust 単一 exe）を持ちます：

- 通常モード：`ayiyoyoyo` / `ayiyoyoyo.exe` を直接起動
- デバッグモード：`--debug` を追加すると、デバッグログ、DevTools、既定のコンテキストメニュー、デバッグ用ショートカットが有効になる
- Windows のランタイムは `bin/ayiyoyoyo.exe`、Linux/macOS は `bin/ayiyoyoyo` 起動スクリプト + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

現在のベースバージョン、プラットフォーム、ビルド指紋 runtime_id などの情報で、起動時と更新時に読み込まれます。`bin/` には `LICENSE`、`THIRD_PARTY_NOTICES.txt` などのライセンスおよび第三者声明ファイルも含まれます。

## ayiyoyoyo/appdata/

すべての実行時データを保存する。

### ayiyoyoyo/appdata/appchips/

すべてのインストール済みミニアプリを保存する。各ミニアプリごとにサブディレクトリがあり、ディレクトリ名がそのミニアプリの識別子となる（appchip id）。

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip デフォルトのミニアプリはこのディレクトリには含まれない
「ミニアプリマネージャー」（`__default__`）はプログラムにコンパイルされた組み込みミニアプリであり、**`appchips/`**下にはディレクトリが生成されない。表示されるのは`data/__default__/`と`wvdata/__default__/`のみで、これらはそのデータとキャッシュである。
:::

### ayiyoyoyo/appdata/data/

各ミニアプリのデータを保存する。各ミニアプリごとにサブディレクトリがある。

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

各ミニアプリのwebviewデータ（キャッシュ、Cookie、localStorageなど）を保存する。各ミニアプリごとにサブディレクトリがある。

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## 移行、バックアップ、クリーンアップ

- バックアップ/移行：ayiyoyoyoを終了した後、トップレベルのディレクトリ全体をコピーすればよい；
- ミニアプリのアンインストール：対応する`appchips/<id>`、`data/<id>`、`wvdata/<id>`を削除する；
- 完全アンインストール：トップレベルのディレクトリ全体を削除し、レジストリには書き込まず、システムゴミも残さない。

