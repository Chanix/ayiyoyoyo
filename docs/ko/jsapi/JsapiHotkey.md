---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

시스템 수준 전역 핫키.

세 플랫폼 모두 일반 사용자 권한으로, 관리자 / root가 필요하지 않습니다. Windows와 Linux(X11)은 이미 구현되어 있습니다;
Linux(Wayland)과 macOS는 현재 지원되지 않으며, \`isAvailable()\`는 그 이유를 제시합니다.

분배 트리거는 트레이와 동일하며, 3단계 우선순위가 있습니다:

1. \`action\`: 내장 액션(show / hide / toggle / quit / reload), Python 측에서 실행, 지연 시간 0;
2. \`onClick\`: 함수 콜백, 베이스가 페이지를 다시 전송(페이지 내 함수는 자동으로 id로 변환되어 베이스에 전달됨);
3. 아무것도 주지 않음: 이벤트가 대기열에 들어가고, 프론트엔드는 \`pollEvents()\`를 사용해 가져옵니다.

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

현재 환경이 전역 키를 등록할 수 있는지 확인합니다.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 호출이 성공했는지 여부, 고정값으로 true입니다. |
| supported | boolean | 현재 환경이 전역 키를 등록할 수 있는지 확인합니다. |
| backend | string | 백엔드 식별자, win32 / x11 / unsupported. |
| reason | string | 사용 불가인 이유 (Wayland, DISPLAY 없음, macOS 미구현 등); 사용 가능 시 빈 문자열. |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

현재 등록된 핫키 목록을 표시합니다.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 호출이 성공했는지 여부, 고정값으로 true입니다. |
| items | array | 각 항목은 id, combo, action, hasCallback 네 개의 필드를 포함합니다. |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

아직 전달되지 않은 트리거 이벤트를 가져옵니다 (action/onClick이 없을 때는 id만 제공).

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 호출이 성공했는지 여부, 고정값으로 true입니다. |
| events | array | 각 항목은 type(고정 핫키), id, combo, action, timestamp(밀리초)를 포함합니다. |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

전역 핫키를 등록합니다.

::: info 주의
options 필드:
- \`id\` (str): 핫키 식별자, 동일한 id를 중복 등록하면 기존 값이 먼저 해제됩니다.
- \`combo\` (str): 조합 키, 예: \`Ctrl+Alt+K\`, 조작 키 + 주 키.
- \`action\` (str, optional): 내장 동작, show / hide / toggle / quit / reload, Python 측에서 실행됨.
- \`onClick\` (함수, 선택적)：발동 시 호출되는 페이지 함수; action과 동시에 제공될 경우 action이 우선된다.
- \`callback\` (문자열, 선택적): 내부 사용용, 페이지 함수를 통해 전달된 콜백 id.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| options | object | 구성 항목, 필드는 아래 설명 참조. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 등록이 성공했는지 여부. |
| id | string | 단축키 식별자, 원본 그대로 반환. |
| combo | string | 성공 시 표준화된 조합 키 형식으로 작성됨 (예: Ctrl+Alt+K). |
| reason | string | 실패 원인: conflict / unsupported / invalid_combo / unknown_action. |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

단축키를 해지함.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| rid | string | 등록 시 사용된 id; 존재하지 않으면 성공으로 간주됨. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 호출이 성공했는지 여부, 고정값으로 true입니다. |
| removed | boolean | 존재하는 터치 키를 정말로 종료했는지; 존재하지 않을 경우 false. |

```javascript
await __A.hotkey.unregister('toggle');
```

