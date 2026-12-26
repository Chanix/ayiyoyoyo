---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

Runtime information and control.

Provides control over the current application runtime, dynamic resource information, and system queries.

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

Exit the current mini-app.

| Parameters | Type | Description |
|:---|:---|:---|
| retcode | number | (Optional) Process exit code, default is 0. |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

Get the system boot timestamp (Unix time).

| Return value | Description |
|:---|:---|
| number | System boot timestamp (Unix time); throw an exception on failure (Promise rejected). |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

Get the number of CPU cores.

| Parameters | Type | Description |
|:---|:---|:---|
| logical | boolean | (Optional) true returns the logical core count, false returns the physical core count. Default is true. |

| Return value | Description |
|:---|:---|
| number \| null | Core count; null if unavailable. |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

Get CPU frequency.

| Parameters | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optional) true returns per core, false returns total. Default is false. |

| Return value | Description |
|:---|:---|
| object | CPU frequency; throw an exception on failure (Promise is rejected). |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

Get CPU usage percentage (instantaneous, non-blocking).

| Parameters | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optional) true returns a list of each core; false returns total usage. Default is false. |

| Return value | Description |
|:---|:---|
| number \| object | Usage percentage. |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

Get CPU statistics (context switches, interrupts, etc.).

| Return value | Description |
|:---|:---|
| object | CPU statistics (context switches, interrupts, etc.); throw an exception on failure (Promise is rejected). |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

Get CPU time statistics.

| Parameters | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optional) true returns per core, false returns total. Default is false. |

| Return value | Description |
|:---|:---|
| object | CPU time statistics; throw an exception on failure (Promise is rejected). |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

Get CPU time percentage statistics (instantaneous).

| Parameters | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optional) true returns per core, false returns total. Default is false. |

| Return value | Description |
|:---|:---|
| object | CPU time percentage statistics (instantaneous); throw an exception on failure (Promise is rejected). |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

Get disk IO counters.

| Parameters | Type | Description |
|:---|:---|:---|
| per_disk | boolean | (Optional) true returns per disk; false returns total. Default: false. |
| nowrap | boolean | (Optional) Whether to wrap the counter field as a namedtuple. Default: true. |

| Return value | Description |
|:---|:---|
| object | Disk IO counters; throws an exception on failure (Promise is rejected). |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

Get list of disk partitions.

| Parameters | Type | Description |
|:---|:---|:---|
| all_disk | boolean | (Optional) true includes pseudo-filesystems (tmpfs, etc.); false contains only physical disks. Default: false. |

| Return value | Description |
|:---|:---|
| object | List of disk partitions; throws an exception on failure (Promise is rejected). |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

Get usage of the disk where the specified path resides.

| Parameters | Type | Description |
|:---|:---|:---|
| path | string | (Optional) Path. Use base data directory when null. |

| Return value | Description |
|:---|:---|
| object | Specifies disk usage for the specified path; throws exception on failure (Promise rejected). |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

Gets system average load (1/5/15 minutes).

| Return value | Description |
|:---|:---|
| object \| null | (1min, 5min, 15min); returns null if some platforms do not support it. |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

Gets current network connections.

| Parameters | Type | Description |
|:---|:---|:---|
| kind | string | (Optional) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all', etc. Default is 'inet'. |

| Return value | Description |
|:---|:---|
| object | Current network connection; throws exception on failure (Promise rejected). |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

Gets list of network interface addresses.

| Return value | Description |
|:---|:---|
| object | List of network interface addresses; throws exception on failure (Promise rejected). |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

Get network interface status (whether up, speed, etc.).

| Return value | Description |
|:---|:---|
| object | Network interface status (whether up, speed, etc.); throw an exception on failure (Promise rejected). |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

Get network IO statistics.

| Parameters | Type | Description |
|:---|:---|:---|
| per_nic | boolean | (Optional) true returns per-network interface; false returns total. Default is false. |
| nowrap | boolean | (Optional) Whether to wrap the counter field as a namedtuple. Default: true. |

| Return value | Description |
|:---|:---|
| object | Network IO statistics; throw an exception on failure (Promise rejected). |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

Get battery information. Return an empty dict when no battery or the platform does not support it.

| Return value | Description |
|:---|:---|
| object | Battery information. Return an empty dict when no battery or the platform does not support it. |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

Get fan speed. Return an empty dict when the platform/hardware does not support it.

| Return value | Description |
|:---|:---|
| object | Fan speed. Return an empty dict when the platform/hardware does not support it. |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## getSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

Obtain temperature sensor data. Return an empty dict if the platform/hardware does not support it.

| Parameters | Type | Description |
|:---|:---|:---|
| fahrenheit | boolean | (Optional) true returns Fahrenheit. Default is false. |

| Return value | Description |
|:---|:---|
| object | Temperature sensor data. Return an empty dict if the platform/hardware does not support it. |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

Obtain swap partition information.

| Return value | Description |
|:---|:---|
| object | Swap partition information; throw an exception on failure (Promise is rejected). |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

Obtain the list of currently logged-in users.

| Return value | Description |
|:---|:---|
| object | List of currently logged-in users; throw an exception on failure (Promise is rejected). |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

Obtain virtual memory information.

| Return value | Description |
|:---|:---|
| object | Virtual memory information; throw an exception on failure (Promise is rejected). |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

Empty operation.

No logic, return directly. Can be used for:
- Verifying whether jsapi is correctly registered and whether the bridge is connected.
- As a minimal call, measure the time taken for one bridge round-trip.

Run 100 times to get the average time taken:

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

