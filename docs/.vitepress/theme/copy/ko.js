// Generated from zh.js and reviewed
export default {
  "hero": {
    "eyebrow": "로컬 미니 앱 기반 · Local-first appchip runtime",
    "title": "웹페이지와 AI 툴을 작동 가능한 데스크톱 미니 앱으로 변환",
    "titleLines": [
      "웹페이지와 AI 툴을,",
      "작동 가능한 데스크톱 미니 앱으로 변환"
    ],
    "subtitle": "ayiyoyoyo는 웹페이지와 AI 생성된 소형 도구를 진정한 데스크톱 애플리케이션으로 만들어 줍니다: 로컬 파일을 읽고 쓸 수 있고, SQLite에 연결하며, 시스템 기능을 호출할 수 있습니다; 설치하고 업그레이드할 수 있으며, 데이터는 사용자의 컴퓨터에 남습니다.",
    "primary": {
      "label": "ayiyoyoyo 다운로드",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "URL에서 만들기",
      "href": "/ko/getting-started"
    },
    "trust": [
      "MIT 오픈소스",
      "Windows / macOS / Linux",
      "설치 불필요, 휴대용",
      "19개 로컬 JSAPI"
    ],
    "preview": {
      "title": "미니 앱 관리자",
      "status": "v26.12.27 · 13개 공식 미니 앱",
      "categories": [
        "전체 13개",
        "고정 2",
        "AI 1",
        "읽기 3",
        "음향 2",
        "도구 5"
      ],
      "apps": [
        {
          "name": "위챗 책",
          "icon": "/home-icons/weread.png"
        },
        {
          "name": "지후",
          "icon": "/home-icons/zhihu.png"
        },
        {
          "name": "허손수",
          "icon": "/home-icons/xiaohongshu.png"
        },
        {
          "name": "유튜브",
          "icon": "/home-icons/youtube.png"
        },
        {
          "name": "유튜브 뮤직",
          "icon": "/home-icons/youtube-music.png"
        },
        {
          "name": "디펜시",
          "icon": "/home-icons/deepseek.png"
        },
        {
          "name": "엑스클레이드라우",
          "icon": "/home-icons/excalidraw.png"
        },
        {
          "name": "플로모",
          "icon": "/home-icons/flomo.png"
        },
        {
          "name": "IT 도구",
          "icon": "/home-icons/ittools.png"
        },
        {
          "name": "온라인 문서",
          "icon": "/home-icons/doc.png"
        },
        {
          "name": "DevKit",
          "icon": "/home-icons/devkit.png"
        },
        {
          "name": "업데이터",
          "icon": "/home-icons/updater.png"
        }
      ],
      "search": "미니 앱 검색…",
      "add": "＋ 추가",
      "footer": "로컬 데이터 · 휴대용"
    }
  },
  "why": {
    "eyebrow": "웹 케이싱이 아닌 것",
    "title": "왜 또 다른 웹 래퍼가 아닐까요?",
    "subtitle": "웹은 할 수 있는 모든 것을 할 수 있고, 웹이 할 수 없는 로컬 작업도 할 수 있습니다.",
    "cards": [
      {
        "tag": "로컬 기능",
        "title": "웹 케이싱만이 아닌 것",
        "body": "프론트엔드는 로컬 기능을 직접 호출합니다: 파일을 읽고 쓰고, SQLite에 연결하며, 하위 프로세스를 실행하고, 시스템 인터페이스를 호출할 수 있습니다. 웹페이지가 할 수 있는 모든 것을 할 수 있고, 웹페이지가 할 수 없는 로컬 작업도 처리할 수 있습니다."
      },
      {
        "tag": "라이프사이클",
        "title": "미니 앱은 설치 가능하고 업그레이드 가능합니다",
        "body": "각 미니 앱에는 목록, 버전 번호, 업데이트 소스가 있으며; 설치, 업데이트 확인, 롤백, 데이터 보존은 모두 관리자를 통해 이루어지며, 전체 베이스를 다시 패키징할 필요가 없습니다."
      },
      {
        "tag": "AI Ready",
        "title": "AI를 위한 미니 앱 형식",
        "body": "동일한 appchip 형식을 사용하여 사람에게 제공할 뿐만 아니라 AI도 생성하고 관리할 수 있습니다.",
        "status": "AI 생성 채널 · 개발 중",
        "statusNote": "Phase 1.5: CLI, 템플릿, Agent Skill, MCP"
      }
    ]
  },
  "paths": {
    "eyebrow": "사용 시작",
    "title": "두 가지 생성 경로",
    "subtitle": "이제 웹 주소에서 생성할 수 있습니다; AI 생성 채널은 개발 중입니다.",
    "items": [
      {
        "tone": "green",
        "status": "이제 사용 가능",
        "title": "웹 주소에서 시작",
        "steps": [
          "웹 주소 붙여넣기",
          "이름, 설명, 아이콘 자동 인식",
          "미니 앱 생성 및 열기"
        ],
        "action": {
          "label": "빠른 시작 보기 →",
          "href": "/ko/getting-started"
        }
      },
      {
        "tone": "amber",
        "status": "Phase 1.5 · 개발 중",
        "title": "AI를 이용하세요",
        "prompt": "\"로컬 결제 기록 도구를 만들어서 SQLite로 저장하고 CSV로 내보낼 수 있어.\"",
        "flow": [
          "AI로 만든 소앱",
          "검증",
          "패키징",
          "설치",
          "창 열기"
        ],
        "note": "CLI, Agent Skill 및 MCP는 개발 중이며 완료되면 여기에 연동될 예정이다.",
        "action": {
          "label": "AI 생성 채널 알아보기 →",
          "href": "/ko/ai-create"
        }
      }
    ]
  },
  "usecases": {
    "eyebrow": "사용 시나리오",
    "title": "이것으로 무엇을 할 수 있을까",
    "subtitle": "개인 효율 도구에서 내부 시스템 입구까지, 웹 페이지와 로컬 기능을 소앱에 담아냅니다.",
    "items": [
      {
        "title": "로컬 데이터 도구",
        "body": "결제, 비용 청구, 목록, 보고서 내보내기; SQLite, CSV 및 데이터 파일은 모두 본체에 유지됩니다."
      },
      {
        "title": "파일 및 작업 집합",
        "body": "파일을 일괄 이름 변경하고 정리하며 변환하고, 로컬 파일과 데이터를 직접 조작할 수 있습니다."
      },
      {
        "title": "개인 지식 및 노트",
        "body": "로컬 Markdown 페이지, 노트 툴 또는 자주 이용하는 웹사이트를 패키징해 두면, 종료 후 다시 열어도 데이터는 그대로 유지된다."
      },
      {
        "title": "내부 도구 및 데이터 대시보드",
        "body": "내부 네트워크 시스템, 로컬 스크립트 또는 데이터 페이지를 데스크톱 액세스로 패키징해 세 플랫폼에서 녹색 배포한다."
      },
      {
        "title": "구형 장비 및 구형 시스템",
        "body": "macOS 12 Intel, deepin 23은 실측 테스트에서 실행 가능; 구형 컴퓨터에도 로컬 미니 앱 액세스를 제공할 수 있다."
      },
      {
        "title": "Flash 기존 콘텐츠",
        "body": "Ruffle 기반 미니 앱을 평가 중: 로컬 SWF 재생, Adobe Flash를 포함하지 않음, 호환성은 제한적이다.",
        "experimental": true
      }
    ]
  },
  "compare": {
    "eyebrow": "선택 권장 사항",
    "title": "언제 적합한지 / 언제 부적합한지",
    "subtitle": "최소 웹 케이싱만 원할 뿐이라도 부끄러워할 필요 없다——적합한 도구로 적합한 일을 한다.",
    "rows": [
      {
        "need": "최소한의 웹페이지 케이싱만 필요하고 최소 크기 추구",
        "fit": "Pake / PakePlus"
      },
      {
        "need": "여러 계정, 여러 공간이 필요한 웹 작업대",
        "fit": "WebCatalog 등"
      },
      {
        "need": "로컬 파일, SQLite 등 로컬 기능이 필요합니다",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "미니 앱 설치, 업데이트, 롤백 필요",
        "fit": "ayiyoyoyo",
        "ours": true
      },
      {
        "need": "웹 페이지 또는 AI 도구를 관리 가능한 데스크톱 애플리케이션으로 변환하고 싶음",
        "fit": "ayiyoyoyo",
        "ours": true
      }
    ],
    "note": "각기 다른 도구는 각기 다른 요구에 적합하다; 아래는 빠른 판단 기준이다.",
    "link": {
      "label": "전체 비교 보기: Pake vs ayiyoyoyo →",
      "href": "/ko/compare"
    }
  },
  "download": {
    "eyebrow": "다운로드 및 시작",
    "title": "ayiyoyoyo 다운로드",
    "subtitle": "녹색 압축 파일, 압축 해제 즉시 사용 가능; 설치 패키지와 코드 서명은 후속 버전에서 제공될 예정입니다.",
    "platforms": [
      {
        "name": "Windows 10/11 x64",
        "format": "휴대용 zip",
        "note": "압축 해제 즉시 사용 가능; 설치 패키지는 후속 제공"
      },
      {
        "name": "macOS 12+ Intel",
        "format": "tar.gz",
        "note": "macOS 12.7에서 이미 테스트 완료됨; .app / DMG는 후속 제공"
      },
      {
        "name": "Linux x86_64",
        "format": "tar.gz",
        "note": "deepin 23에서 테스트 완료됨"
      }
    ],
    "primary": {
      "label": "최신 버전 다운로드",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "설치 안내 확인",
      "href": "/ko/getting-started"
    },
    "note": "현재는 녹색 압축 파일 버전이며, 설치 패키지와 코드 서명은 후속 버전에서 제공될 예정입니다. 다운로드 페이지에는 SHA256이 첨부되어 있습니다.",
    "detail": {
      "label": "다운로드 페이지 확인 (플랫폼 및 검증) →",
      "href": "/ko/download"
    }
  },
  "faq": {
    "eyebrow": "FAQ",
    "title": "자주 묻는 질문",
    "items": [
      {
        "q": "ayiyoyoyo와 Pake / Nativefier의 차이점은 무엇인가요?",
        "a": "Pake와 Nativefier는 주로 웹페이지를 데스크톱 셸로 컴파일하는 역할을 합니다; ayiyoyoyo는 웹페이지를 포장하는 것 외에도 소형 애플리케이션이 로컬 파일을 읽고 쓰고, SQLite에 연결하며, 시스템 설치, 업데이트 및 롤백 관리를 관리하도록 해 줍니다. 최소한의 웹페이스 셸만 필요할 때는 Pake / PakePlus가 더 적합하고, 로컬 기능과 장기 관리가 필요할 때는 ayiyoyoyo를 선택하세요."
      },
      {
        "q": "코드 작성 능력이 반드시 필요한가요?",
        "a": "반드시 그런 것은 아니다. DevKit은 웹 주소에서 미니 앱을 생성할 수 있으며, 관리자는 설치, 업데이트, 속성 편집을 할 수 있다; 로컬 파일, 데이터베이스 등 고급 기능을 사용하거나 AI가 작성을 대신할 때는 다시 코드를 작성해야 한다."
      },
      {
        "q": "소프트웨어 데이터는 어디에 저장되나요?",
        "a": "애플리케이션 디렉터리 내의 데이터 디렉터리에 저장되며, 종료 후 재시작해도 데이터는 유지됩니다; 소프트웨어 업그레이드 시 데이터는 보존되며, 이전 또는 백업은 디렉터리를 복사하기만 하면 됩니다."
      },
      {
        "q": "어떤 시스템을 지원하나요?",
        "a": "현재 Windows 10/11 x64, macOS Intel, Linux x86_64를 지원합니다; macOS 12.7 Intel 및 deepin 23에서 이미 테스트 완료되었습니다. ARM64는 아직 공식 지원되지 않습니다."
      },
      {
        "q": "AI 생성은 언제 사용할 수 있나요?",
        "a": "Phase 1.5 개발 중이며, 명령줄, 템플릿, Agent Skill 및 MCP를 제공할 계획입니다; 완료 후 홈페이지에 접속 경로를 열어 실제 데모를 함께 제공할 예정입니다."
      }
    ]
  },
  "closing": {
    "title": "다음 웹페이지 또는 소프트웨어 도구를 데스크톱에 있는 미니 앱으로 변환합니다.",
    "primary": {
      "label": "ayiyoyoyo 다운로드",
      "href": "https://github.com/Chanix/ayiyoyoyo-release/releases/latest"
    },
    "secondary": {
      "label": "문서 읽기",
      "href": "/ko/getting-started"
    },
    "links": [
      {
        "label": "GitHub",
        "href": "https://github.com/Chanix/ayiyoyoyo"
      },
      {
        "label": "저장소 다운로드",
        "href": "https://github.com/Chanix/ayiyoyoyo-release"
      },
      {
        "label": "AI 설명서: llms.txt",
        "href": "/llms.txt"
      }
    ]
  }
}
