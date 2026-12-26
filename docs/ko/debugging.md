---
layout: doc
---

# 디버깅 방법 {#debugging}

ayiyoyoyo는 웹 개발과 동일한 디버깅 경험을 제공합니다.

## 디버깅 모드

`--debug`를 붙여 실행하면 디버깅 모드가 됩니다(붙이지 않으면 일반 모드):

```shell
ayiyoyoyo --appchip __default__ --debug
```

디버깅 모드에서는 자동으로 활성화됩니다:

- 실행 로그와 오류 메시지를 보여주는 터미널/콘솔 출력
- 브라우저 개발자 도구(DevTools)

터미널에서 직접 실행하면 로그가 해당 터미널로 출력됩니다. Windows에서는 `--debug`가 기존 콘솔에 연결하거나 새 콘솔 창을 엽니다. `--debug`가 없으면 기본 컨텍스트 메뉴가 비활성화되고 로그도 기본적으로 꺼집니다.

## 터미널 창

로그 수준은 환경 변수 `AYIYOYOYO_LOG`(off / error / warn / info / debug)로 제어하며, 일반 모드에서는 기본적으로 로그가 꺼져 있습니다.

## DevTools

DevTools는 프론트엔드 코드를 디버깅하는 핵심 도구로 Chrome 개발자 도구와 동일합니다.

### 실행 방법

- **자동 열기**: `--debug`로 실행할 때(`appchip.json`의 `wv_open_devtools_in_debug: false`로 비활성화 가능)
- **수동 열기**: `--debug` 실행 중 페이지에서 우클릭 후 '검사' 선택

### 자주 사용하는 기능

- **Console**: `console.log` 확인, JS 실행
- **Elements**: DOM 확인 및 수정
- **Network**: 네트워크 요청 확인
- **Sources**: 중단점 디버깅

자세한 내용은 [Chrome DevTools 문서](https://developer.chrome.com/docs/devtools?hl=zh-cn)를 참고하세요.

## 원격 디버깅

Windows(WebView2)만 지원합니다(Python 버전과 동일; Linux/macOS에서는 이 필드를 무시합니다). `appchip.json`에서 `wv_remote_debugging_port`를 설정하면 원격 디버깅 포트를 열 수 있습니다:

```json
{
  "wv_remote_debugging_port": 9222
}
```

이 필드는 일반 모드와 디버깅 모드 모두에서 적용됩니다. 포트를 지정한 뒤 `http://127.0.0.1:9222/json`에 연결하면 일반 웹 앱과 같은 방식으로 디버깅할 수 있습니다.

::: warning 일반 버전에는 남기지 마십시오
이 포트는 일반 모드에서도 열립니다. 디버깅 후에는 반드시 이 필드를 삭제하십시오. 그렇지 않으면 외부 프로그램에 페이지를 제어할 수 있는 입구를 제공하게 됩니다.
:::

이 기능은 다음에 적합합니다:

- 자동화 테스트 작성(Playwright, Selenium)
- 외부 도구로 연결하여 디버깅

## 새로고침 및 재시작

- **페이지 새로고침**: 디버깅 모드에서 페이지를 우클릭하고 '새로고침' 선택
- **미니 앱 재시작**: `appchip.json`을 수정하거나 코드를 크게 변경한 경우 창을 닫고 다시 실행합니다
