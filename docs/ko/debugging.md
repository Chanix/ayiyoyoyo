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

## 원격 디버깅

`appchip.json`에서 `wv_remote_debugging_port`를 설정하면 원격 디버깅 포트를 열 수 있습니다:

```json
{
  "wv_remote_debugging_port": 9222
}
```

이 필드는 **두 종류의 exe 모두에 적용**됩니다(코드에서는 디버깅 모드 여부를 판단하지 않습니다), 지정된 포트 후 디버깅 방법은 일반 Web 애플리케이션과 완전히 동일합니다.

::: warning 프로덕션 버전에는 이 필드는 남기지 마세요.
`ayiyoyoyoKit.exe`와 `ayiyoyoyo.exe`는 같은 코드를 사용하며, 둘 다 WebView2의 디버깅 포트를 열어줍니다.
디버깅을 마친 후에는 이 필드를 삭제하는 것을 잊지 마세요. 그렇지 않으면 외부 프로그램이 페이지를 통제할 수 있는 경로를 제공하는 것과 같습니다.
:::

이 기능은 다음에 적합합니다:

- 자동화 테스트 작성(Playwright, Selenium)
- 외부 도구로 연결하여 디버깅

## 새로고침 및 재시작

- **페이지 새로고침**: 페이지에서 우클릭 후 '새로고침'을 선택하세요.
- **미니 앱 다시 시작**: `appchip.json`를 수정하거나 대규모 코드 변경을 한 뒤, 창을 닫고 다시 시작하세요.

