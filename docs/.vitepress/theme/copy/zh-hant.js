// Generated from zh.js and reviewed
export default {
  "hero": {
    "eyebrow": "本地小應用基座 · Local-first appchip runtime",
    "title": "將網頁和 AI 小工具，變成能運作的桌面小應用",
    "titleLines": [
      "將網頁和 AI 小工具，",
      "變成能運作的桌面小應用"
    ],
    "subtitle": "ayiyoyoyo 讓網頁和 AI 生成的小工具變成真正的桌面應用：能讀取本地檔案、執行 Python、連接 SQLite；能安裝、能升級，資料留在自己電腦上。",
    "primary": {
      "label": "下載 ayiyoyoyo",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "從網址建立",
      "href": "/zh-hant/getting-started"
    },
    "trust": [
      "MIT 開源",
      "Windows / macOS / Linux",
      "綠色可攜",
      "19 組本地 JSAPI"
    ],
    "preview": {
      "title": "小應用管理員",
      "status": "v26.12.27 · 13 個官方小應用",
      "categories": [
        "全部 13",
        "固定 2",
        "AI 1",
        "閱讀 3",
        "影音 2",
        "工具 5"
      ],
      "apps": [
        {
          "name": "微信讀書",
          "icon": "/home-icons/weread.png"
        },
        {
          "name": "知乎",
          "icon": "/home-icons/zhihu.png"
        },
        {
          "name": "小紅書",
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
          "name": "IT 工具",
          "icon": "/home-icons/ittools.png"
        },
        {
          "name": "線上檔案",
          "icon": "/home-icons/doc.png"
        },
        {
          "name": "DevKit",
          "icon": "/home-icons/devkit.png"
        },
        {
          "name": "更新器",
          "icon": "/home-icons/updater.png"
        }
      ],
      "search": "搜尋小應用…",
      "add": "＋ 新增",
      "footer": "本地資料 · 綠色可攜"
    }
  },
  "why": {
    "eyebrow": "不僅是網頁殼",
    "title": "為什麼不是又一個網頁殼？",
    "subtitle": "網頁能做的事它都能做；網頁做不到的本地功能，它也能處理。",
    "cards": [
      {
        "tag": "本地功能",
        "title": "不僅是網頁殼",
        "body": "前端直接呼叫 Python、讀寫本地檔案、連接 SQLite，接入 PyPI 及系統能力。網頁能做的事它都能做，網頁做不到的本地功能也能處理。"
      },
      {
        "tag": "生命週期",
        "title": "小應用，可安裝又可升級",
        "body": "每個小應用都有清單、版本號及更新來源；安裝、檢查更新、回滾、資料保留都由管理員處理，不需要重新打包整個基座。"
      },
      {
        "tag": "AI Ready",
        "title": "為 AI 準備的小應用格式",
        "body": "同一套 appchip 格式，既供人使用，也供 AI 建立和管理。",
        "status": "AI 建立通道 · 開發中",
        "statusNote": "Phase 1.5：CLI、範本、Agent Skill、MCP"
      }
    ]
  },
  "paths": {
    "eyebrow": "開始使用",
    "title": "兩條建立路徑",
    "subtitle": "現在可以從網址建立；AI 建立通道正在開發中。",
    "items": [
      {
        "tone": "綠色",
        "status": "現在可用",
        "title": "從網址開始",
        "steps": [
          "貼上網址",
          "自動辨識名稱、描述和圖示",
          "建立並開啟小應用"
        ],
        "action": {
          "label": "看快速開始 →",
          "href": "/zh-hant/getting-started"
        }
      },
      {
        "tone": "琥珀色",
        "status": "Phase 1.5 · 開發中",
        "title": "讓 AI 來做",
        "prompt": "「製作一個本地帳務小工具，使用 SQLite 儲存，可以匯出 CSV。」",
        "flow": [
          "AI 撰寫小應用",
          "校驗",
          "打包",
          "安裝",
          "開啟視窗"
        ],
        "note": "CLI、Agent Skill 與 MCP 正在開發中，完成後會在此處接入。",
        "action": {
          "label": "瞭解 AI 建立通道 →",
          "href": "/zh-hant/ai-create"
        }
      }
    ]
  },
  "usecases": {
    "eyebrow": "使用場景",
    "title": "可以用它做什麼",
    "subtitle": "從個人效率工具到內部系統入口，將網頁和本地能力裝入一個小應用中。",
    "items": [
      {
        "title": "本地資料小工具",
        "body": "帳務記錄、報銷、清單、報表匯出；SQLite、CSV 與資料檔案都保留在本機。"
      },
      {
        "title": "檔案與批次處理",
        "body": "批量重命名、整理、轉換檔案，直接呼叫 Python 處理。"
      },
      {
        "title": "個人知識與筆記",
        "body": "將本地 Markdown 頁面、筆記工具或常用網站包裝起來，關掉再開啟數據仍然有效。"
      },
      {
        "title": "內部工具與資料看板",
        "body": "將內網系統、本地腳本或資料頁面包裝成桌面入口，三平台綠色分發。"
      },
      {
        "title": "舊設備與舊系統",
        "body": "macOS 12 Intel、deepin 23 實測可運行；舊電腦也能有一個本地小應用入口。"
      },
      {
        "title": "Flash 舊內容",
        "body": "基於 Ruffle 的小應用正在評估：播放本地 SWF，不捆綁 Adobe Flash，相容性有限。",
        "experimental": true
      }
    ]
  },
  "compare": {
    "eyebrow": "選型建議",
    "title": "什麼時候適合 / 什麼時候不適合",
    "subtitle": "只要想要最小網頁殼也沒什麼丟臉——合適的工具做合適的事。",
    "rows": [
      {
        "need": "只需要最小網頁外殼，追求最小體積",
        "fit": "Pake / PakePlus"
      },
      {
        "need": "需要多帳號、多空間的 Web 工作台",
        "fit": "WebCatalog 等"
      },
      {
        "need": "需要本地檔案、Python、SQLite 能力",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "需要小應用安裝、更新、回滾",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "想將網頁或 AI 工具變成可管理的桌面應用",
        "fit": "ayiyoyoyo",
        "ours": true
      }
    ],
    "note": "不同工具適合不同需求；以下是快速判斷。",
    "link": {
      "label": "看完整對比：Pake vs ayiyoyoyo →",
      "href": "/zh-hant/compare"
    }
  },
  "download": {
    "eyebrow": "下載與開始",
    "title": "下載 ayiyoyoyo",
    "subtitle": "綠色壓縮包，解壓即用；安裝包與程式碼簽章將在後續版本提供。",
    "platforms": [
      {
        "name": "Windows 10/11 x64",
        "format": "便攜 zip",
        "note": "解壓即用；安裝包將於後續提供"
      },
      {
        "name": "macOS 12+ Intel",
        "format": "tar.gz",
        "note": "已測試 macOS 12.7；.app / DMG 將於後續提供"
      },
      {
        "name": "Linux x86_64",
        "format": "tar.gz",
        "note": "已實測 deepin 23"
      }
    ],
    "primary": {
      "label": "下載最新版",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "查看安裝說明",
      "href": "/zh-hant/getting-started"
    },
    "note": "目前為綠色壓縮包版本，安裝包與程式碼簽章將在後續版本提供。下載頁附 SHA256。",
    "detail": {
      "label": "查看下載頁（平台與驗證）→",
      "href": "/zh-hant/download"
    }
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "常見問題",
    "items": [
      {
        "q": "ayiyoyoyo 同 Pake / Nativefier 有什麼區別？",
        "a": "Pake、Nativefier 主要是將網頁編譯成桌面殼；ayiyoyoyo 除了包裝網頁，還能讓小應用程式呼叫本地檔案、Python 和 SQLite，並管理系統安裝、更新和回滾。只需要最小的網頁殼時，Pake / PakePlus 更合適；需要本地能力與長期管理時選 ayiyoyoyo。"
      },
      {
        "q": "一定要會寫程式嗎？",
        "a": "不一定。DevKit 可以從網址建立小應用，管理器可以安裝、更新、編輯屬性；若要使用本地 Python、檔案等進階能力，或讓 AI 代寫時可以再寫程式。"
      },
      {
        "q": "小應用的資料保存在哪裡？",
        "a": "儲存在應用程式目錄下的資料目錄裡，關閉後重新開啟仍會保留；升級小應用程式時保留資料，遷移或備份只需複製目錄。"
      },
      {
        "q": "支援哪些系統？",
        "a": "目前支援 Windows 10/11 x64、macOS Intel、Linux x86_64；已在 macOS 12.7 Intel 和 deepin 23 測試。ARM64 暫未正式支援。"
      },
      {
        "q": "AI 創建何時可以使用？",
        "a": "正在 Phase 1.5 開發中，計畫提供指令列、範本、Agent Skill 和 MCP；完成後會在首頁開放入口並附實際演示。"
      }
    ]
  },
  "closing": {
    "title": "把下一個網頁或小工具，變成你桌面上的小應用。",
    "primary": {
      "label": "下載 ayiyoyoyo",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "閱讀檔案",
      "href": "/zh-hant/getting-started"
    },
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/Chanix/ayiyoyoyo"
      },
      {
        "label": "下載儲存庫",
        "href": "https://github.com/Chanix/ayiyoyoyo-release"
      },
      {
        "label": "給 AI 的說明書：llms.txt",
        "href": "/llms.txt"
      }
    ]
  }
}
