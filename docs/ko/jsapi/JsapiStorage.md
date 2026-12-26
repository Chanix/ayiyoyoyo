---
layout: doc
---

# ayiyoyoyo.api.storage <Badge type="tip" text="Since 26.12.12.1" />

미니 앱 수준 키-값 저장.

이 모듈의 목적은 localStorage를 빠르게 대체하여 간단한 KV 저장을 구현하는 것입니다.

::: info 주의
- 이 모듈의 인터페이스는 localStorage와 일대일 대응되지만 비동기 호출입니다;
- storage 이벤트는 제공하지 않으며, 다중 창 동시 쓰기는 마지막에 쓴 사람이 기준으로 처리됩니다;
- 데이터는 appdata/data/<appchip\_id>/\_storage.json에 저장됩니다;
- 데이터 일관성을 보장하기 위해 매번 읽기/쓰기는 파일 작업을 수행하며, 대량의 빈번한 작업은 성능 문제를 일으킬 수 있습니다;
- \`\_storage.json\`가 손상된 경우(JSON이 아니거나 객체가 아닌 경우)는 빈 저장소로 간주하여 계속 쓰지 않습니다: 먼저 원본 파일을
\`\_storage.json.corrupt.bak\`로 백업한 후, 이번 호출에서 오류를 발생시킵니다; 이후 호출은 빈 저장소에서 계속 진행됩니다(기존 데이터는 백업 파일에 있습니다).
:::

## clear() <Badge type="tip" text="Since 26.12.12.1" /> {#clear}

모든 키-값 쌍을 지우기.

```javascript
await __A.storage.clear();
```

## getItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#getItem}

지정된 키의 값을 읽어옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| key | string | 키. |

| 반환값 | 설명 |
|:---|:---|
| string \| null | 값; 키가 존재하지 않으면 null을 반환합니다. |

```javascript
const v = await __A.storage.getItem('theme');
```

## key(index) <Badge type="tip" text="Since 26.12.12.1" /> {#key}

삽입 순서에 따라 지정된 인덱스의 키를 반환합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| index | number | 인덱스, 0부터 시작. |

| 반환값 | 설명 |
|:---|:---|
| string \| null | 키; 경계를 벗어나면 null을 반환합니다. |

```javascript
const k = await __A.storage.key(0);
```

## length() <Badge type="tip" text="Since 26.12.12.1" /> {#length}

키의 개수를 가져옵니다.

::: info 주의
localStorage의 length는 속성이며, 여기서는 jsapi가 비동기 호출이므로 메서드로 만들었습니다.
:::

| 반환값 | 설명 |
|:---|:---|
| number | 키의 개수. |

```javascript
const n = await __A.storage.length();
```

## removeItem(key) <Badge type="tip" text="Since 26.12.12.1" /> {#removeItem}

지정된 키를 삭제합니다.

::: info 주의
키가 존재하지 않으면 성공으로 간주합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| key | string | 키. |

```javascript
await __A.storage.removeItem('theme');
```

## setItem(key, value) <Badge type="tip" text="Since 26.12.12.1" /> {#setItem}

키-값 쌍을 설정합니다.

::: info 주의
value는 문자열로 저장되도록 변환됩니다: 문자열 그대로, \`null\`는 \`'null'\`로 저장되고, 부울은 \`'true'\` / \`'false'\`로 저장됩니다,
기타 유형은 \`str()\`에 따라 변환됩니다. 저장 구조는 먼저 JSON.stringify해야 합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| key | string | 키. |
| value |  | 값, 임의의 유형, 위 설명 참조. |

```javascript
await __A.storage.setItem('theme', 'dark');
await __A.storage.setItem('count', 42);       // 存为 '42'
await __A.storage.setItem('user', JSON.stringify({name: '张三'}));
```

