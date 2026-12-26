---
layout: doc
---

# 디버깅 방법 {#debugging}

ayiyoyoyo는 웹 개발과 일치하는 디버깅 경험을 제공합니다.

## 디버깅 모드

디버깅 기능은 **ayiyoyoyoKit.exe**에서만 사용 가능합니다. `ayiyoyoyo.exe`로 시작하면 생산 모드이며, 디버깅 도구는 제공되지 않습니다.

ayiyoyoyoKit으로 미니 앱을 시작하면 자동으로 열립니다:

- 실행 로그와 오류 메시지를 표시하는 터미널 창
- 브라우저 개발자 도구 (DevTools)

## 터미널 창

터미널 창에는 ayiyoyoyo의 아래쪽 디버깅 정보가 표시됩니다.

## DevTools

DevTools는 프론트엔드 코드를 디버깅하는 주요 도구이며, Chrome의 개발자 도구와 동일합니다.

### 실행 방법

- **자동 실행**: ayiyoyoyoKit로 시작할 때
- **수동 실행**: ayiyoyoyoKit로 미니 앱을 실행한 후, 페이지에서 우클릭하여 '검사'를 선택

### 자주 사용하는 기능

- **Console**: `console.log`를 확인하고 JS를 실행
- **Elements**: DOM을 확인 및 수정
- **Network**: 네트워크 요청을 확인
- **Sources**: 디버그 포인트

더 많은 팁은 [Chrome DevTools 문서](https://developer.chrome.com/docs/devtools?hl=zh-cn)를 참조하십시오.

## 새로고침 및 재시작

- **페이지 새로고침**: 페이지에서 우클릭 후 '새로고침'을 선택하세요.
- **미니 앱 다시 시작**: `appchip.json`를 수정하거나 대규모 코드 변경을 한 뒤, 창을 닫고 다시 시작하세요.

