---
layout: doc
title: "파일 및 디렉터리"
description: "ayiyoyoyo의 최상위 디렉터리, bin 실행 파일 및 미니 앱 데이터 디렉터리에 대한 설명."
---

# 파일 및 디렉터리 {#dirs-and-files}

ayiyoyoyo는 녹색 소프트웨어이며, 모든 파일은 같은 디렉터리에 있습니다. 대략적인 구조는 다음과 같습니다:

```text
ayiyoyoyo/                top-level directory (name can be anything)
    ├─ ayiyoyoyo.exe      Windows launcher (double-click this)
    ├─ ayiyoyoyo.desktop  Linux launcher entry
    ├─ ayiyoyoyo.icns     macOS icon
    ├─ ayiyoyoyo.png      fallback icon (Linux/other)
    ├─ bin/               runtime binaries and metadata
    │   ├─ ayiyoyoyo.exe  Windows runtime (single Rust exe, includes debug mode)
    │   ├─ ayiyoyoyo      Linux/macOS launcher script
    │   ├─ ayiyoyoyo.bin  Linux/macOS runtime (single Rust exe, includes debug mode)
    │   ├─ version.json   version and platform info
    │   └─ LICENSE / THIRD_PARTY_NOTICES.txt  license and third-party notices
    └─ appdata/           runtime data
        ├─ appchips/      installed mini-apps
        ├─ data/          mini-app data
        └─ wvdata/        per-app WebView data
```

최상위 디렉터리는 `C:\ayiyoyoyo`와 같은 임의의 위치에 둘 수 있습니다. 문서에서는 이 최상위 디렉터리를 `ayiyoyoyo/`로 지칭합니다.

::: tip 26.12.31부터 기본적으로 미니 앱을 사전 설치하지 않으며, `appchips/`는 처음에 비어 있고 사용자가 설치하거나 만든 미니 앱만 표시됩니다.
:::

::: tip 인스턴트 런너
Windows의 최상위 `ayiyoyoyo.exe`는 매우 작은 인스턴트 런너로, 작업 디렉터리를 최상위 디렉터리로 설정한 뒤 `bin/`에 있는 메인 프로그램을 실행합니다.

Linux / macOS의 `bin/ayiyoyoyo`는 시작 스크립트이며 실제 런타임은 `bin/ayiyoyoyo.bin`입니다. `bin/`의 런타임 파일을 올바르게 찾도록 최상위 디렉터리나 스크립트에서 실행하십시오.
:::

## ayiyoyoyo/bin/

런타임 본체와 메타데이터를 저장합니다. 베이스 업그레이드 시 `bin/`을 갱신합니다(업데이터가 먼저 다운로드·검증하며 실패하면 롤백합니다).

ayiyoyoyo는 단일 런타임 진입점(Rust 단일 exe)을 가집니다:

- 일반 모드: `ayiyoyoyo` / `ayiyoyoyo.exe`를 직접 실행
- 디버그 모드: `--debug`를 추가하면 디버그 로그, DevTools, 기본 컨텍스트 메뉴, 디버그 단축키가 활성화됨
- Windows 런타임은 `bin/ayiyoyoyo.exe`, Linux/macOS는 `bin/ayiyoyoyo` 시작 스크립트 + `bin/ayiyoyoyo.bin`

### ayiyoyoyo/bin/version.json

현재 베이스 버전, 플랫폼, 빌드 지문 runtime_id 등의 정보로 시작 및 업데이트 시 읽습니다. `bin/`에는 `LICENSE`, `THIRD_PARTY_NOTICES.txt` 등 라이선스 및 제3자 고지 파일도 포함됩니다.

## ayiyoyoyo/appdata/

모든 실행 중 데이터를 저장합니다.

### ayiyoyoyo/appdata/appchips/

설치된 모든 미니 앱을 저장하며, 각 미니 앱은 하나의 하위 디렉터리로, 디렉터리 이름이 바로 미니 앱의 식별자(appchip id)입니다.

```text
appchips/
    ├─ <appchip-id-1>/      自己安装或新建的小应用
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

