---
layout: doc
---

# ayiyoyoyo.api.mainwin <Badge type="tip" text="Since 26.11.11.1" />

메인 창의 조작을 제공하며, 표시, 숨기기, 이동, 확대/축소, 제목, 맨 위에 배치 등을 포함합니다.

## getHeight() <Badge type="tip" text="Since 26.11.11.1" /> {#getHeight}

창의 높이를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| number | 높이 (픽셀). |

```javascript
const h = await __A.mainwin.getHeight();
```

## getOnTop() <Badge type="tip" text="Since 26.11.11.1" /> {#getOnTop}

창이 맨 위에 배치되어 있는지 여부를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| boolean | 맨 위에 배치되어 있는지 여부. |

```javascript
const onTop = await __A.mainwin.getOnTop();
```

## getState() <Badge type="tip" text="Since 26.11.11.1" /> {#getState}

창의 현재 상태를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| number | 창 상태: -1 미지, 0 최소화, 1 일반, 2 최대화 |

```javascript
const state = await __A.mainwin.getState();
if (state === 2) console.log('窗口已最大化');
```

## getStatus() <Badge type="tip" text="Since 26.11.11.1" /> {#getStatus}

창의 종합 상태를 가져옵니다.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| x | number | 창 좌상단 X 좌표 |
| y | number | 창 좌상단 Y 좌표 |
| width | number | 창 너비 |
| height | number | 창 높이 |
| title | string | 창 제목 |
| ontop | boolean | 탭 위치 여부 |
| state | number | 창 상태: -1 미지, 0 최소화, 1 일반, 2 최대화 |

```javascript
const s = await __A.mainwin.getStatus();
console.log(s.x, s.y, s.width, s.height, s.state);
```

## getTitle() <Badge type="tip" text="Since 26.11.11.1" /> {#getTitle}

창 제목 가져오기.

| 반환값 | 설명 |
|:---|:---|
| string | 현재 창 제목. |

```javascript
const title = await __A.mainwin.getTitle();
```

## getWidth() <Badge type="tip" text="Since 26.11.11.1" /> {#getWidth}

창 너비를 가져오기.

| 반환값 | 설명 |
|:---|:---|
| number | 너비 (픽셀). |

```javascript
const w = await __A.mainwin.getWidth();
```

## getX() <Badge type="tip" text="Since 26.11.11.1" /> {#getX}

창의 왼쪽 위 X 좌표를 가져오기.

| 반환값 | 설명 |
|:---|:---|
| number | X 좌표. |

```javascript
const x = await __A.mainwin.getX();
```

## getY() <Badge type="tip" text="Since 26.11.11.1" /> {#getY}

창의 왼쪽 위 Y 좌표를 가져오기.

| 반환값 | 설명 |
|:---|:---|
| number | Y 좌표. |

```javascript
const y = await __A.mainwin.getY();
```

## hide() <Badge type="tip" text="Since 26.11.11.1" /> {#hide}

메인 창을 숨기기.

```javascript
await __A.mainwin.hide();
```

## loadCss(css) <Badge type="tip" text="Since 26.11.11.1" /> {#loadCss}

CSS를 주입하기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| css | string | CSS 소스 코드. |

```javascript
await __A.mainwin.loadCss('body { background: #000; }');
```

## loadHtml(htmlcode) <Badge type="tip" text="Since 26.11.11.1" /> {#loadHtml}

HTML 소스 코드를 로드합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| htmlcode | string | HTML 소스 코드. |

```javascript
await __A.mainwin.loadHtml('<h1>Hello</h1>');
```

## loadUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#loadUrl}

지정된 URL을 로드합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| url | string | 대상 URL. |

```javascript
await __A.mainwin.loadUrl('https://example.com');
```

## maximize() <Badge type="tip" text="Since 26.11.11.1" /> {#maximize}

창을 최대화합니다.

```javascript
await __A.mainwin.maximize();
```

## minimize() <Badge type="tip" text="Since 26.11.11.1" /> {#minimize}

창을 최소화합니다.

```javascript
await __A.mainwin.minimize();
```

## move(x, y) <Badge type="tip" text="Since 26.11.11.1" /> {#move}

지정된 좌표로 창 이동.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| x | number | X 좌표. |
| y | number | Y 좌표. |

```javascript
await __A.mainwin.move(100, 100);
```

## reload() <Badge type="tip" text="Since 26.11.11.1" /> {#reload}

현재 페이지 새로 고침.

```javascript
await __A.mainwin.reload();
```

## resize(width, height) <Badge type="tip" text="Since 26.11.11.1" /> {#resize}

창 크기 조정.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| width | number | 새 너비. |
| height | number | 새 높이. |

```javascript
await __A.mainwin.resize(800, 600);
```

## restore() <Badge type="tip" text="Since 26.11.11.1" /> {#restore}

최대화 / 최소화 상태에서 일반 상태로 복원.

```javascript
await __A.mainwin.restore();
```

## setOnTop(on_top) <Badge type="tip" text="Since 26.11.11.1" /> {#setOnTop}

창이 맨 위에 배치되는지 설정.

::: info 주의
동기화 적용 후 결과 반환 (플랫폼 계층에서 스레드 안전 처리가 완료됨: WinForms는 스레드 간 작업 시 Invoke가 UI 스레드로 전달되고, GTK는 idle\_add 경로를 사용),
이제 백그라운드 스레드를 이용한 fire-and-forget 방식은 사용하지 않으며, 연속 호출 순서와 반환값 모두 안정적입니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| on_top | boolean | 최상단 배치 여부, 기본값 true. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 실패 원인, 성공 시는 빈 문자열 |

```javascript
const r = await __A.mainwin.setOnTop(true);
if (!r.ok) console.warn(r.msg);
```

## setTitle(title) <Badge type="tip" text="Since 26.11.11.1" /> {#setTitle}

창 제목 설정.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| title | string | 새 제목. |

```javascript
await __A.mainwin.setTitle('我的应用');
```

## show() <Badge type="tip" text="Since 26.11.11.1" /> {#show}

메인 창 표시.

```javascript
await __A.mainwin.show();
```

## toggleFullscreen() <Badge type="tip" text="Since 26.11.11.1" /> {#toggleFullscreen}

전체 화면 상태 전환.

```javascript
await __A.mainwin.toggleFullscreen();
```

