---
layout: doc
---

# デバッグ方法 {#debugging}

ayiyoyoyoはWeb開発と一致するデバッグ体験を提供します。

## デバッグモード

デバッグ機能は**ayiyoyoyoKit.exe**でのみ利用可能です。`ayiyoyoyo.exe`で起動すると生産モードとなり、デバッグツールは提供されません。

ayiyoyoyoKitで小アプリを起動すると、自動的に開きます：

- 実行ログやエラーメッセージを表示するターミナルウィンドウ
- ブラウザの開発者ツール（DevTools）

## ターミナルウィンドウ

ターミナルウィンドウにはayiyoyoyoの底層デバッグ情報が表示されます。

## DevTools

DevToolsはフロントエンドコードのデバッグに主に使用されるツールで、Chromeの開発者ツールと一致します。

### 開き方

- **自動開く**：ayiyoyoyoKitで起動時に
- **手動開く**：ayiyoyoyoKitで小アプリを実行し、ページ上で右クリックして「チェック」を選択

### よく使う機能

- **コンソール**：`console.log`を確認し、JSを実行する
- **Elements**：DOMを確認・変更する
- **Network**：ネットワークリクエストを確認する
- **Sources**：ビルドポイントデバッグ

詳細なテクニックについては [Chrome DevTools ドキュメント](https://developer.chrome.com/docs/devtools?hl=zh-cn) を参照してください。

## 更新と再起動

- **ページを更新**：ページ上で右クリックし、「更新」を選択
- **ミニアプリを再起動**：`appchip.json`を変更するか、大規模なコード変更を行った後、ウィンドウを閉じて再起動する

