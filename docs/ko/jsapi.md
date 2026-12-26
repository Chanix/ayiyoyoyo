---
layout: doc
---

# JS 확장 객체 개요

창 로드가 완료되면 시스템은 JavaScript 호출을 위해 `window.ayiyoyoyo`라는 객체를 새로 추가합니다.
미니 앱은 이를 통해 로컬 리소스(예: 로컬 파일 읽기/쓰기, 로컬 메시지 알림 등) 조작과 같은 강화 기능을 이용할 수 있습니다.

`window.ayiyoyoyo`가 성공적으로 생성되면 `ayiyoyoyoReady` 이벤트가 트리거됩니다.
이 이벤트가 트리거된 후에는 JavaScript에서 해당 객체를 사용할 수 있습니다. 그렇지 않으면 오류가 발생하며, 이 문제는 이벤트를 감청하여 해결할 수 있습니다.

```javascript
window.addEventListener('ayiyoyoyoReady', function () {
    alert('ayiyoyoyo 已就绪。');
})
```

`ayiyoyoyoReady` 이벤트가 트리거된 후, onloaded 이벤트가 계속 트리거되고 미니 앱 디렉터리 내의 js/mainwin_on_loaded.js(존재하는 경우)를 실행하도록 호출합니다.

## 속성

| 이름               | 유형   | 설명                 | 버전   |
|--------------------|--------|----------------------|------------|
| `api`              | 객체 | JS 확장 객체          | 26.11.11.1 |
| `appchip_dir_data` | string | 미니 앱의 데이터 저장 디렉터리 | 26.11.11.1 |
| `appchip_id`       | string | 미니 앱의 식별자         | 26.11.11.1 |
| `cwd`              | string | 작업 디렉터리             | 26.11.11.1 |
| `debug`            | bool   | 디버깅 상태             | 26.11.11.1 |
| `dir_home`         | string | 사용자 홈 디렉터리           | 26.11.11.1 |
| `dir_temp`         | string | 현재 시스템 임시 디렉터리     | 26.11.11.1 |
| `pid`              | number | 현재 프로세스 번호           | 26.11.11.1 |
| `platform`         | string | webview 플랫폼         | 26.11.11.1 |
| `sep_env`          | string | 환경 변수 구분자       | 26.11.11.1 |
| `sep_path`         | string | 디렉터리 경로 구분자       | 26.11.11.1 |
| `token`            | string | 토큰                 | 26.11.11.1 |
| `version_ayiyoyoyo` | string | 기반 버전 번호          | 26.12.12.1 |
| `version_python`   | string | 내장 Python 버전     | 26.12.12.1 |

[//]: # (\| `os_type`            \| string \| 운영 체제 \| 계획 중 \|)

[//]: # (\| `os_arch`            \| string \| 하드웨어 아키텍처 \| 계획 중 \|)

## api 호출 및 반환

사용을 편리하게 하기 위해, `ayiyoyoyo`는 기능별로 확장을 여러 모듈로 나누어 `window.ayiyoyoyo.api`에서 공개했습니다.
`window.ayiyoyoyo.api.<模块名>.<函数名>`와 같은 방식으로 호출합니다.
모든 확장 호출 함수의 반환값은 모두 Promise입니다. 설명하기 쉽도록 문서 내 반환값은 일반적인 방식으로 작성되어 있습니다.

::: info 주의
비동기 프로그래밍(예: callback, then, await, async...)에 관하여,
자세한 내용은 [JavaScript 관련 문서](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)를 참조하십시오.
:::

ayiyoyoyo는 선택과 배제의 태도로 모듈과 기능을 추가합니다. 기존 확장은 대부분의 일반적인 사용 시나리오를 충족하고 있습니다.

필요한 모듈이 없다면 [여기에서 요구사항을 제시](https://github.com/Chanix/ayiyoyoyo/issues)할 수 있습니다.
우리는 정기적으로 정리하여 추가 여부를 판단하고, 우선순위를 정리해 점진적으로 완성해 나갈 것입니다.

- 기존 API 결함 수정, 우선순위 상향
- 요구량이 많고 여러 사람이 제안한 사항, 우선순위 상향
- 프로젝트 기여자들이 제안한 사항, 우선순위 상향

시간과 노력이 한정되어 있음을 양해해 주십시오. 모든 요구사항은 가능한 한 일정을 잡아 구현하겠지만, 반드시 구현될 것인지 또는 언제 구현될지는 보장할 수 없습니다.

::: warning 시스템 호환성
운영 체제의 차이로 인해 일부 모듈과 기능에는 차이가 있거나 제한된 운영 체제에서만 지원됩니다.

우리는 가능한 한 크로스플랫폼 일관성을 보장하겠지만, 개발자들은 여전히 차이점에 주의를 기울이고 **테스트를 철저히** 해야 합니다.
:::

## 액세스 키

간단히 작성하기 위해 (게으름을 피해 키보드를 몇 번 덜 눌러) 몇 가지 미리 정의된 변수를 정의했습니다:

```javascript
__C = window.ayiyoyoyo
__A = window.ayiyoyoyo.api
__T = window.ayiyoyoyo.token
```

예를 들어 아래 몇 가지는 동일한 호출입니다:

```javascript
window.ayiyoyoyo.api.runtime.exit();
ayiyoyoyo.api.runtime.exit();
__A.runtime.exit();
```

