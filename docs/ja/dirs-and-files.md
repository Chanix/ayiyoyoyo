---
layout: doc
title: "ファイルとディレクトリ"
description: "ayiyoyoyoのトップレベルディレクトリ、bin実行時環境およびミニアプリデータディレクトリの説明。"
---

# ファイルとディレクトリ {#dirs-and-files}

ayiyoyoyoはグリーンソフトウェアで、すべてのファイルは同じディレクトリ内にあり、大まかな構造は以下の通り：

```text
ayiyoyoyo/                顶层目录（名字随意）
    ├─ ayiyoyoyo.exe      Windows 启动器（双击这个）
    ├─ ayiyoyoyo.desktop  Linux 启动入口
    ├─ ayiyoyoyo.icns     macOS 图标
    ├─ ayiyoyoyo.png      其他平台图标
    ├─ bin/               程序本体、启动脚本与运行时资源
    │   ├─ ayiyoyoyo / ayiyoyoyo.exe / ayiyoyoyo.bin
    │   ├─ ayiyoyoyoKit...
    │   ├─ locales/       语言包
    │   ├─ assets/        兜底图标
    │   └─ version.json   版本信息
    └─ appdata/           程序运行数据
        ├─ appchips/      小应用程序
        ├─ data/          小应用数据
        └─ wvdata/        小应用 webview 数据
```

トップレベルディレクトリは任意の場所に配置できます。例えば`C:\ayiyoyoyo`です。ドキュメントではこのトップレベルディレクトリを`ayiyoyoyo/`と表記します。

::: tip 起動器
Windowsのトップレベルにある`ayiyoyoyo.exe`は非常に小さな起動器で、作業ディレクトリをトップレベルディレクトリに設定し、その後`bin/`内のメインプログラムを起動します。

Linux / macOSの`bin/ayiyoyoyo`は起動スクリプトであり、実際のメインプログラムは`bin/ayiyoyoyo.bin`です。`bin/locales/`と`bin/assets/`を見つけるために、トップレベルディレクトリまたはスクリプトから起動する必要があります。
:::

## ayiyoyoyo/bin/

プログラム本体と実行時サポートファイルを格納。アップグレードベースの際は`bin/`を置き換えるだけでよい（アップデーターはまずチェックをダウンロードし、失敗した場合はロールバックする）。

ayiyoyoyoには2つの実行可能エントリがあります：**ayiyoyoyo**と**ayiyoyoyoKit**（= ayiyoyoyo + デバッグツール）。

::: code-group

```text [Windows]
ayiyoyoyo.exe
ayiyoyoyoKit.exe
```

```text [Linux]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

```text [macOS]
ayiyoyoyo      # 启动脚本
ayiyoyoyo.bin  # 主程序
ayiyoyoyoKit.bin
```

:::

両者の機能特性は同一で、ayiyoyoyoKitにはいくつかのデバッグツールが追加されています：

- 端末ウィンドウで、実行ログ、エラーメッセージなどの底層デバッグ情報を表示する；
- ブラウザの開発ツール（DevTools）を開ける；
- 小アプリのメインウィンドウで右クリックすると、コンテキストメニューが開く；
- ブラウザのショートカットキーをサポートしており、例えば Ctrl + 前ページ/次ページなどがある。

### ayiyoyoyo/bin/assets/

ウィンドウアイコンとトレイアイコンの兜底リソース：

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

小アプリ自体にアイコンがない場合、トレイアイコンはここにある兜底アイコンを使用する。**このディレクトリを削除しないこと。**

### ayiyoyoyo/bin/locales/

インターフェースに内蔵された文案の言語パック、`en.json`（英語の兜底、配布パッケージには含まれない）と `zh_hans.json`（簡体字中国語）。プログラム起動時に**作業ディレクトリ**で `locales/` を検索するため、`bin/` 内のメインプログラムを別途コピーして実行しないこと。さもないとインターフェースの文案はすべて英語に戻ってしまう。

### ayiyoyoyo/bin/version.json

現在のベースバージョンとビルド情報で、起動時および更新時に読み取られる。

## ayiyoyoyo/appdata/

すべての実行時データを保存する。

### ayiyoyoyo/appdata/appchips/

すべてのインストール済みミニアプリを保存する。各ミニアプリごとにサブディレクトリがあり、ディレクトリ名がそのミニアプリの識別子となる（appchip id）。

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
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

