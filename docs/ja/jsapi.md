---
layout: doc
---

# JS拡張オブジェクト概要

ウィンドウのロード完了後、システムはJavaScript呼び出し用に新たなオブジェクト`window.ayiyoyoyo`を追加する。
ミニアプリはこれを通じて、ローカルリソースの操作（例：ローカルファイルの読み書き、ローカルメッセージ通知など）といった拡張機能を利用できる。

`window.ayiyoyoyo`が正常に作成されると、イベント`ayiyoyoyoReady`がトリガーされる。
このイベントがトリガーされた後、JavaScriptでそのオブジェクトを使用できる。そうでなければエラーが発生するため、イベントを監視することでこの問題を解決できる。

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

`ayiyoyoyoReady`のイベントがトリガーされた後、onloadedイベントも引き続きトリガーされ、ミニアプリディレクトリ内にあるjs/mainwin_on_loaded.js（存在する場合）を実行する。

## 属性

| 名前               | タイプ   | 説明                 | バージョン   |
|--------------------|--------|----------------------|------------|
| `api`              | object | JS拡張オブジェクト          | 26.11.11.1 |
| `appchip_dir_data` | string | ミニアプリのデータ保存ディレクトリ | 26.11.11.1 |
| `appchip_id`       | string | ミニアプリの識別子         | 26.11.11.1 |
| `cwd`              | string | 作業ディレクトリ             | 26.11.11.1 |
| `debug`            | bool   | デバッグ状態             | 26.11.11.1 |
| `dir_home`         | string | ユーザーのホームディレクトリ           | 26.11.11.1 |
| `dir_temp`         | string | 現在のシステム一時ディレクトリ     | 26.11.11.1 |
| `pid`              | number | 現在のプロセス番号           | 26.11.11.1 |
| `platform`         | string | webview プラットフォーム         | 26.11.11.1 |
| `sep_env`          | string | 環境変数区切り文字       | 26.11.11.1 |
| `sep_path`         | string | ディレクトリパス区切り文字       | 26.11.11.1 |
| `token`            | string | トークン                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | ベースバージョン番号          | 26.12.12.1 |
| `version_python`   | string | 内蔵 Python バージョン     | 26.12.12.1 |

[//]: # (\| `os_type`            \| string \| オペレーティングシステム \| 計画中 \|)

[//]: # (\| `os_arch`            \| string \| ハードウェアアーキテクチャ \| 計画中 \|)

## API呼び出しと返却

使用を容易にするため、`ayiyoyoyo`は拡張機能を機能ごとに複数のモジュールに分け、`window.ayiyoyoyo.api`で公開しています。 以下の
`window.ayiyoyoyo.api.<模块名>.<函数名>`のような方法で呼び出します。
すべての拡張機能の呼び出し関数の戻り値はPromiseです。説明を容易にするため、ドキュメント内の戻り値は通常の形式で記載しています。

::: info 注意
非同期プログラミング（例：callback, then, await, async...）について、
詳細は [JavaScript関連ドキュメント](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript) を参照してください。
:::

ayiyoyoyoは必要なものはなくても増やすという姿勢でモジュールと機能を追加しており、既存の拡張機能はほとんどの一般的なアプリケーションシナリオに対応しています。

必要なモジュールがない場合は、[ここで要望を提出](https://github.com/Chanix/ayiyoyoyo/issues) できます。
当社は定期的に整理を行い、追加するかどうかを判断し、優先順位を決めて段階的に改善していきます。

- 既存APIの欠陥修正は優先度を高く設定
- 需要が大きく、複数人から提出されたものは優先度を高く設定
- プロジェクト貢献者が提案したもので、優先度が上昇

時間と労力には限りがあることをご容赦ください。すべての要求は可能な限り実装順に並べるつもりですが、必ず実装されることやいつ実装されるかを保証することはできません。

::: warning システム互換性
オペレーティングシステムの違いにより、一部のモジュールや機能には差異が存在する場合や、限定されたオペレーティングシステムでのみサポートされる場合があります。

クロスプラットフォームの一貫性は可能な限り保証しますが、開発者には依然として違いに注意し、**十分なテストを行う**必要があります。
:::

## ハッシュマーク

記述を簡略化するため（手抜きでキーボード入力を数回省略する）、いくつかの既定変数が定義されています：

```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

例えば、以下のものは等価な呼び出しです：

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

