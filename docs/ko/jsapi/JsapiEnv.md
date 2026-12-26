---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

환경 변수에 대한 읽기/쓰기 기능을 제공합니다.

::: info 주의
범위는 현재 프로세스 및 그로부터 시작된 하위 프로세스(예: \_\_A.process가 시작한 프로그램)입니다;
변경 사항은 운영 체제(Windows 레지스트리 / Linux 셸 설정)에 영구 저장되지 않으며, 프로세스 종료 시 즉시 무효화됩니다.
Windows에서는 변수 이름이 대소문자를 구분하지 않으며, 저장 시 모두 대문자로 저장됩니다; Linux에서는 대소문자가 구분됩니다.
문자열이 아닌 값은 모두 str()로 변환된 후 저장됩니다(참고: JS의 true는 'true'가 아니라 'True'로 변환됩니다).
:::
::: danger 위험
items()/values()는 모든 환경 변수를 내보냅니다(키 등 민감한 정보가 포함될 수 있음);
set()은 PATH 등의 변수를 수정할 수 있으며, 하위 프로세스의 동작에 영향을 미칩니다. 사용 위험은 사용자에게 있습니다.
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

환경 변수를 읽습니다.

::: info 주의
default가 None이 아닐 경우 str()로 변환된 후 반환됩니다(예: 42를 전달하면 '42'가 됩니다).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| name | string | 변수 이름. |
| default | any | (선택) 변수가 존재하지 않을 때의 기본값. 기본값은 null입니다. |

| 반환값 | 설명 |
|:---|:---|
| string \| null | 변수 값(str), 또는 str(default); default가 null일 경우 null을 반환합니다. |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

환경 변수가 존재하는지 판단합니다.

::: info 주의
Windows에서는 대소문자를 구분하지 않고 일치시킵니다; 빈 문자열 값도 존재로 간주됩니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| name | string | 변수 이름. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 존재하면 true를 반환하고, 그렇지 않으면 false를 반환합니다. |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

전체 환경 변수(키-값 쌍) 스냅샷을 가져오기.

::: danger 위험
모든 환경 변수를 내보내며, 키 등 민감한 정보가 포함될 수 있습니다. 위험은 사용자 부담입니다.
:::

| 반환값 | 설명 |
|:---|:---|
| dict[str, str] | 환경 변수의 키-값 쌍 디코딩 집합. Windows에서는 키가 대문자 형태입니다. |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

모든 환경 변수의 키 스냅샷을 가져오기.

| 반환값 | 설명 |
|:---|:---|
| array | 환경 변수 이름 목록. Windows에서는 대문자 형태입니다. |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

환경 변수를 삭제하고 원래 값을 반환하기.

::: info 주의
default가 None이 아닐 경우 str()로 변환된 후 반환됩니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| name | string | 변수 이름. |
| default | any | (선택 사항) 변수가 존재하지 않을 때 반환되는 기본값. 기본값은 null입니다. |

| 반환값 | 설명 |
|:---|:---|
| string \| null | 삭제된 변수의 원래 값(str), 또는 str(default); default가 null일 경우 null을 반환합니다. |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

환경 변수를 설정하기. value가 None일 경우 해당 변수를 삭제하는 것과 동일합니다.

::: info 주의
비 None 값은 str()로 문자열로 변환된 후 기록된다 (true → 'True').
현재 프로세스 및 그 하위 프로세스에만 작용하며, 시스템에 영구 저장되지 않습니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| name | string | 변수 이름. 빈 값이 될 수 없으며, '=' 또는 빈 문자를 포함할 수 없다. |
| value | any | (선택) 변수 값. 기본값은 null입니다 (해당 변수를 삭제). |

| 반환값 | 설명 |
|:---|:---|
| null | 반환값이 없습니다. |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## 해제(이름) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

환경 변수를 삭제합니다. 변수가 존재하지 않을 경우 무시하여 성공적으로 처리됩니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| name | string | 변수 이름. |

| 반환값 | 설명 |
|:---|:---|
| null | 반환값이 없습니다. |

```javascript
await __A.env.unset('MY_VAR');
```

## 업데이트(맵핑) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

대량 환경 변수 설정.

::: info 주의
set와 의미가 일치함: 값은 str()로 변환됨; 값이 None인 키는 삭제됨.
전체 작업이 이 모듈 잠금 내에서 순서대로 실행됨; 무효한 변수 이름은 오류를 발생시킴 (이전에 기록된 키는 롤백되지 않음).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| mapping | dict[str, any] | 변수 이름에서 값으로의 매핑. |

| 반환값 | 설명 |
|:---|:---|
| null | 반환값이 없습니다. |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

모든 환경 변수의 값 스냅샷을 가져오기.

::: danger 위험
모든 환경 변수 값을 내보내며, 키 등 민감한 정보가 포함될 수 있음. 사용 위험은 본인 부담.
:::

| 반환값 | 설명 |
|:---|:---|
| array | 환경 변수 값 목록. |

```javascript
const vals = await __A.env.values();
```

