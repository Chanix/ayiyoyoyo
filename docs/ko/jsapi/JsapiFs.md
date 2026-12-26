---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

파일 시스템 작업.

텍스트, 바이너리, 디렉터리 작업 등의 읽기/쓰기 기능을 제공하며, 현재 사용자의 권한으로 실행됨.

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

경로의 파일명 부분을 가져오기.

::: info 주의
예외가 발생하면 빈 문자열을 반환.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

| 반환값 | 설명 |
|:---|:---|
| string | 파일명, 실패 시 빈 문자열. |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

파일 또는 디렉터리 복사.

::: info 주의
파일은 shutil.copy2(메타데이터 유지)로 처리; 디렉터리는 shutil.copytree로 처리.
기본값은 overwrite=False이며, 대상이 이미 존재하면 실패합니다.
디렉터리에서 overwrite=True일 때 전체적으로 대상 디렉터리를 교체(병합하지 않음): 먼저 임시 디렉터리로 완전히 복사,
성공 후 다시 입력으로 변경; 실패 시 원래 대상 디렉터리는 그대로 유지되며, 절반의 내용은 나타나지 않습니다.
원본과 대상이 겹치는 경우(동일 경로 / 대상이 원본 내에 있음 / 원본이 대상 내에 있음) 거부됩니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| src | string | 원본 경로. |
| dst | string | 대상 경로. |
| overwrite | boolean | (선택) 대상이 이미 존재할 때 덮어쓰는지 여부. 기본값은 false입니다. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

경로의 부모 디렉터리 부분을 가져옵니다.

::: info 주의
예외가 발생하면 빈 문자열을 반환.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

| 반환값 | 설명 |
|:---|:---|
| string | 부모 디렉터리, 실패 시 빈 문자열이다. |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

경로가 존재하는지 판단한다.

::: info 주의
내부에서 OSError를 삼킨다; 권한 부족, 경로 불법 등의 경우도 False를 반환한다; path가 None 등 경로 값이 아닌 경우도 마찬가지로 False를 반환한다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 경로가 존재하는지 확인한다. |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

압축 파일(zip 또는 tar.gz)을 풀어낸다.

- \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\`를 지원한다; 구성원 경로 내의 슬래시는 모두 \`/\`로 처리된다,
\`strip\_top=True\`일 때 첫 번째 디렉터리를 제거한다 (zip과 tar 모두 적용됨)
- 먼저 완전히 검증한 후 풀어낸다(절대 경로 / \`..\` 횡단 / 구성원 유형: 일반 파일과 디렉터리만 허용;
tar는 모든 심볼 링크와 하드 링크를 별도로 거부한다; zip은 풀어낸 후 외부 속성을 따라 권한 비트를 복원한다)
- zip bomb 방지: 항목 수가 100000을 초과하거나 선언된 풀어내기 총 크기가 2 GiB를 초과하면 즉시 거부하고, 어떠한 파일도 생성하지 않는다
- 먼저 대상 디렉터리 옆의 임시 디렉터리로 풀어내고, 모든 작업이 성공한 후에만 전달한다: 대상이 존재하지 않을 때는 전체 이름을 변경한다;
대상이 이미 존재할 때는 파일 단위로 병합한다 (동명의 파일은 덮어쓰고, 기존 다른 파일들은 유지한다).
검증 또는 압축 해제 실패는 절반의 내용을 남기지 않으며, 기존 대상 디렉터리를 변경하지도 않습니다

::: info 주의
확장자에 따라 자동으로 구현을 선택하며, \*\*Windows의 zip과 Unix의 tar.gz 모두 지원\*>:
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| archive | string | 아카이브 파일 경로. |
| dest | string | 대상 디렉터리 (존재하지 않으면 자동으로 생성됨). |
| strip_top | boolean | (선택 사항) 첫 번째 레이어 디렉터리를 삭제할지 여부. 기본값은 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| files | number | 압축 해제된 파일 수 |
| dest | string | 대상 디렉터리 |
| msg | string | 결과 설명 |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

경로가 디렉터리인지 판단합니다.

::: info 주의
OSError를 내부에서 삭제하며, 권한 부족, 경로 불법 등의 경우에도 False를 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 경로가 디렉터리인가? |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

경로가 파일인지 판단.

::: info 주의
OSError를 내부에서 삭제하며, 권한 부족, 경로 불법 등의 경우에도 False를 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 경로가 파일인가? |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

경로를 결합.

::: info 주의
시스템 구분 기호로 결합하며, 불필요한 구분 기호는 자동 처리.
매개변수가 없거나 예외가 발생하면 빈 문자열을 반환.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| parts | string | 경로 조각, 가변 매개변수. |

| 반환값 | 설명 |
|:---|:---|
| string | 결합 결과, 실패 시 빈 문자열. |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

디렉터리 내용을 나열 (재귀 포함 안 함).

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 디렉터리 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| entries | array \| null | 항목 목록, 각 항목은 다음을 포함함: |
| name | string | 이름 |
| path | string | 전체 경로 |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | 바이트 수 (디렉터리는 0) |
| mtime | number | 수정 타임스탬프 |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

재귀적으로 디렉터리 생성 (필요한 모든 상위 디렉터리를 포함함).

::: info 주의
디렉터리가 이미 존재할 경우 오류 발생하지 않음.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 디렉터리 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| created | boolean | 이번에 새로 생성했는지 여부 (기존에 있으면 false) |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

바이너리 파일을 읽어 base64로 반환한다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 파일 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| base64 | string \| null | base64 내용 (성공 시) |
| size | number \| null | 바이트 수 (성공 시) |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

텍스트 파일을 읽는다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 파일 경로. |
| encoding | string | (선택 사항) 인코딩, 기본값 'utf-8-sig'. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| text | string \| null | 파일 내용 (성공 시) |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

파일 또는 빈 디렉터리를 삭제한다.

::: info 주의
경로가 존재하지 않을 경우 삭제된 것으로 간주하고 성공 반환.
디렉터리가 비어 있으면 실패하므로 rmtree를 사용하십시오.
시그널 링크(디렉터리로 향하는 것, 스팬 링크 포함)는 링크 자체만 삭제하고 링크 대상을 건드리지 않습니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

파일/디렉터리를 이름 바꾸거나 이동합니다.

::: info 주의
아래쪽은 os.replace입니다: 동일한 이름의 파일은 직접 덮어씁니다; 디렉터리를 이동할 때 대상은 존재하지 않거나 빈 디렉터리여야 합니다
(POSIX는 빈 디렉터리를 덮을 수 있지만, Windows에서는 대상 디렉터리가 이미 존재하면 실패합니다); 비어 있지 않은 디렉터리, 파일↔디렉터리, 디스크/볼륨 간 이동
의 이동 모두 실패하고 ok=false를 반환합니다(자동으로 복사+삭제로 변경되지 않습니다).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| src | string | 원본 경로. |
| dst | string | 대상 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

디렉터리와 그 내용을 재귀적으로 삭제합니다.

::: info 주의
경로가 존재하지 않을 경우 삭제된 것으로 간주하고 성공 반환.
시그널 링크(디렉터리로 향하는 것, 스팬 링크 포함)는 링크 자체만 삭제하고 그 안으로 들어가지 않습니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 디렉터리 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

파일의 sha256을 계산합니다(스트리밍 읽기로, 전체 파일을 메모리에 읽지 않습니다).

::: info 주의
다운로드한 업그레이드 패키지를 검증하는 데 사용됩니다: 먼저 해시를 계산한 후 목록에 있는 값과 비교하고, 일치해야만 압축을 풉니다.
기본적으로 매번 1MB를 읽으며, 25MB 패키지라도 메모리 피크가 발생하지 않습니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 파일 경로. |
| chunk_size | number | (선택) 각 읽기 시의 바이트 수, 기본값 1 MB, 범위 4 KB ~ 16 MB. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| sha256 | string | 십진수 소문자 해시摘要; 실패 시 빈 문자열 |
| size | number | 파일 바이트 수 |
| msg | string | 결과 설명 |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

경로의 메타정보를 가져옵니다.

::: info 주의
일반 경로는 심볼 링크를 따라갑니다 (Python \`stat\`와 동일); 공중 심볼 링크는 "존재하지 않음"으로 간주되지 않습니다——
ok=True를 반환하고, info는 해당 심볼 링크 자체의 정보입니다 (is_symlink=True, is_file/is_dir=False).
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 경로. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| info | object \| null | 메타정보, size / mtime / ctime / is_file / is_dir / is_symlink / mode 포함 |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

base64를 바이너리 파일에 씁니다 (원자적 쓰기).

::: info 주의
기본값 mkdir=False, 상위 디렉터리가 존재하지 않으면 오류 발생.
data URL 접두사(데이터:이미지/png;base64,xxx)와 호환됨.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 파일 경로. |
| b64 | string | base64 문자열. |
| mkdir | boolean | (선택 사항) 상위 디렉터리가 존재하지 않을 때 자동으로 생성할지 여부. 기본값 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| size | number \| null | 기록 바이트 수 (성공 시) |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

텍스트 파일 기록 (원자적 기록: 임시 파일 + 대체).

::: info 주의
기본값 mkdir=False, 상위 디렉터리가 존재하지 않으면 오류 발생.
일관적으로 utf-8로 기록하며 BOM은 기록하지 않음. 원자적 기록(임시 파일 + fsync + 대체), POSIX에서 원본 파일 권한을 유지함.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | 파일 경로. |
| text | string | 텍스트 내용. |
| encoding | string | (선택 사항) 인코딩, 기본값 'utf-8'. |
| mkdir | boolean | (선택 사항) 상위 디렉터리가 존재하지 않을 때 자동으로 생성할지 여부. 기본값 false. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |
| size | number \| null | 기록 바이트 수 (성공 시) |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

