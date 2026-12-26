---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

파일 다운로드, 동기 결과, 순차 조회 가능한 진행 상황 및 취소 기능 제공.

설계 요점:
- download은 다운로드 완료까지 블록되며 {ok, path, size, error}을 반환하고, 프론트엔드는 직접 await합니다.
- download은 bridge 작업 스레드에서 실행되며 어떤 GUI도 건드리지 않고, 스레드 안전합니다.
- progress()은 락이 걸린 딕셔너리를 읽기 전용으로 제공하며, download이 블록되는 동안에도 동시에 호출될 수 있습니다.
- cancel()은 취소 플래그를 설정하며, 다운로드 스레드는 다음 루프 읽기 사이클 검사 후 중단됩니다.
- 동일한 시점에는 하나의 다운로드만 허용됨: download을 동시에 호출하면 즉시 error='Another download is in progress.'이 반환됩니다.
- 지정된 Referer를 지원합니다.
- 파일명 출처 우선순위: 명시적 file_name > Content-Disposition > URL 경로.
- overwrite=True(기본값)일 때 동일한 이름의 파일을 덮어쓰며; overwrite=False일 때 자동으로 (1), (2) 접미사를 추가합니다.

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

요청을 현재 다운로드를 취소합니다.

취소 표시만 설정하며, 실제 중단은 다운로드 스레드의 다음 읽기 루프 검사 시 발생합니다.
read() 자체가 socket에서 블록되며, 최대 한 블록 읽기 시간 또는 타임아웃까지 기다립니다.

| 반환값 | 설명 |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

파일을 동기적으로 다운로드하며, 끝날 때까지 블록된 후에만 반환합니다.

::: info 주의
파일명 출처 우선순위: 명시적 file_name > Content-Disposition > URL 경로.
저장 디렉터리는 save_dir에 의해 결정되며, 비어 있을 경우 현재 작업 디렉터리를 사용합니다.
다운로드 중에는 먼저 임시 파일을 쓰고, 최종 파일명이 확정된 후 원자적으로 이름을 바꿉니다.
overwrite=True(기본값)일 때 동일한 이름의 파일을 덮어쓰며; overwrite=False일 때 자동으로 (1), (2) 접미사를 추가합니다.
동일한 시점에 하나의 다운로드만 허용되며, 이미 진행 중인 다운로드는 즉시 error='Another download is in progress.'을 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| url | string | 다운로드 주소는 http/https만 지원됩니다. |
| file_name | string | (선택) 파일명 또는 절대 경로. 비어 있을 경우 서버 또는 URL에 의해 결정됨. |
| save_dir | string | (선택) 저장 디렉터리. 비어 있을 경우 현재 작업 디렉터리를 사용함. |
| referer | string | (선택) Referer 헤더, 비어 있을 경우 전송하지 않음. |
| overwrite | boolean | (선택) 대상 파일이 이미 존재할 경우 덮어쓰기 여부. 기본값은 true. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| path | string \| null | 실제 저장되는 절대 경로, 실패 시 null |
| size | number \| null | 파일 바이트 수, 실패 시 null |
| error | string | 오류 메시지, 성공 시는 빈 문자열; 취소 시는 '사용자가 취소함.' |

```javascript
const res = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    'https://example.com/page.html');
// 不覆盖同名文件
const res2 = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    '', '', false);
```

## progress() <Badge type="tip" text="Since 26.12.12.1" /> {#progress}

현재 다운로드 진행률을 가져옵니다.

download가 차단되는 동안 병렬로 호출될 수 있습니다. 반환 값은 스냅샷입니다.

| 반환값 | 설명 |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

