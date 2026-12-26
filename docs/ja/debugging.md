---
layout: doc
---

# デバッグ方法 {#debugging}

ayiyoyoyo は Web 開発と一貫したデバッグ体験を提供します。

## デバッグモード

`--debug` を付けて起動するとデバッグモードになります（付けない場合は通常モード）：

```shell
ayiyoyoyo --appchip __default__ --debug
```

デバッグモードでは自動的に有効になります：

- 実行ログとエラーを表示するターミナル／コンソール出力
- ブラウザの開発者ツール（DevTools）

ターミナルから起動するとログはそのターミナルに出力されます。Windows では `--debug` で既存のコンソールに接続するか、新しいコンソールウィンドウを開きます。`--debug` なしでは既定のコンテキストメニューが無効になり、ログも既定でオフです。

## ターミナルウィンドウ

ログレベルは環境変数 `AYIYOYOYO_LOG`（off / error / warn / info / debug）で制御します。通常モードでは既定でログはオフです。

## DevTools

DevTools はフロントエンドコードをデバッグする主要なツールで、Chrome の開発者ツールと同じです。

### 開き方

- **自動で開く**：`--debug` で起動したとき（`appchip.json` の `wv_open_devtools_in_debug: false` で無効化可能）
- **手動で開く**：`--debug` 実行中にページを右クリックし「検証」を選択

### よく使う機能

- **Console**：`console.log` の表示、JS の実行
- **Elements**：DOM の表示・編集
- **Network**：ネットワークリクエストの表示
- **Sources**：ブレークポイントによるデバッグ

詳しくは [Chrome DevTools ドキュメント](https://developer.chrome.com/docs/devtools?hl=zh-cn) を参照してください。

## リモートデバッグ

Windows（WebView2）のみ対応（Python 版と同じ。Linux/macOS ではこのフィールドは無視されます）。`appchip.json` で `wv_remote_debugging_port` を設定するとリモートデバッグポートを開けます：

```json
{
  "wv_remote_debugging_port": 9222
}
```

このフィールドは通常モードでもデバッグモードでも有効です。ポートを指定した後は `http://127.0.0.1:9222/json` に接続し、通常の Web アプリと同じ方法でデバッグできます。

::: warning 通常版には残さないこと
このポートは通常モードでも開きます。デバッグ後は必ずフィールドを削除してください。外部プログラムにページを操作する入口を与えることになります。
:::

この機能は次の用途に適しています：

- 自動テストの作成（Playwright、Selenium）
- 外部ツールからの接続デバッグ

## 更新と再起動

- **ページを更新**：デバッグモードでページを右クリックし「再読み込み」を選択
- **ミニアプリを再起動**：`appchip.json` を変更した場合やコードを大きく変更した場合は、ウィンドウを閉じて再起動します
