---
layout: doc
title: "ayiyoyoyo 다운로드"
description: "ayiyoyoyo 최신 버전 다운로드: Windows, macOS, Linux 세 플랫폼용 녹색 압축 파일로, SHA256 검증 및 시스템 요구사항이 포함됨."
---

# ayiyoyoyo 다운로드 {#download}

ayiyoyoyo의 모든 버전은 GitHub Releases에 배포되며, 현재는 녹색 압축 파일(압축 해제 후 바로 사용 가능)을 제공함.

**최신 버전 다운로드:** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## 플랫폼 선택

| 플랫폼 | 다운로드 파일 | 시스템 요구사항 | 상태 |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 이상 + WebView2 | 인증됨 (Windows 11) |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 이상 Intel | 인증됨 (macOS 12.7) |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | 인증됨 (deepin 23) |
| Windows / Linux / macOS ARM64 | — | — | 아직 공식 지원되지 않음 |

> 현재는 서명되지 않은 미리보기 압축 파일로 배포되어 있으며, Windows 설치 프로그램, macOS `.app` / DMG, Linux `.deb`는 아직 제공되지 않습니다. 이들은 후속 버전에서 추가될 예정입니다.

## 다운로드 후

1. 해당 플랫폼의 압축 파일과 동명의 `.sha256` 파일을 다운로드하세요;
2. SHA256 검증 (선택 사항이지만 권장):
   - Windows: `certutil -hashfile <文件名> SHA256`
   - Linux: `sha256sum <文件名>`
   - macOS: `shasum -a 256 <文件名>`
3. `C:\ayiyoyoyo` 또는 `/home/user/ayiyoyoyo` 같은 임의의 디렉터리로 압축 해제;
4. 실행:
   - Windows: 최상위 `ayiyoyoyo.exe`를 두 번 클릭
   - Linux: `ayiyoyoyo.desktop`를 두 번 클릭 또는 `bin/ayiyoyoyo`를 실행
   - macOS: `bin/ayiyoyoyo`를 실행

자세한 단계와 시스템 요구 사항은 [빠른 시작](/ko/getting-started)을 참조하십시오.

## 업그레이드 및 롤백

- **미니 앱 업그레이드**: 미니 앱 관리자에서 미니 앱을 우클릭 → "업데이트 확인", 프로그램 파일만 교체하고 사용자 데이터는 유지합니다.
- **베이스 업그레이드**: 미니 앱 관리자에서 설정 → 정보 → 업데이트 확인을 열고, 안내에 따라 베이스 업그레이드를 클릭합니다(단일 payload 검증, 이전 버전 보존, 롤백 지원). 수동으로 교체할 때는 ayiyoyoyo를 종료하고 `appdata/`를 백업한 뒤 프로그램 파일/디렉터리만 교체하며 `appdata/`는 삭제하지 마십시오.
- **베이스 롤백**: Windows는 최상위 `ayiyoyoyo.exe --rollback`, Linux/macOS는 `bin/ayiyoyoyo --rollback`을 실행하여 `last-good-version.txt`에 기록된 버전 또는 이전 사용 가능 버전(구 `bin/` 포함)으로 되돌립니다.
- 일괄 업데이트는 관리자 설정 → 미니 앱에서 진행합니다. 개별 미니 앱은 우클릭 → 더보기... → 업데이트 확인으로 업데이트할 수 있습니다.

## 버전 및 검증

- GitHub 릴리스 페이지에는 각 플랫폼의 전체 패키지, 업데이트 콘텐츠, `sha256` 및 릴리스 노트가 나열됩니다.
- 검증 파일 내용은 해당 파일의 SHA-256(64비트 16진수 소문자)입니다.
- 다운로드 중단되거나 검증이 일치하지 않으면 다시 다운로드하십시오. 압축을 풀어 실행하려고 하지 마십시오.

## 구버전

GitHub Releases의 태그 목록에서 이전 버전을 찾을 수 있습니다:

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## 관련 링크

- [빠른 시작](/ko/getting-started)
- [선정 및 비교](/ko/compare)
- [자주 묻는 질문](/ko/faq)
- [프로젝트 소스 코드(문서 및 사이트)](https://github.com/Chanix/ayiyoyoyo)

