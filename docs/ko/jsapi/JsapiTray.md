---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

시스템 트레이.

각 미니 앱은 자신만의 트레이를 독립적으로 보유하며, appchip_id에 따라 격리되어 서로 간섭하지 않습니다.
동일한 미니 앱은 동일한 시점에 하나의 트레이만 존재합니다; remove 후에는 다시 create해야 합니다.

왼쪽 클릭(Windows에서는 두 번 클릭도 마찬가지) 트레이 아이콘을 클릭하면 메뉴 내 기본 항목이 실행됩니다;
메뉴에서 default를 지정하지 않았을 때, 베이스는 자동으로 "기본 창 표시"를 하나 추가합니다.

appchip.json의 win_close_to_tray와 함께 사용: 창을 닫을 때 트레이로 숨깁니다,
프로세스는 계속 실행되며, 사용자는 트레이에서 창을 복원하거나 종료할 수 있습니다. 해당 필드를 활성화한 미니 앱이 시작될 때,
베이스는 먼저 보조 트레이를 생성합니다(기본 창 표시 / 종료), 따라서 create()를 호출하지 않아도 창을 닫을 수 있습니다
트레이로; create()를 호출하면 같은 트레이를 재사용하고, 자신의 아이콘과 메뉴로 변경합니다.

백엔드: Windows에서는 pystray를 사용하고, Linux에서는 StatusNotifierItem(org.kde.StatusNotifierItem)를 사용합니다.
+ DBusMenu (com.canonical.dbusmenu), 순수 D-Bus 구현, X11/AppIndicator typelib에 의존하지 않음,
X11 및 Wayland 세션 모두 사용 가능 (deepin 23, KDE, AppIndicator 확장이 포함된 Ubuntu GNOME 등).
두 경우 모두 충족되지 않을 때 isAvailable는 False를 반환함,
각 메서드는 "지원되지 않음"을 반환함. 인터페이스는 전체 기능으로 고정되어 있으며, 백엔드는 교체 가능함.

이벤트 반환에는 세 가지 방식이 있으며, 우선순위는 높은 순서부터 낮은 순서까지:
1. 메뉴 항목을 \`action: 'show'\|'hide'\|'quit'\|'reload'\`로 작성 —— 베이스는 Python 측에서 직접 실행됨,
0 지연, 페이지에 문제가 발생하더라도 사용 가능함;
2. 메뉴 항목을 \`onClick: function\`로 작성 —— 클릭 시 베이스는 즉시 페이지를 전송하여 실행하고, 피더링은 진행하지 않음;
3. 아무것도 작성하지 않음 —— 이벤트는 대기열로 들어가며, 프론트엔드의 pollEvents가 피딩하여 가져옴
({type: 'menu\_click', itemId, timestamp(밀리초)}).

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

현재 미니 앱을 위해 터미널을 생성함. 이미 존재할 경우 아이콘과 메뉴를 업데이트함.

::: info 주의
- options.iconBase64 선택 사항: base64 인코딩된 이미지 (data URL 접두사와 호환됨),
모두 32×32로 축소됨; 기본값일 경우 미니 앱 자체의 아이콘을 사용하려고 시도함.
- options.menu는 메뉴 항목 배열이며, schema는 updateMenu에서 확인할 수 있다.
- 메뉴에 default 항목이 없을 때, 베이스는 자동으로 하나의 「메인 창 표시」를 추가한다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| 반환값 | 설명 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.create({
    title: '我的应用',
    menu: [
        {label: '显示主窗口', action: 'show', default: true},
        {label: '打开设置', onClick: () => showSettings()},
        {label: '退出', action: 'quit'},
    ],
});
```

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

현재 백엔드의 트레이 기능을 가져온다.

::: info 주의
click은 “왼쪽 클릭이 메뉴의 기본 항목을 트리거한다”는 의미이며, 별도의 두 번 클릭 이벤트는 없다;
Windows에서 두 번 클릭 시 첫 번째 클릭도 역시 기본 항목을 트리거한다.
action은 메뉴 항목에 내장된 동작(show/hide/quit/reload)이 사용 가능함을 나타낸다;
callback은 메뉴 항목에 onClick 함수를 직접 작성할 수 있음을 나타내며, 클릭은 베이스가 페이지로 되돌려 보내고, polling 절차는 거치지 않는다.
:::

| 반환값 | 설명 |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

현재 플랫폼이 시스템 트레이를 지원하는가?

| 반환값 | 설명 |
|:---|:---|
| boolean | true로 반환을 지원하며, 그렇지 않으면 false이다. |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

현재 미니 앱의 트레이에서 이전 호출 이후의 모든 이벤트를 추출하고 대기열을 비운다.

::: info 주의
이벤트 구조: {type: 'menu\_click', itemId, timestamp(밀리초)}.
미니 앱은 500ms마다 루프를 실행하도록 권장합니다.
:::

| 반환값 | 설명 |
|:---|:---|
| array | 이벤트 배열; 이벤트가 없을 때는 빈 배열을 반환합니다. |

```javascript
setInterval(async () => {
    const events = await __A.tray.pollEvents();
    for (const e of events) {
        if (e.type === 'menu_click' && e.itemId === 'quit') {
            await __A.runtime.exit();
        }
    }
}, 500);
```

## remove() <Badge type="tip" text="Since 26.12.12.1" /> {#remove}

현재 미니 앱의 트레이를 제거합니다. remove 후 다시 create해야 합니다.

| 반환값 | 설명 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

트레이 아이콘을 설정하거나, 아이콘이 여러 이미지 사이에서 깜빡이도록 합니다.

::: info 주의
- 문자열 전달: 정적 아이콘, 동시에 진행 중인 깜빡임을 중단합니다.
- 객체 \`{icons: \[图1, 图2\], interval: 500}\` 전달: 베이스는 백그라운드 스레드에서 이 이미지들을 번갈아 바꿔 사용하며,
「메시지를 받으면 상대방의 프로필 사진으로 변경하고 깜빡이기」에 사용되며, 사용자가 처리한 후 정적 아이콘을 다시 전달하면 복원됩니다.
- 깜빡임은 베이스 측에서 실행되고, 창이 트레이로 숨겨져 있어도 여전히 유효합니다(프론트엔드 타이머는 제한됩니다).
- 이미지는 32×32로 통일해서 확대하며, PNG/JPEG 등 PIL에서 열 수 있는 형식을 지원하고, 포함할 수 있습니다
\`data:image/png;base64,\` 접두사를 사용합니다.
- \`icons\`에는 2\~8장이 필요합니다; \`interval\`는 100\~5000밀리초이며, 기본값은 500입니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| icon | string \| 객체 | base64 이미지 또는 {icons, interval} 객체. |

| 반환값 | 설명 |
|:---|:---|
| object | {ok, error} |

```javascript
// 静态图标
await __A.tray.setIcon(myIconB64);

// 收到消息：换成对方头像并闪烁，用户读完后恢复
await __A.tray.setIcon({ icons: [avatarB64, normalB64], interval: 500 });
await __A.tray.setIcon(normalB64);
```

## updateMenu(items) <Badge type="tip" text="Since 26.12.12.1" /> {#updateMenu}

현재 미니 앱의 트레이 메뉴를 업데이트합니다.

클릭 후 응답 방식 (우선순위 높은 순서):
1. \`action\`: 내장 동작, Python 측에서 직접 실행, 지연 시간 0, 페이지에 문제가 생겨도 사용 가능.
선택 가능: 'show' \| 'hide' \| 'quit' \| 'reload'.
2. \`onClick\`: 함수를 작성하여 클릭 시 베이스에서 즉시 페이지로 되돌려 실행하게 함 (프리싱을 거치지 않음).
페이지가 새로고침된 후의 콜백은 자동으로 무효화되어 이벤트 큐로 돌아감.
3. 작성하지 않을 경우: 클릭 결과는 pollEvents 큐로 들어가며, 프론트엔드에서 프리싱하여 가져옴.
checkbox의 checked은 메뉴를 재구축할 때 적용되며, 클릭 자체는 자동으로 전환되지 않음.

::: info 주의
메뉴 항목 스키마:
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| items | array | 메뉴 항목 배열. |

| 반환값 | 설명 |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.updateMenu([
    {label: '显示主窗口', action: 'show', default: true},
    {type: 'separator'},
    {label: '打开设置', onClick: () => showSettings()},
    {label: '退出', action: 'quit'},
]);

// 也可以完全不用上面两种，走轮询：
await __A.tray.updateMenu([{id: 'about', label: '关于'}]);
```

