---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

시스템 클립보드의 읽기/쓰기 기능을 제공하며, 텍스트와 이미지를 지원.
이미지는 base64 인코딩된 PNG 형식으로 전송됨.

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

클립보드를 지움.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 실패 원인, 성공 시는 빈 문자열 |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

클립보드에서 이미지를 읽어 base64 인코딩된 PNG를 반환합니다.

| 반환값 | 설명 |
|:---|:---|
| string | base64 인코딩된 PNG 이미지 데이터; 클립보드에 이미지가 없거나 읽기 실패 시 빈 문자열을 반환합니다 |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

클립보드의 텍스트를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| string | 클립보드 텍스트; 클립보드가 비어 있거나 읽기 실패 시 빈 문자열을 반환합니다 |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

base64 인코딩된 이미지를 클립보드에 씁니다.

::: info 주의
\`data:image/png;base64,...\` 접두사를 지원 (자동으로 제거됨); base64은 엄격 모드로 검증되며,
잘못된 데이터는 ok=false를 반환합니다. 빈 문자열은 ok=false를 반환합니다 (msg='Empty image data.').
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| base64_data | string | base64 인코딩된 이미지 데이터 (PNG/JPG 모두 가능, 내부에서 RGBA 픽셀로 통합 변환됨) |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 실패 원인, 성공 시는 빈 문자열 |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

텍스트를 클립보드에 씁니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| text | string | 복사할 텍스트, 기본적으로 빈 문자열 |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 실패 원인, 성공 시는 빈 문자열 |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

