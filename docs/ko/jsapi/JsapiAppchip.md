---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

미니 앱을 관리하며, 실행, 설치, 제거, 패키징 등을 포함합니다.

::: warning 경고
이 모듈은 ayiyoyoyo 전용으로 제공되며, 필요하지 않다면 사용하지 마십시오.
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

지정된 미니 앱에 새 버전이 있는지 확인합니다 (검사만 수행하며 다운로드나 설치는 하지 않습니다).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 검사 프로세스가 완료되었는지 확인 (네트워크 또는 형식 오류일 경우 false). |
| appchip_id | string \| null | 미니 앱 식별자. |
| current | string \| null | 로컬 버전. |
| latest | string \| null | 업데이트 소스의 버전. |
| has_update | boolean | 업그레이드할 수 있는지 여부. |
| source | string \| null | 인터페이스에 표시할 수 있도록 소스 도메인 이름을 업데이트합니다. |
| msg | string | 설명 텍스트. |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

새로운 소응용을 생성합니다 (빈 골조부터 시작).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| config | object | 미니 앱 구성에는 id와 name이 반드시 포함되어야 합니다. |

| 반환값 | 설명 |
|:---|:---|
| object | 생성 결과로 ok / id / msg / path / icon이 포함됩니다. |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

새로운 소응용(로컬 웹사이트 패키지) 생성.

지정된 로컬 웹사이트 디렉터리를 전체적으로 새 미니 앱의 webroot/ 아래로 복사하되, 입구는 index.html로 고정합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| config | object | 미니 앱 구성, 필드는 아래 @example 참조. |
| src_dir | string | 로컬 웹사이트 디렉터리의 전체 경로. |

| 반환값 | 설명 |
|:---|:---|
| object | 생성 결과로 ok / id / msg / path / icon이 포함됩니다. |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

새 미니 앱을 생성합니다(원격 웹사이트를 패키징).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| config | object | 미니 앱 구성, 필드는 아래 @example 참조. |

| 반환값 | 설명 |
|:---|:---|
| object | 생성 결과로 ok / id / msg / path / icon이 포함됩니다. |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

지정된 미니 앱이 이미 설치되어 있는지 확인합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | 미니 앱 식별자 |

| 반환값 | 설명 |
|:---|:---|
| boolean | 미니 앱이 존재하는지 여부. |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

지정된 미니 앱의 프로그램 디렉터리를 가져옵니다.

::: info 주의
경로는 규칙에 따라만 결합되며, 지정된 미니 앱이 실제로 존재하는지 확인하지 않습니다.
내장 미니 앱은 디스크 디렉터리가 없으며, None을 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| string \| null | 미니 앱 디렉터리의 절대 경로; 내장 미니 앱은 null을 반환합니다. |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

지정된 미니 앱의 데이터 디렉터리를 가져옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| string | 미니 앱 데이터 디렉터리의 절대 경로입니다. |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

지정된 미니 앱의 브라우저 컨트롤 데이터 디렉터리를 가져옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| string | 미니 앱 브라우저 컨트롤 데이터 디렉터리의 절대 경로입니다. |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

원격 웹사이트의 제목, 설명 및 아이콘 후보를 탐지합니다(읽기 전용, 파일 쓰기 불가).

정적 HTML/아이콘만 가져오며 페이지 JS는 실행하지 않습니다; 요청 및 리디렉션은 공용 네트워크 주소 검증을 거칩니다,
타임아웃 및 응답 크기를 제한합니다. 탐지 실패 시 예외를 발생시키지 않으며, 반환값의 ok는 false입니다; 호출 측
그럼에도 suggested\_name과 suggested\_id를 사용하여 계속 생성할 수 있습니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| url | string | 탐지할 웹사이트 주소는 http:// 또는 https://로 시작해야 합니다. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
|  |  | site_name, icons, suggested_name, suggested_id, warnings, msg; |
|  |  | 아이콘 각 항목은 url, source, sizes, preview_png (64px PNG의 data URL)을 포함한다. |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

지정된 웹 주소에서 미니 앱을 설치합니다(덮어쓰기 설치). 링크는 zip 직접 링크일 수도 있고, update.json 업데이트 목록일 수도 있습니다.

::: info 주의
- 링크 내용을 자동으로 인식: 다운로드된 내용이 합법적인 업데이트 목록(version / url / sha256 포함)일 경우,
목록 프로세스에 따라 처리——목록의 url이 지시하는 zip을 다운로드하고, sha256(그리고 목록에서 제공된 경우 size도)를 검증합니다,
그리고 패키지 내 appchip.json의 version이 목록과 일치하는지 확인합니다; 그렇지 않으면 zip 직접 링크로 설치합니다.
- 업데이트 목록 주소는 appchip.json의 \`update\_url\`입니다: 동일한 링크는 처음 설치 시에도 사용할 수 있으며,
「업데이트 확인」에도 사용할 수 있습니다.
- 이는 명시적인 설치 동작입니다: 이미 설치된 경우 덮어쓰기 재설치 또는 기존 버전으로 되돌리는 것이 허용됩니다(checkUpdate는 오직 업그레이드만 가능, 다운그레이드는 불가능).
- 프로그램 디렉터리만 교체하며, 미니 앱의 데이터 디렉터리와 webview 데이터 디렉터리는 그대로 유지됩니다; 어떤 단계에서도 실패해도 기존 프로그램 디렉터리는 변경되지 않습니다.
- GitHub 주소 직접 링크에 실패할 경우 자동으로 가속 노드를 시도하여 재시도합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| url | string | zip 파일의 다운로드 주소 또는 update.json(업데이트 목록)의 주소. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| version | string \| null | 실제 설치된 버전(패키지 내 appchip.json의 version). |
| previous | string \| null | 설치 전에 이미 설치된 버전; 첫 설치 시 null. |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

zip 파일에서 미니 앱을 설치(덮어쓰기 설치).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| zip_file | string | zip 파일 경로. |

| 반환값 | 설명 |
|:---|:---|
| object | 설치 결과, ok / id / msg 포함. |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

지정된 미니 앱의 새 버전을 다운로드하여 설치(프로그램 디렉터리를 덮어쓰고 데이터 디렉터리는 유지).

::: info 주의
전 과정은 임시 디렉터리에서 완료되며, 어느 단계에서 실패해도 기존 프로그램 디렉터리는 변경되지 않습니다:
update.json 가져오기 → zip 다운로드 → sha256 검증 / 크기 확인 → 패키지 내 id 및 버전 검증
→ 덮어쓰기 설치(기존 디렉터리 이동, 실패 시 롤백).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |
| expect_version | string | (선택) 사용자가 확인한 대상 버전. 전달 시 업데이트 소스와 함께 사용됨 |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 설치가 성공했는지 확인. |
| appchip_id | string \| null | 미니 앱 식별자. |
| previous | string \| null | 업그레이드 전 버전. |
| version | string \| null | 실제 설치된 버전. |
| msg | string | 설명 텍스트. |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

동일 디렉터리 내에 DEBUG 버전(Kit) 실행 파일이 존재하는지 판단.

| 반환값 | 설명 |
|:---|:---|
| boolean | Kit 버전 사용 가능 여부. |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

설치된 모든 미니 앱 목록을 가져오기('_'로 시작하는 미니 앱 제외).

| 반환값 | 설명 |
|:---|:---|
| array | 미니 앱 ID 순으로 정렬된 객체 목록. |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

설치된 미니 앱을 배포 가능한 zip 파일로 패키징.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | 미니 앱 식별자. |
| out_dir | string | 출력 디렉터리의 전체 경로. |

| 반환값 | 설명 |
|:---|:---|
| object | 패키징 결과, ok / id / msg / path / size / overwritten 포함. |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

지정된 미니 앱의 데이터 디렉터리 내용을 비우고 디렉터리 자체는 유지.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | 결과, ok / id / msg 포함. |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

지정된 미니 앱의 브라우저 데이터 디렉터리 내용을 비우고 디렉터리 자체는 유지.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | 결과, ok / id / msg 포함. |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

지정된 미니 앱을 독립 프로세스로 실행 (종료를 기다리지 않음).

in\_debug\_mode에 따라 생산 버전 또는 DEBUG 버전(Kit) 실행 파일을 선택하여 실행:
- in\_debug\_mode=True → 동일 디렉터리의 xxxKit 버전을 시작;
- in\_debug\_mode=False → 현재 실행 파일(생산 버전)을 시작;
- in\_debug\_mode=None → ayiyoyoyo.is\_debug를 가져옴 (기본 동작).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |
| params | string | (선택 사항) 추가 명령줄 매개변수, shell 규칙에 따라 해석. 기본값은 "". |
| in_debug_mode | boolean | (선택) DEBUG 모드로 실행할지 여부. |

| 반환값 | 설명 |
|:---|:---|
| number | 새로 실행되는 미니 앱의 프로세스 번호 (PID). |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

지정된 미니 앱을 실행하고 완료를 기다린 후 실행 결과를 반환.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | (선택 사항) 미니 앱 식별자. 기본값은 null(즉, 현재 미니 앱)입니다. |
| params | string | (선택 사항) 추가 명령줄 매개변수, shell 규칙에 따라 해석. 기본값은 "". |
| in_debug_mode | boolean | (선택) DEBUG 모드로 실행할지 여부. |

| 반환값 | 설명 |
|:---|:---|
| object | 실행 결과, retcode / stdout / stderr 포함. |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

미니 앱의 태그를 설정하고 appchip.json에 다시 기록.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | 미니 앱 식별자 |
| tags | array | 태그 목록; 자동으로 공백 제거 및 중복 제거; 최대 16개, 각각 12자 이하 |

| 반환값 | 설명 |
|:---|:---|
| object | 설정 결과, ok / id / tags / msg 포함 |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

지정된 미니 앱을 제거.

- purge가 True일 때, 미니 앱의 프로그램 패키지, 데이터 디렉터리 및 Webview 데이터 디렉터리를 삭제합니다;
- purge가 False일 때, 프로그램 패키지만 삭제하고 데이터는 유지합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| appchip_id | string | 미니 앱 식별자. |
| purge | boolean | (선택) 모든 관련 데이터를 완전히 삭제할지 여부. 기본값은 false입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | 제거 결과, ok / id / msg 포함. |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

