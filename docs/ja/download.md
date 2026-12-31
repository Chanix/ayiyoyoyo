---
layout: doc
title: "ayiyoyoyoをダウンロードする"
description: "ayiyoyoyoの最新版をダウンロード：Windows、macOS、Linuxの3プラットフォーム向けグリーン圧縮パッケージで、SHA256チェックサムとシステム要件が付属している。"
---

# ayiyoyoyoをダウンロードする {#download}

ayiyoyoyoのすべてのバージョンはGitHub Releasesにリリースされており、現在はグリーン圧縮パッケージ（解凍してすぐ使用可能）を提供している。

最新版ダウンロード：<https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## プラットフォームを選択

| プラットフォーム | ダウンロードファイル | システム要件 | 状態 |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 以上 + WebView2 | 検証済み（Windows 11） |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 以上 Intel | 検証済み（macOS 12.7） |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | 検証済み（deepin 23） |
| Windows / Linux / macOS ARM64 | — | — | まだ正式サポートされていない |

> 現在は署名されていないプレビュー版圧縮パッケージとしてリリースされており、Windowsインストーラー、macOS `.app` / DMG、Linux `.deb` はまだ提供されていません。これらは後続バージョンで追加される予定です。

## ダウンロード後

1. 対応プラットフォームの圧縮パッケージと同名の `.sha256` ファイルをダウンロードする；
2. SHA256チェック（任意だが推奨）：
   - Windows：`certutil -hashfile <文件名> SHA256`
   - Linux：`sha256sum <文件名>`
   - macOS：`shasum -a 256 <文件名>`
3. 任意のディレクトリ、例えば `C:\ayiyoyoyo` または `/home/user/ayiyoyoyo` に解凍する；
4. 起動：
   - Windows：最上層の `ayiyoyoyo.exe` をダブルクリック
   - Linux：`ayiyoyoyo.desktop` をダブルクリック、または `bin/ayiyoyoyo` を実行する
   - macOS：`bin/ayiyoyoyo`を実行する

詳細手順とシステム依存関係は[クイックスタート](/ja/getting-started)を参照。

## アップグレードとロールバック

- **ミニアプリのアップグレード**：マネージャーでミニアプリを右クリック →「更新を確認」、プログラムファイルのみ置き換え、ユーザーデータは保持。
- **ベースのアップグレード**：ミニアプリマネージャーで「設定 → このアプリについて」→「更新を確認」を開き、案内に従って「ベースアップグレード」をクリックします（単一 payload 検証、前のバージョンを保持、ロールバック対応）。手動で置き換える場合は ayiyoyoyo を終了し、`appdata/` をバックアップしてプログラムファイル/ディレクトリだけを置き換え、`appdata/` は削除しないでください。
- **ベースのロールバック**：Windows はトップレベルの `ayiyoyoyo.exe --rollback`、Linux/macOS は `bin/ayiyoyoyo --rollback` を実行すると、`last-good-version.txt` に記録されたバージョンまたは前の利用可能なバージョン（旧 `bin/` を含む）に戻ります。
- 一括更新はマネージャーの「設定 → ミニアプリ」で行います。個別のミニアプリは右クリック →「その他...」→「更新を確認」で更新できます。

## バージョンとチェック

- GitHub Releaseページには、各プラットフォームの完全パッケージ、更新コンテンツ、`sha256`、Release Notesが一覧表示されます。
- チェックファイルの内容は対応ファイルのSHA-256（64ビット16進小文字）です。
- ダウンロードが中断された場合やチェックに一致しない場合は、再ダウンロードしてください。解凍して実行を続けないでください。

## 旧バージョン

GitHub Releasesのタグリストから過去バージョンを見つけることができます：

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## 関連リンク

- [クイックスタート](/ja/getting-started)
- [選定と比較](/ja/compare)
- [よくある質問](/ja/faq)
- [プロジェクトソースコード（ドキュメントおよびサイト）](https://github.com/Chanix/ayiyoyoyo)

