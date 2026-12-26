---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

프로세스 관리 및 조작.

외부 프로그램 실행, 프로세스 조회 및 제어 시스템을 위한 기능 제공.

::: info 주의
프로세스 종료와 관련된 인터페이스(kill / terminate / suspend)는 파괴적임,
호출자는 대상 프로세스를 직접 확인해야 함. 모든 메서드는 통일된 구조를 반환하며, 실패할 경우
예외를 발생시키지 않고 ok=False를 반환함.
:::
::: danger 위험
이 모듈을 통해 임의의 프로세스를 종료할 수 있습니다(사용자 권한 내), 사용 위험은 본인 부담.
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

지정된 실행 파일을 실행합니다(대기하지 않음), 프로세스 번호를 반환합니다.

::: info 주의
bin\_name이 명령 이름(절대 경로가 아닌)일 경우 PATH에 포함되어야 합니다;
cmd 내장 명령(예: dir, echo)은 \`cmd /c\`를 통해 직접 호출해야 합니다.
params는 POSIX 셸 규칙에 따라 해석되며, Windows 경로에 공백이 포함된 경우 따옴표로 묶어야 합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| bin_name | string | 실행 파일 경로 또는 명령 이름. |
| params | string \| array | (선택 사항) 추가 명령줄 매개변수. 문자열은 셸 규칙에 따라 해석됨 |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| pid | number \| null | 프로세스 번호 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

지정된 실행 파일을 실행하고 종료를 기다린 후, 실행 결과를 반환합니다.

::: info 주의
bin\_name이 명령 이름(절대 경로가 아닌)일 경우 PATH에 포함되어야 합니다;
cmd 내장 명령(예: dir, echo)은 \`cmd /c\`를 통해 직접 호출해야 합니다.
params 문자열은 셸 규칙에 따라 해석되며(Windows에서 백슬래시는 경로 문자 그대로 유지되고, 공백이 포함된 경우 따옴표로 묶어야 함),
문자열 배열을 직접 전달할 수도 있습니다 (분해하지 않고, 추천).
출력은 본체 인코딩/UTF-8에 따라 자동 인식 및 디코딩되며 (더 이상 하드코딩된 utf-8은 사용하지 않음).
타임아웃을 초과하면 하위 프로세스를 종료하고 ok=false(메시지는 'Timeout'로 시작)를 반환합니다.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| bin_name | string | 실행 파일 경로 또는 명령 이름. |
| params | string \| array | (선택) 추가 명령줄 매개변수. 기본값은 ""입니다. |
| timeout | number | (선택) 대기 시간 초과 (초). 기본값 null은 계속 기다림을 의미합니다. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 실행에 성공했는지 여부 (종료 코드가 0인 것을 의미하지 않음) |
| retcode | number \| null | 프로세스 반환 코드 |
| stdout | string | 표준 출력 |
| stderr | string | 표준 오류 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

지정된 프로세스가 존재하는지 확인합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

| 반환값 | 설명 |
|:---|:---|
| boolean | 프로세스가 존재하는지 여부. |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

지정된 프로세스의 상세 정보를 가져오기.

::: info 주의
info는 psutil.Process.as\_dict()의 결과이며, 필드 이름은 psutil 문서 참조, 버전 간에 변경될 수 있음.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| info | object \| null | 프로세스 정보 사전 (psutil의 as\_dict 결과) |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

지정된 프로세스를 강제 종료하기.

::: info 주의
UNIX에서 SIGKILL를 전송; Windows에서는 TerminateProcess을 사용.
:::
::: danger 위험
프로세스는 데이터를 저장할 기회도 주지 않고 즉시 종료됨.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

현재 모든 프로세스의 PID 목록을 가져오기.

| 반환값 | 설명 |
|:---|:---|
| array | 프로세스 번호 목록. |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

지정된 프로세스를 재개하기.

::: info 주의
UNIX에서 SIGCONT 전송; Windows에서 모든 스레드 복구.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

지정된 프로세스에 신호 전송.

::: info 주의
UNIX에서는 os.kill(pid, sig)과 동일.
Windows에서는 SIGTERM, CTRL\_C\_EVENT, CTRL\_BREAK\_EVENT만 지원되며,
여기서 SIGTERM은 kill()의 별칭으로 간주됨.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |
| signal | number | 신호 값(signal 모듈 상수 참조). |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

지정된 프로세스를 중단.

::: info 주의
UNIX에서 SIGSTOP 전송; Windows에서 모든 스레드 중단.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

지정된 프로세스 종료.

::: info 주의
UNIX에서 SIGTERM 전송; Windows에서는 kill()과 동일.
:::

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| pid | number | 프로세스 번호. |

반환값: `object`

| 필드 | 유형 | 설명 |
|:---|:---|:---|
| ok | boolean | 성공했는지 여부 |
| msg | string | 결과 설명 |

```javascript
const res = await __A.process.terminate(1234);
```

