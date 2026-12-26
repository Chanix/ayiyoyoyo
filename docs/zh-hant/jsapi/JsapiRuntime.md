---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

運行時資訊與控制。

提供當前應用程式運行時的控制、動態資源資訊及系統查詢。

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

退出目前的小應用程式。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| retcode | number | （選用）進程退出碼，預設為 0。 |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

取得系統啟動時間戳（Unix 時間）。

| 返回值 | 說明 |
|:---|:---|
| number | 系統啟動時間戳（Unix 時間）；失敗時會擲異常（Promise 被 reject）。 |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

取得 CPU 核心數。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| logical | boolean | (可選) true 返回邏輯核心數，false 返回物理核心數。預設為 true。 |

| 返回值 | 說明 |
|:---|:---|
| number \| null | 核心數；無法取得時為 null。 |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

取得 CPU 頻率。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| percpu | boolean | (可選) true 返回每個核心，false 返回總數。預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | CPU 頻率；失敗時會擲異常（Promise 被 reject）。 |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

取得 CPU 使用率百分比（即時，非阻塞）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| percpu | boolean | （可選）true 返回每個核心的列表，false 返回總使用率。預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| number \| object | 使用率百分比。 |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

取得 CPU 統計資訊（上下文切換、中斷等）。

| 返回值 | 說明 |
|:---|:---|
| object | CPU 統計資訊（上下文切換、中斷等）；失敗時會擲異常（Promise 被 reject）。 |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

取得 CPU 時間統計。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| percpu | boolean | (可選) true 返回每個核心，false 返回總數。預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | CPU 時間統計；失敗時會擲異常（Promise 被 reject）。 |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

取得 CPU 時間佔比統計（即時）。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| percpu | boolean | (可選) true 返回每個核心，false 返回總數。預設為 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | CPU 時間佔比統計（即時）；失敗時會擲異常（Promise 被 reject）。 |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

取得磁碟 IO 統計。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| per_disk | boolean | (可選) true 返回每個磁碟，false 返回總計。預設 false。 |
| nowrap | boolean | (可選) 是否將計數器欄位包裝成 namedtuple。預設 true。 |

| 返回值 | 說明 |
|:---|:---|
| object | 磁碟 IO 統計；失敗時拋異常（Promise 被 reject）。 |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

取得磁碟分割區清單。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| all_disk | boolean | (可選) true 包含虛擬檔案系統（tmpfs 等），false 只含物理磁碟。預設 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | 磁碟分割區清單；失敗時拋異常（Promise 被 reject）。 |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

取得指定路徑所在磁碟的使用情況。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| path | string | (可選) 路徑。為 null 時用基座資料目錄。 |

| 返回值 | 說明 |
|:---|:---|
| object | 指定路徑所在磁碟的使用情況；失敗時拋異常（Promise 被 reject）。 |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

取得系統平均負載（1/5/15分鐘）。

| 返回值 | 說明 |
|:---|:---|
| object \| null | (1分鐘, 5分鐘, 15分鐘)；部分平台不支持時返回 null。 |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

取得當前網路連線。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| kind | string | (可選) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' 等。預設為 'inet'。 |

| 返回值 | 說明 |
|:---|:---|
| object | 當前網路連線；失敗時拋異常（Promise 被 reject）。 |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

取得網卡地址清單。

| 返回值 | 說明 |
|:---|:---|
| object | 網卡地址清單；失敗時拋異常（Promise 被 reject）。 |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

取得網卡狀態（是否 up、速率等）。

| 返回值 | 說明 |
|:---|:---|
| object | 網卡狀態（是否 up、速率等）；失敗時拋異常（Promise 被 reject）。 |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

取得網路 IO 統計。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| per_nic | boolean | (可選) true 返回每個網卡，false 返回總計。預設為 false。 |
| nowrap | boolean | (可選) 是否將計數器欄位包裝成 namedtuple。預設 true。 |

| 返回值 | 說明 |
|:---|:---|
| object | 網路 IO 統計；失敗時拋異常（Promise 被 reject）。 |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

取得電池資訊。若沒有電池或平台不支援時，返回空字典。

| 返回值 | 說明 |
|:---|:---|
| object | 電池資訊。若無電池或平台不支援，則返回空字典。 |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

取得風扇轉速。若平台/硬體不支援則返回空字典。

| 返回值 | 說明 |
|:---|:---|
| object | 風扇轉速。若平台/硬體不支援則返回空字典。 |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## 取得感測器溫度（華氏度）<Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

取得溫度感測器資料。若平台/硬體不支援，則返回空字典。

| 參數 | 類型 | 說明 |
|:---|:---|:---|
| fahrenheit | boolean | (可選) true 返回華氏度。預設 false。 |

| 返回值 | 說明 |
|:---|:---|
| object | 溫度感測器資料。若平台/硬體不支援則返回空字典。 |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

取得交換區域資訊。

| 返回值 | 說明 |
|:---|:---|
| object | 交換區域資訊；失敗時會抛出异常（Promise 被 reject）。 |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

取得目前登入用戶清單。

| 返回值 | 說明 |
|:---|:---|
| object | 目前登入用戶清單；失敗時會抛出异常（Promise 被 reject）。 |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

取得虛擬記憶體資訊。

| 返回值 | 說明 |
|:---|:---|
| object | 虛擬記憶體資訊；失敗時會抛出异常（Promise 被 reject）。 |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

空操作。

沒有任何邏輯，直接返回。可用於：
- 驗證 jsapi 是否已正確註冊、bridge 是否連通。
- 作為最小呼叫，測量一次 bridge 往返的耗時。

執行 100 次，獲取平均耗費時間：

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

