// Generated from zh.js and reviewed
export default {
  "hero": {
    "eyebrow": "Local-first appchip runtime",
    "title": "Turn web pages and AI tools into capable desktop mini-applications",
    "titleLines": [
      "Turn web pages and AI tools,",
      "into capable desktop mini-applications"
    ],
    "subtitle": "ayiyoyoyo Turns web pages and AI-generated mini-tools into real desktop applications: capable of reading and writing local files, connecting to SQLite, invoking system capabilities; able to install and upgrade, with data retained on your own computer.",
    "primary": {
      "label": "Download ayiyoyoyo",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "Create from URL",
      "href": "/en/getting-started"
    },
    "trust": [
      "MIT open source",
      "Windows / macOS / Linux",
      "Portable, no install",
      "19 groups of local JSAPI"
    ],
    "preview": {
      "title": "Mini-app Manager",
      "status": "v26.12.27 · 13 official mini-applications",
      "categories": [
        "All 13",
        "Fixed 2",
        "AI 1",
        "Reading 3",
        "Audio & Video 2",
        "Tools 5"
      ],
      "apps": [
        {
          "name": "WeChat Reading",
          "icon": "/home-icons/weread.png"
        },
        {
          "name": "Zhihu",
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
          "name": "IT Tools",
          "icon": "/home-icons/ittools.png"
        },
        {
          "name": "Online Docs",
          "icon": "/home-icons/doc.png"
        },
        {
          "name": "DevKit",
          "icon": "/home-icons/devkit.png"
        },
        {
          "name": "Updater",
          "icon": "/home-icons/updater.png"
        }
      ],
      "search": "Search mini-apps…",
      "add": "＋ Add",
      "footer": "Local data · Portable"
    }
  },
  "why": {
    "eyebrow": "Not just a web shell",
    "title": "Why not just another web shell?",
    "subtitle": "It can do everything a web page can; it can handle local tasks that web pages cannot.",
    "cards": [
      {
        "tag": "Local capabilities",
        "title": "Not just a web shell",
        "body": "Frontend directly invokes local capabilities: reading and writing files, connecting to SQLite, executing child processes, calling system interfaces. The web page can do everything it can, and handle local tasks that the web page cannot."
      },
      {
        "tag": "Lifecycle",
        "title": "Mini-apps, installable and upgradable",
        "body": "Every mini-app has a manifest, version number, and update source; installation, checking for updates, rollback, and data retention are handled by the manager, without the need to repackage the entire base."
      },
      {
        "tag": "AI Ready",
        "title": "Mini-app format ready for AI",
        "body": "The same appchip format, used both for human interaction and for creating and managing AI.",
        "status": "AI Creation Channel · In Development",
        "statusNote": "Phase 1.5: CLI, Templates, Agent Skill, MCP"
      }
    ]
  },
  "paths": {
    "eyebrow": "Start using",
    "title": "Two creation paths",
    "subtitle": "Now you can create from a URL; the AI creation channel is in development.",
    "items": [
      {
        "tone": "green",
        "status": "Now available",
        "title": "Start from a URL",
        "steps": [
          "Paste a URL",
          "Automatically recognizes name, description, and icon",
          "Create and open the mini-app"
        ],
        "action": {
          "label": "See Quick Start →",
          "href": "/en/getting-started"
        }
      },
      {
        "tone": "amber",
        "status": "Phase 1.5 · In development",
        "title": "Let AI do it",
        "prompt": "\"Create a local budgeting mini-app, saved with SQLite, capable of exporting CSV.\"",
        "flow": [
          "AI writes mini-apps",
          "Validation",
          "Packaging",
          "Installation",
          "Open window"
        ],
        "note": "CLI, Agent Skill, and MCP are in development; they will be integrated here once completed.",
        "action": {
          "label": "Learn about the AI creation channel →",
          "href": "/en/ai-create"
        }
      }
    ]
  },
  "usecases": {
    "eyebrow": "Use cases",
    "title": "What can you do with it",
    "subtitle": "From personal efficiency tools to internal system entry points, embed web and local capabilities into a mini-app.",
    "items": [
      {
        "title": "Local data mini-tool",
        "body": "Budgeting, expense reimbursement, lists, report exports; SQLite, CSV, and data files all remain on the local machine."
      },
      {
        "title": "Files and batch processing",
        "body": "Batch rename, organize, convert files—directly manipulate local files and data."
      },
      {
        "title": "Personal Knowledge and Notes",
        "body": "Package local Markdown pages, note tools, or frequently visited websites; data remains even after closing and restarting."
      },
      {
        "title": "Internal Tools and Data Dashboards",
        "body": "Wrap internal systems, local scripts, or data pages into desktop entry points—green distribution across three platforms."
      },
      {
        "title": "Old Devices and Old Systems",
        "body": "macOS 12 Intel, deepin 23 tested and runnable; old computers can also have a local mini-app entry point."
      },
      {
        "title": "Legacy Flash Content",
        "body": "Mini-apps based on Ruffle are being evaluated: play local SWF files without bundling Adobe Flash—limited compatibility.",
        "experimental": true
      }
    ]
  },
  "compare": {
    "eyebrow": "Selection Recommendations",
    "title": "When it's suitable / when it's not suitable",
    "subtitle": "It's not embarrassing to just want the smallest web shell—use the right tool for the right task.",
    "rows": [
      {
        "need": "Only need a minimal web shell, aiming for minimum size",
        "fit": "Pake / PakePlus"
      },
      {
        "need": "Web workspace requiring multiple accounts and spaces",
        "fit": "WebCatalog, etc."
      },
      {
        "need": "Requires local capabilities such as local files and SQLite",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "Requires mini-app installation, updates, rollback",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "Want to turn web pages or AI tools into manageable desktop apps",
        "fit": "ayiyoyoyo",
        "ours": true
      }
    ],
    "note": "Different tools suit different needs; here's a quick guide for judgment.",
    "link": {
      "label": "See the full comparison: Pake vs ayiyoyoyo →",
      "href": "/en/compare"
    }
  },
  "download": {
    "eyebrow": "Download and Start",
    "title": "Download ayiyoyoyo",
    "subtitle": "Green compressed package, ready to use after extraction; installation packages and code signing will be provided in subsequent versions.",
    "platforms": [
      {
        "name": "Windows 10/11 x64",
        "format": "Portable zip",
        "note": "Ready to use after extraction; installation packages will be provided later"
      },
      {
        "name": "macOS 12+ Intel",
        "format": "tar.gz",
        "note": "Tested on macOS 12.7; .app / DMG will be provided later"
      },
      {
        "name": "Linux x86_64",
        "format": "tar.gz",
        "note": "deepin 23 has been tested"
      }
    ],
    "primary": {
      "label": "Download the latest version",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "View installation instructions",
      "href": "/en/getting-started"
    },
    "note": "Currently in green compressed package version; installation packages and code signing will be provided in subsequent versions. The download page includes SHA256.",
    "detail": {
      "label": "View download page (platform and verification) →",
      "href": "/en/download"
    }
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "Common Questions",
    "items": [
      {
        "q": "What's the difference between ayiyoyoyo and Pake / Nativefier?",
        "a": "Pake and Nativefier primarily compile web pages into desktop shells; ayiyoyoyo, in addition to wrapping web pages, also enables mini-applications to read and write local files, connect to SQLite, and manage system installations, updates, and rollbacks. When you need only the minimal web shell, Pake / PakePlus is more suitable; when you require local capabilities and long-term management, choose ayiyoyoyo."
      },
      {
        "q": "Do I have to know how to code?",
        "a": "Not necessarily. DevKit can create mini-apps from URLs, and the manager can install, update, and edit attributes; to use advanced capabilities such as local files and databases, or let AI write code, you can then write additional code."
      },
      {
        "q": "Where are mini-apps' data stored?",
        "a": "Data directories are saved in the application directory; they remain even after closing and restarting; when upgrading a mini-app, data is preserved; for migration or backup, you only need to copy the directory."
      },
      {
        "q": "Which systems are supported?",
        "a": "Currently supports Windows 10/11 x64, macOS Intel, Linux x86_64; tested on macOS 12.7 Intel and deepin 23. ARM64 is not officially supported yet."
      },
      {
        "q": "When can AI Creation be used?",
        "a": "Currently in Phase 1.5 development; plans to provide command-line, templates, Agent Skills, and MCP; once completed, an entry point will be opened on the homepage with real demos."
      }
    ]
  },
  "closing": {
    "title": "Convert the next web page or small tool into a mini-app on your desktop.",
    "primary": {
      "label": "Download ayiyoyoyo",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "Read documentation",
      "href": "/en/getting-started"
    },
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/Chanix/ayiyoyoyo"
      },
      {
        "label": "Download repository",
        "href": "https://github.com/Chanix/ayiyoyoyo-release"
      },
      {
        "label": "Instructions for AI: llms.txt",
        "href": "/llms.txt"
      }
    ]
  }
}
