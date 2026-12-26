---
layout: doc
---

# 미니 앱이란 무엇인가 {#what-is-appchip}

미니 앱(Appchip)은 ayiyoyoyo에서 실행되는 단위이며, 각 미니 앱은 독립적인 애플리케이션입니다.

## 미니 앱의 구성

미니 앱은 다음 파일을 포함하는 디렉터리입니다:

```
<appchip-id>/
    ├─ appchip.json     小应用配置
    ├─ appchip.ico      Window 图标（可选）
    ├─ appchip.png      Linux  图标（可选）
    ├─ appchip.icns     MacOS  图标（可选）
    ├─ js/              事件处理脚本（可选）
    └─ webroot/         网站根目录（可选）
```

### appchip.json {#appchip-json}

미니 앱의 설정 파일로, 미니 앱의 메타 정보와 설정 매개변수를 정의합니다. 형식은 다음과 같습니다:

```
{
  "id": "a3f17f3a9c2e8b1d4f6a9c2e5a8b7f3a9c2e",
  "name": "我的应用",
  ... ...
}
```

필드 설명:

| 필드                                | 유형   | 기본값           | 설명                                                    | 버전       |
|-------------------------------------|--------|------------------|---------------------------------------------------------|------------|
| `id`                                | string |                  | 미니 앱 고유 식별자                                          | 26.11.11.1 |
| `name`                              | string | $id              | 미니 앱 이름                                              | 26.11.11.1 |
| `version`                           | string | "0.0.0.1"        | 버전 번호                                                  | 26.11.11.1 |
| `description`                       | string | ""               | 미니 앱 설명                                              | 26.11.11.1 |
| `tags`                              | array  | []               | 태그 목록 (최대 8개, 각각 12자 이하); 관리자는 태그별로 분류하여 필터링; `__A.appchip.setTags`를 통해 다시 기록 가능 | 26.12.27   |
| `author`                            | string | ""               | 작성자                                                    | 26.11.11.1 |
| `update_url`                        | string | null             | 업데이트 소스 주소(update.json), 우클릭 메뉴에 「업데이트 확인」이 나타남     | 26.12.12.2 |
| `url`                               | string | "/"              | 입구 주소                                                | 26.11.11.1 |
| `html`                              | string | null             | HTML 코드, `url`보다 우선                                 | 26.11.11.1 |
| `win_title`                         | string | "$name $version" | 창 제목                                                | 26.11.11.1 |
| `win_width`                         | number | 800              | 창 너비                                                | 26.11.11.1 |
| `win_height`                        | number | 600              | 창 높이                                                | 26.11.11.1 |
| `win_x`                             | number | null             | 창 왼쪽 상단 X 좌표, null은 중앙 정렬을 의미                        | 26.11.11.1 |
| `win_y`                             | number | null             | 창 왼쪽 상단 Y 좌표, null은 중앙 정렬을 의미                        | 26.11.11.1 |
| `win_min_width`                     | number | 0                | 창 최소 너비, 0은 제한 없음을 의미                              | 26.11.11.1 |
| `win_min_height`                    | number | 0                | 창 최소 높이, 0은 제한 없음을 의미                              | 26.11.11.1 |
| `win_hidden`                        | bool   | false            | 실행 시 창 숨기기                                          | 26.11.11.1 |
| `win_confirm_close`                 | bool   | false            | 닫을 때 확인 팝업 표시                                          | 26.11.11.1 |
| `win_on_top`                        | bool   | false            | 창 맨 위로 올리기                                                | 26.11.11.1 |
| `win_resizable`                     | bool   | true             | 창 크기 조절 가능                                          | 26.11.11.1 |
| `win_fullscreen`                    | bool   | false            | 전체 화면 실행                                                | 26.11.11.1 |
| `win_close_to_tray`                 | bool   | false            | 창 닫을 때 트레이로 숨기기 (`__A.tray` 필요)                   | 26.12.12.1 |
| `win_transparent`                   | bool   | false            | 창 투명화 (배경 투명, 페이지가 직접 투명 배경을 설정해야 함)            | 26.12.12.1 |
| `win_frameless`                     | bool   | false            | 창 테두리 없음 (제목 표시줄과 테두리가 없으며, 끌기/닫기는 페이지가 직접 처리해야 함) | 26.12.12.1 |
| `win_easy_drag`                     | bool   | false            | 페이지 전체를 끌어서 이동할 수 있는 창 (`win_frameless`와 함께 사용)             | 26.12.12.1 |
| `win_url_timeout`                   | number | 30               | 원격 사이트 대기 페이지 시간 초과 초수, 0: 직접 탐색 끄기                  | 26.12.12.1 |
| `wv_open_external_links_in_browser` | bool   | true             | 브라우저로 외부 링크 열기                                    | 26.11.11.1 |
| `wv_allow_downloads`                | bool   | true             | 다운로드 허용                                                | 26.11.11.1 |
| `wv_allow_file_urls`                | bool   | true             | 파일 링크 허용                                            | 26.11.11.1 |
| `wv_open_devtools_in_debug`         | bool   | true             | 디버깅 모드에서 디버그 창 자동 열기                              | 26.11.11.1 |
| `wv_remote_debugging_port`          | int    | null             | 원격 디버깅 포트                                            | 26.11.11.1 |
| `wv_drag_region_direct_target_only` | bool   | false            | 드래그 영역 매칭 모드                                        | 26.11.11.1 |
| `wv_webview2_runtime_path`          | string | null             | webview2 컴포넌트 경로                                       | 26.11.11.1 |
| `port`                              | int    | 0                | 로컬 서비스가 사용하는 포트 번호                                    | 26.11.11.1 |
| `ssl`                               | bool   | false            | 로컬 서비스는 ssl을 사용함                                        | 26.11.11.1 |
| `user_agent`                        | string | 시스템 기본값         | UserAgent 지정                                          | 26.11.11.1 |
| `private_mode`                      | bool   | false            | 관광 모드: 로컬 저장 등 브라우저 데이터 보존 안 함                    | 26.11.11.1 |
| `proxy_server`                      | string | null             | 프록시 서버 주소, Windows에서만 유효                         | 26.11.11.1 |
| `text_select`                       | bool   | true             | 선택한 페이지 문자 허용                                        | 26.11.11.1 |
| `dataless`                          | bool   | false            | 데이터 디렉터리를 생성하지 않으며, 창 위치 등 속성은 하드디스크에 저장되지 않음                    | 26.12.12.2 |

::: danger 주의
미니 앱 식별자는 중복을 피하기 위해 도구로 생성하십시오. `ayiyoyoyo` 또는 `_`로 시작하는 것은 보존 용도로 사용하며, 사용하지 마십시오.
:::

### js/ {#js}

이벤트 처리 스크립트를 저장합니다.

명명 규칙: `mainwin_on_<事件名>.js`

해당 이벤트가 발생할 때, 이 파일을 읽어 페이지에 삽입하여 실행합니다.

지원되는 이벤트:

| 이벤트      | 파일 이름                    | 발생 타이밍                    | 버전       |
|-----------|---------------------------|-----------------------------|------------|
| loaded    | `mainwin_on_loaded.js`    | 메인 창 로드가 완료된 후            | 26.11.11.1 |
| 표시됨     | `mainwin_on_shown.js`     | 메인 창이 표시된 후                | 26.11.11.1 |
| 최대화됨 | `mainwin_on_maximized.js` | 메인 창이 최대화된 후              | 26.11.11.1 |
| 축소됨 | `mainwin_on_minimized.js` | 메인 창이 축소된 후              | 26.11.11.1 |
| 복원됨  | `mainwin_on_restored.js`  | 메인 창이 최대화/축소 상태에서 복원된 후 | 26.11.11.1 |
| 이동됨     | `mainwin_on_moved.js`     | 메인 창이 이동된 후                | 26.11.11.1 |
| 크기 조정됨   | `mainwin_on_resized.js`   | 메인 창이 확대/축소된 후                | 26.11.11.1 |

이벤트 스크립트는 페이지의 `window`에 접근할 수 있으므로 DOM을 직접 조작하고 확장 함수를 호출할 수 있습니다.

::: tip 힌트
moved 및 resized 이벤트에 디더링 처리를 적용했습니다.

소스 코드를 제어할 수 없는 웹 페이지에 주입해야 하는 경우, mainwin_on_loaded.js에 작성할 수 있습니다.
:::

### webroot/

웹사이트의 루트 디렉터리로, 프론트엔드 리소스(HTML / CSS / JS / 이미지 등)를 저장합니다.

- **로컬 웹사이트를 패키징할 때**: `webroot/` 안에는 웹사이트 파일이 있고, `url`는 보통 `index.html`입니다.
- **원격 웹사이트를 패키징할 때**: `webroot/`는 없으며, `url`는 바로 원격 주소입니다.

### appchip.ico

미니 앱 아이콘, 선택 가능. `appchip.json`와 같은 디렉터리에 두면 되며, 설정에서 선언할 필요는 없습니다.

