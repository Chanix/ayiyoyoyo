---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

시작 자동 실행 관리.

지정된 미니 앱의 설정, 취소, 조회를 위한 시작 자동 실행 설정.

지원:
- Windows: 시작 디렉터리 내 .lnk 바로 가기
- Linux: ~/.config/autostart/ 아래의 .desktop 파일
- macOS: ~/Library/LaunchAgents/ 아래의 plist

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

지정된 미니 앱의 시작 자동 실행을 취소합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 취소가 성공되었는지 여부. |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

지정된 미니 앱을 시작 시 자동 실행으로 설정.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 설정이 성공되었는지 여부. |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

지정된 미니 앱이 시작 시 자동 실행으로 설정되어 있는지 확인.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 설정되어 있음. |

```javascript
const on = await __A.autostart.isEnabled();
```

