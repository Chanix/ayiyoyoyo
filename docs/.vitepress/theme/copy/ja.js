// Generated from zh.js and reviewed
export default {
  "hero": {
    "eyebrow": "ローカルミニアプリ基盤 · Local-first appchip runtime",
    "title": "ウェブページとAIツールを、動作するデスクトップ小アプリに変換",
    "titleLines": [
      "ウェブページとAIツールを、",
      "動作するデスクトップ小アプリに変換"
    ],
    "subtitle": "ayiyoyoyoは、ウェブページとAI生成のツールを本物のデスクトップアプリに変換：ローカルファイルを読み取る、Pythonを実行する、SQLiteに接続する；インストール・アップグレードが可能で、データは自分のPCに残る。",
    "primary": {
      "label": "ayiyoyoyoをダウンロードする",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "URLから作成",
      "href": "/ja/getting-started"
    },
    "trust": [
      "MIT オープンソース",
      "Windows / macOS / Linux",
      "インストール不要のポータブル版",
      "19 組のローカル JSAPI"
    ],
    "preview": {
      "title": "小アプリマネージャー",
      "status": "v26.12.27 · 13の公式小アプリ",
      "categories": [
        "合計13個",
        "固定2",
        "AI 1",
        "閲読 3",
        "映像音楽 2",
        "ツール 5"
      ],
      "apps": [
        {
          "name": "WeChat Reading",
          "icon": "/home-icons/weread.png"
        },
        {
          "name": "知乎",
          "icon": "/home-icons/zhihu.png"
        },
        {
          "name": "REDnote",
          "icon": "/home-icons/xiaohongshu.png"
        },
        {
          "name": "YouTube",
          "icon": "/home-icons/youtube.png"
        },
        {
          "name": "YouTube Music",
          "icon": "/home-icons/youtube-music.png"
        },
        {
          "name": "DeepSeek",
          "icon": "/home-icons/deepseek.png"
        },
        {
          "name": "Excalidraw",
          "icon": "/home-icons/excalidraw.png"
        },
        {
          "name": "flomo",
          "icon": "/home-icons/flomo.png"
        },
        {
          "name": "ITツール",
          "icon": "/home-icons/ittools.png"
        },
        {
          "name": "オンラインデキュメント",
          "icon": "/home-icons/doc.png"
        },
        {
          "name": "DevKit",
          "icon": "/home-icons/devkit.png"
        },
        {
          "name": "アップデーター",
          "icon": "/home-icons/updater.png"
        }
      ],
      "search": "ミニアプリを検索…",
      "add": "＋ 追加",
      "footer": "ローカルデータ · ポータブル"
    }
  },
  "why": {
    "eyebrow": "単なるウェブページラッパーではない",
    "title": "なぜまた別のウェブページラッパーなのか？",
    "subtitle": "ウェブページができることはすべてでき、ウェブページができないローカルな動作もこなせる。",
    "cards": [
      {
        "tag": "ローカル機能",
        "title": "単なるウェブページラッパーではない",
        "body": "フロントエンドは直接Pythonを呼び出し、ローカルファイルの読み書きやSQLiteへの接続、PyPIおよびシステム機能へのアクセスが可能。ウェブページができることはすべてでき、ウェブページができないローカルな動作もこなせる。"
      },
      {
        "tag": "ライフサイクル",
        "title": "ミニアプリはインストールとアップグレードが可能",
        "body": "各ミニアプリにはリスト、バージョン番号、更新ソースがあり；インストール、更新チェック、ロールバック、データ保持はすべてマネージャーを通じて行われ、ベース全体を再パッケージ化する必要はない。"
      },
      {
        "tag": "AI Ready",
        "title": "AI向けに準備されたミニアプリ形式",
        "body": "同じappchip形式で、人間向けにもAI向けにも作成・管理が可能。",
        "status": "AI作成チャネル · 開発中",
        "statusNote": "フェーズ1.5：CLI、テンプレート、Agent Skill、MCP"
      }
    ]
  },
  "paths": {
    "eyebrow": "開始使用",
    "title": "作成ルート2つ",
    "subtitle": "現在はウェブサイトから作成可能；AI作成チャネルは開発中です。",
    "items": [
      {
        "tone": "green",
        "status": "現在利用可能",
        "title": "ウェブサイトから開始",
        "steps": [
          "ウェブサイトを貼り付け",
          "名前、説明、アイコンを自動認識",
          "ミニアプリを作成して開く"
        ],
        "action": {
          "label": "クイックスタートを見る →",
          "href": "/ja/getting-started"
        }
      },
      {
        "tone": "amber",
        "status": "フェーズ1.5 · 開発中",
        "title": "AIに任せる",
        "prompt": "ミニアプリ：ローカル会計ツールを作成し、SQLiteで保存し、CSV形式でエクスポートできる。",
        "flow": [
          "AI 小アプリ",
          "検証",
          "パッケージ化",
          "インストール",
          "ウィンドウを開く"
        ],
        "note": "CLI、Agent Skill および MCP は開発中であり、完成後はここに統合されます。",
        "action": {
          "label": "AI 作成チャネルについて →",
          "href": "/ja/ai-create"
        }
      }
    ]
  },
  "usecases": {
    "eyebrow": "使用シーン",
    "title": "それで何ができるのか",
    "subtitle": "個人効率ツールから内部システムの入り口まで、ウェブページとローカル機能を小さなアプリに統合する。",
    "items": [
      {
        "title": "ローカルデータツール",
        "body": "会計、経費精算、リスト、レポートエクスポート；SQLite、CSV、データファイルはすべてローカルに保持。"
      },
      {
        "title": "ファイルとバッチ処理",
        "body": "バッチでの名前変更、整理、ファイル変換を実行し、Pythonを直接呼び出して処理します。"
      },
      {
        "title": "個人的知識とメモ",
        "body": "ローカルのMarkdownページ、ノートツール、またはよく使うウェブサイトをパッケージ化し、終了して再起動してもデータは残る。"
      },
      {
        "title": "内部ツールとデータダッシュボード",
        "body": "ネットワーク内システム、ローカルスクリプト、またはデータページをデスクトップアクセスポイントとしてパッケージ化し、3つのプラットフォーム向けにグリーン配布。"
      },
      {
        "title": "古いデバイスと古いシステム",
        "body": "macOS 12 Intel、deepin 23は実測で動作可能；古いPCにもローカルのミニアプリの入口を提供できる。"
      },
      {
        "title": "Flashの古いコンテンツ",
        "body": "Ruffleベースのミニアプリが評価中：ローカルSWFの再生、Adobe Flashのバンドルなし、互換性は限定的。",
        "experimental": true
      }
    ]
  },
  "compare": {
    "eyebrow": "選定の提案",
    "title": "いつ適しているか／いつ適していないか",
    "subtitle": "最小限のウェブケースだけを欲しがっても恥ずかしくない——適切なツールで適切なことをする。",
    "rows": [
      {
        "need": "最小限のウェブページエンベロープだけが必要で、最小サイズを追求する場合",
        "fit": "Pake / PakePlus"
      },
      {
        "need": "複数アカウントや複数スペースを必要とする Webワークベンチ",
        "fit": "WebCatalog など"
      },
      {
        "need": "ローカルファイル、Python、SQLite 機能が必要",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "ミニアプリのインストール、更新、ロールバックが必要",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "ウェブページやAIツールを管理可能なデスクトップアプリに変えたい",
        "fit": "ayiyoyoyo",
        "ours": true
      }
    ],
    "note": "異なるツールは異なるニーズに適している；以下は迅速判断のためのもの。",
    "link": {
      "label": "完全な比較を見る：Pake vs ayiyoyoyo →",
      "href": "/ja/compare"
    }
  },
  "download": {
    "eyebrow": "ダウンロードと開始",
    "title": "ayiyoyoyoをダウンロードする",
    "subtitle": "緑色圧縮パッケージ、解凍してすぐ使用可能；インストールパッケージとコード署名は後続バージョンで提供されます。",
    "platforms": [
      {
        "name": "Windows 10/11 x64",
        "format": "携帯用 zip",
        "note": "解凍してすぐ使用可能；インストールパッケージは後続で提供"
      },
      {
        "name": "macOS 12+ Intel",
        "format": "tar.gz",
        "note": "macOS 12.7で実測済み；.app / DMGは後続で提供"
      },
      {
        "name": "Linux x86_64",
        "format": "tar.gz",
        "note": "deepin 23は実測済み"
      }
    ],
    "primary": {
      "label": "最新版をダウンロード",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "インストール説明を確認",
      "href": "/ja/getting-started"
    },
    "note": "現在は緑色圧縮パッケージ版です。インストールパッケージとコード署名は後続バージョンで提供されます。ダウンロードページには SHA256 が付属します。",
    "detail": {
      "label": "ダウンロードページを確認（プラットフォームとチェックサム）→",
      "href": "/ja/download"
    }
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "よくある質問",
    "items": [
      {
        "q": "ayiyoyoyoとPake / Nativefierの違いは何ですか？",
        "a": "Pake、Nativefier は主にウェブページをデスクトップエンジンにコンパイルするものです；ayiyoyoyo はウェブページをパッケージングするだけでなく、ミニアプリがローカルファイル、Python、SQLite を呼び出せるようにし、管理のインストール、更新、リトライを制御します。最小限のウェブページエンジンが必要な場合は Pake / PakePlus が適しています；ローカル機能と長期管理が必要な場合は ayiyoyoyo を選択してください。"
      },
      {
        "q": "コードを書ける必要がありますか？",
        "a": "必ずしもではありません。DevKitはウェブサイトからミニアプリを作成でき、マネージャーはインストール、更新、属性編集が可能です。ローカルのPython、ファイルなどの高度な機能やAIによる執筆を利用する場合は、コードを書く必要があります。"
      },
      {
        "q": "小应用のデータはどこに保存されているのか？",
        "a": "アプリケーションディレクトリ内のデータディレクトリに保存され、閉じて再開してもデータは保持されます；ミニアプリをアップグレードする際にはデータが保持され、移行またはバックアップするにはディレクトリをコピーするだけでよいです。"
      },
      {
        "q": "どのシステムがサポートされていますか？",
        "a": "現在、Windows 10/11 x64、macOS Intel、Linux x86_64 に対応しています；macOS 12.7 Intel および deepin 23 で実測済みです。ARM64 はまだ正式対応していません。"
      },
      {
        "q": "AI作成はいつ使えるようになるのか？",
        "a": "Phase 1.5 の開発中で、コマンドライン、テンプレート、Agent Skill、MCP を提供する計画です；完了後はホームページに入口を開設し、実際のデモを付属させます。"
      }
    ]
  },
  "closing": {
    "title": "次のウェブページや小ツールを、デスクトップ上のミニアプリに変換する。",
    "primary": {
      "label": "ayiyoyoyoをダウンロードする",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "ドキュメントを読む",
      "href": "/ja/getting-started"
    },
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/Chanix/ayiyoyoyo"
      },
      {
        "label": "リポジトリをダウンロード",
        "href": "https://github.com/Chanix/ayiyoyoyo-release"
      },
      {
        "label": "AI向け説明書：llms.txt",
        "href": "/llms.txt"
      }
    ]
  }
}
