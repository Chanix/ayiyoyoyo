---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

실행 시 정보 및 제어.

현재 애플리케이션 실행 중의 제어, 동적 리소스 정보 및 시스템 조회를 제공합니다.

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

현재 미니 앱을 종료합니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| retcode | number | (선택 사항) 프로세스 종료 코드, 기본값은 0. |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

시스템 시작 타임스탬프(Unix 시간)를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| number | 시스템 시작 타임스탬프(Unix 시간); 실패 시 예외를 발생시킵니다(Promise가 reject됨). |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

CPU 코어 수를 가져옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| logical | boolean | (선택 사항) true는 논리적 코어 수를 반환하고, false는 물리적 코어 수를 반환합니다. 기본값은 true입니다. |

| 반환값 | 설명 |
|:---|:---|
| number \| null | 코어 수; 가져오지 못할 경우 null입니다. |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

CPU 주파수를 가져옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| percpu | boolean | (선택 사항) true는 각 코어를 반환하고, false는 총계를 반환합니다. 기본값은 false입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | CPU 주파수; 실패 시 예외를 발생시킵니다(Promise가 reject됨). |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

CPU 사용률 백분율(즉시, 비블로킹) 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| percpu | boolean | (선택) true: 각 코어의 목록 반환, false: 총 사용률 반환. 기본값 false. |

| 반환값 | 설명 |
|:---|:---|
| number \| object | 사용률 백분율. |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

CPU 통계 정보(컨텍스트 전환, 중단 등) 가져오기.

| 반환값 | 설명 |
|:---|:---|
| object | CPU 통계 정보(컨텍스트 전환, 중단 등); 실패 시 예외 발생(Promise가 reject됨). |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

CPU 시간 통계 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| percpu | boolean | (선택 사항) true는 각 코어를 반환하고, false는 총계를 반환합니다. 기본값은 false입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | CPU 시간 통계; 실패 시 예외 발생(Promise가 reject됨). |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

CPU 시간 비율 통계(즉시) 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| percpu | boolean | (선택 사항) true는 각 코어를 반환하고, false는 총계를 반환합니다. 기본값은 false입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | CPU 시간 비율 통계(즉시); 실패 시 예외 발생(Promise가 reject됨). |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

디스크 IO 통계 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| per_disk | boolean | (선택) true: 각 디스크 반환, false: 총합 반환. 기본값 false. |
| nowrap | boolean | (선택) 카운터 필드를 namedtuple으로 패키징할지 여부. 기본값 true. |

| 반환값 | 설명 |
|:---|:---|
| object | 디스크 IO 통계; 실패 시 예외 발생 (Promise가 reject됨). |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

디스크 파티션 목록을 가져옴.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| all_disk | boolean | (선택) true: 페도스 파일 시스템(tmpfs 등) 포함, false: 물리 디스크만 포함. 기본값 false. |

| 반환값 | 설명 |
|:---|:---|
| object | 디스크 파티션 목록; 실패 시 예외 발생 (Promise가 reject됨). |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

지정된 경로가 있는 디스크의 사용 상황을 가져옴.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| path | string | (선택) 경로. null일 경우 베이스 데이터 디렉터리를 사용함. |

| 반환값 | 설명 |
|:---|:---|
| object | 지정된 경로가 있는 디스크의 사용 상황; 실패 시 예외 발생 (Promise가 reject됨). |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

시스템 평균 부하를 가져옵니다 (1분/5분/15분).

| 반환값 | 설명 |
|:---|:---|
| object \| null | (1분, 5분, 15분); 일부 플랫폼에서 지원하지 않을 경우 null 반환. |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

현재 네트워크 연결을 가져옵니다.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| kind | string | (선택 사항) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' 등. 기본값은 'inet'. |

| 반환값 | 설명 |
|:---|:---|
| object | 현재 네트워크 연결; 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

네트워크 카드 주소 목록을 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| object | 네트워크 카드 주소 목록; 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

네트워크 카드 상태를 가져옵니다 (업/오프, 속도 등).

| 반환값 | 설명 |
|:---|:---|
| object | 네트워크 카드 상태 (업/오프, 속도 등); 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

네트워크 IO 통계 가져오기.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| per_nic | boolean | (선택) true: 각 네트워크 카드 반환, false: 총합 반환. 기본값 false. |
| nowrap | boolean | (선택) 카운터 필드를 namedtuple으로 패키징할지 여부. 기본값 true. |

| 반환값 | 설명 |
|:---|:---|
| object | 네트워크 IO 통계; 실패 시 예외 발생 (Promise reject됨). |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

배터리 정보 가져오기. 배터리가 없거나 플랫폼이 지원하지 않을 경우 빈 dict 반환.

| 반환값 | 설명 |
|:---|:---|
| object | 배터리 정보. 배터리가 없거나 플랫폼이 지원하지 않을 경우 빈 dict 반환. |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

팬 속도 가져오기. 플랫폼/하드웨어가 지원하지 않을 경우 빈 dict 반환.

| 반환값 | 설명 |
|:---|:---|
| object | 팬 속도. 플랫폼/하드웨어가 지원하지 않을 경우 빈 dict 반환. |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## getSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

온도 센서 데이터 가져오기. 플랫폼/하드웨어가 지원하지 않을 경우 빈 dict 반환.

| 매개변수 | 유형 | 설명 |
|:---|:---|:---|
| fahrenheit | boolean | (선택) true는 화씨를 반환합니다. 기본값은 false입니다. |

| 반환값 | 설명 |
|:---|:---|
| object | 온도 센서 데이터. 플랫폼/하드웨어가 지원하지 않을 때 빈 dict를 반환합니다. |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

스왑 파티션 정보를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| object | 스왑 파티션 정보; 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

현재 로그인 사용자 목록을 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| object | 현재 로그인 사용자 목록; 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

가상 메모리 정보를 가져옵니다.

| 반환값 | 설명 |
|:---|:---|
| object | 가상 메모리 정보; 실패 시 예외를 발생시킵니다 (Promise가 reject됨). |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

빈 작업.

어떠한 논리도 없이 바로 반환합니다. 다음에 사용할 수 있습니다:
- jsapi가 올바르게 등록되었는지, bridge가 연결되어 있는지 확인합니다.
- 최소 호출로서 bridge의 왕복 시간을 한 번 측정합니다.

100회 실행하여 평균 소요 시간을 얻습니다:

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

