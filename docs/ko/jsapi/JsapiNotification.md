---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

데스크톱 알림.

인터페이스는 모든 기능을 커버함 (urgency / icon / sound / actions / timeout),
현재 플랫폼에서 지원하지 않는 기능은 getCapabilities()로 보고되며, notify는 하향 처리됨.

설계 요점:
- 인터페이스는 계약이며, 백엔드는 교체 가능. 향후 desktop-notifier / win11toast로 변경할 때는 백엔드만 수정하면 됨.
- 알림은 "최선을 다하는" 능력임. ok=True는 시스템 알림 서비스에 전달되었음을 의미함.
미니 앱은 반드시 사용자가 보게 되는 것은 아닙니다(시스템 무소음 모드, 권한 거부 등은 감지할 수 없습니다).
- actions: 현재 모든 백엔드는 지원하지 않으며, notify는 해당 매개변수를 무시하고, getCapabilities는 false를 반환합니다.
- 백엔드는 플랫폼별 네이티브 구현입니다: Windows는 Win10/11 네이티브 Toast(WinRT), macOS는 알림 센터(NSUserNotificationCenter), Linux는 libnotify(라이브러리 부재 시 notify-send로 폴백)를 사용합니다.

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

현재 백엔드의 알림 기능을 가져옵니다.

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | low/normal/critical 지원 여부 |
| icon | boolean | 사용자 지정 아이콘 지원 여부 |
| sound | boolean | 알림 소리 지원 여부 |
| actions | boolean | 액션 버튼 지원 여부 |
| timeout | boolean | 사용자 정의 표시 시간 지원 여부 |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

현재 환경에서 데스크톱 알림이 지원되는지 여부.

| 반환값 | 설명 |
|:---|:---|
| boolean | 현재 환경에서 데스크톱 알림이 지원되는지 여부 (항상 true / false를 반환하며 예외를 발생시키지 않음). |

```javascript
const ok = await __A.notification.isAvailable();
```

## notify(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

데스크톱 알림을 발송하고 즉시 반환하며, 사용자와의 상호작용을 기다리는 데 지장을 주지 않음.

::: info 주의
- ok=True는 시스템 알림 서비스에 전달되었음을 의미하지만, 사용자가 반드시 확인할 수 있다는 뜻은 아님.
- 현재 백엔드에서 지원하지 않는 기능은 하향 처리되어 무시되며, 전체 작업 실패로 이어지지 않음.
예를 들어 actions은 현재 모든 백엔드에서 지원되지 않으므로 전달된 값도 무시됨.
- urgency는 low / normal / critical 값을 가짐; 잘못된 값은 normal으로 처리됨.
- icon은 아이콘 경로이며 Linux와 Windows에서 지원됩니다(Windows는 현재 미니 앱 아이콘도 자동 사용). macOS에서는 무시됩니다.
- sound는 Linux 현재 백엔드에서 지원되지 않으므로 무시됨; macOS/Windows에서는 기본 알림 음성이 재생됨.
- timeout은 권장 표시 시간(초)이며, Linux 백엔드에서만 지원됨.
- Windows 백엔드는 PowerShell을 실행하지 않고 시스템 WinRT Toast를 직접 호출하며, 알림을 전달하고 즉시 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| title | string | 알림 제목, 필수. |
| body | string | (선택) 알림 본문. |
| urgency | string | (선택) 우선순위 low / normal / critical. 기본값 normal. |
| icon | string | (선택) 아이콘 경로, Linux에서만 지원됨. |
| sound | boolean | (선택) 알림 음성을 재생할지 여부. 기본값 false. |
| actions | array | (선택) 동작 버튼 목록. 현재 백엔드 모두 지원하지 않으므로 무시됨. |
| timeout | number | (선택) 권장 표시 초수, Linux에서만 지원됨. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 시스템 알림 서비스에 제출되었는지 여부 |
| backend | string | 실제 사용되는 백엔드 |
| error | string | 오류 메시지, 성공 시 빈 문자열 |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

