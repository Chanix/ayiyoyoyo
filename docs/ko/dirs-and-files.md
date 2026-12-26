---
layout: doc
title: "파일 및 디렉터리"
description: "ayiyoyoyo의 최상위 디렉터리, bin 실행 파일 및 미니 앱 데이터 디렉터리에 대한 설명."
---

# 파일 및 디렉터리 {#dirs-and-files}

ayiyoyoyo는 녹색 소프트웨어이며, 모든 파일은 같은 디렉터리에 있습니다. 대략적인 구조는 다음과 같습니다:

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

최상위 디렉터리는 `C:\ayiyoyoyo`와 같은 임의의 위치에 둘 수 있습니다. 문서에서는 이 최상위 디렉터리를 `ayiyoyoyo/`로 지칭합니다.

::: tip 인스턴트 런너
Windows의 최상위 `ayiyoyoyo.exe`는 매우 작은 인스턴트 런너로, 작업 디렉터리를 최상위 디렉터리로 설정한 뒤 `bin/`에 있는 메인 프로그램을 실행합니다.

Linux / macOS의 `bin/ayiyoyoyo`는 시작 스크립트이며, 실제 메인 프로그램은 `bin/ayiyoyoyo.bin`입니다; `bin/locales/`와 `bin/assets/`를 올바르게 찾기 위해 최상위 디렉터리나 스크립트에서 실행하십시오.
:::

## ayiyoyoyo/bin/

프로그램 본체와 실행 시 지원 파일을 저장합니다. 베이스 업그레이드 시 `bin/`를 교체하면 됩니다(업데이터는 먼저 검증을 다운로드하고, 실패하면 롤백됩니다).

ayiyoyoyo에는 두 가지 실행 가능한 진입점이 있습니다: **ayiyoyoyo**와 **ayiyoyoyoKit**(= ayiyoyoyo + 디버깅 도구).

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

두 가지의 기능 특성은 동일하며, ayiyoyoyoKit에는 몇 가지 디버깅 도구가 추가되었습니다:

- 터미널 창에서 실행 로그, 오류 메시지 등 하위 레벨 디버깅 정보를 표시합니다;
- 브라우저 개발자 도구(DevTools)를 열 수 있습니다;
- 미니 앱 메인 창에서 우클릭하면 상세 메뉴가 열립니다;
- 브라우저의 단축키를 지원하며, 예를 들어 Ctrl + 이전 페이지/다음 페이지입니다.

### ayiyoyoyo/bin/assets/

창 아이콘과 트레이 아이콘을 위한 보조 자원:

```text
assets/
    ├─ ayiyoyoyo.ico     Windows 图标（窗口 + 托盘兜底）
    └─ ayiyoyoyo.png     其他平台的图标
```

미니 앱 자체에 아이콘이 없을 때, 트레이 아이콘은 여기의 보조 아이콘을 사용합니다. **이 디렉터리를 삭제하지 마세요.**

### ayiyoyoyo/bin/locales/

인터페이스 내장 문구 언어 팩, `en.json`(영문 보조 아이콘, 릴리스 패키지에는 포함되지 않음)와 `zh_hans.json`(간체 중국어). 프로그램 시작 시 **작업 디렉터리**를 통해 `locales/`를 찾습니다. 따라서 `bin/`에 있는 메인 프로그램을 따로 복사해 실행하지 마세요. 그렇지 않으면 인터페이스 문구가 모두 영문으로 돌아갑니다.

### ayiyoyoyo/bin/version.json

현재 베이스 버전 및 빌드 정보, 시작 및 업데이트 시 읽어들입니다.

## ayiyoyoyo/appdata/

모든 실행 중 데이터를 저장합니다.

### ayiyoyoyo/appdata/appchips/

설치된 모든 미니 앱을 저장하며, 각 미니 앱은 하나의 하위 디렉터리로, 디렉터리 이름이 바로 미니 앱의 식별자(appchip id)입니다.

```text
appchips/
    ├─ ayiyoyoyo-devkit/    预装：开发者工具（DevKit）
    ├─ ayiyoyoyo-doc/       预装：文档入口
    ├─ <appchip-id-1>/      自己装的或预装的
    ├─ <appchip-id-2>/
    └─ ...
```

::: tip 기본 미니 앱은 이 디렉터리에 없습니다.
「미니 앱 관리자」(`__default__`)는 프로그램에 컴파일된 내장 미니 앱이며, **`appchips/` 아래**에는 디렉터리가 생성되지 않습니다. 당신은 `data/__default__/`와 `wvdata/__default__/`만 볼 수 있을 것이며, 그것들은 그 데이터와 캐시입니다.
:::

### ayiyoyoyo/appdata/data/

각 미니 앱의 데이터를 저장하며, 각 미니 앱은 하나의 하위 디렉터리입니다.

```text
data/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

### ayiyoyoyo/appdata/wvdata/

각 미니 앱의 웹뷰 데이터(캐시, 쿠키, localStorage 등)를 저장하며, 각 미니 앱은 하나의 하위 디렉터리로 구성됨.

```text
wvdata/
    ├─ <appchip-id-1>/
    ├─ <appchip-id-2>/
    └─ ...
```

## 마이그레이션, 백업 및 정리

- 백업/마이그레이션: ayiyoyoyo를 종료한 후 전체 상위 디렉터리를 복사하면 됨;
- 미니 앱 제거: 해당 `appchips/<id>`, `data/<id>`, `wvdata/<id>`을 삭제함;
- 완전 제거: 전체 상위 디렉터리를 삭제하며 레지스트리에는 기록하지 않고 시스템 쓰레기는 남기지 않음.

