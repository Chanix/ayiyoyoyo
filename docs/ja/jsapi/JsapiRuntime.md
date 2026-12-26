---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

実行時情報と制御。

現在のアプリケーション実行時の制御、動的リソース情報、システムクエリを提供する。

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

現在のミニアプリを終了する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| retcode | number | （オプション）プロセス終了コード、デフォルトは 0。 |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

システム起動タイムスタンプ（Unix時間）を取得する。

| 戻り値 | 説明 |
|:---|:---|
| number | システム起動タイムスタンプ（Unix時間）；失敗時は例外を投げる（Promise が rejectされる）。 |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

CPUコア数を取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| logical | boolean | （オプション）true の場合は論理コア数を返し、false の場合は物理コア数を返す。デフォルトは true。 |

| 戻り値 | 説明 |
|:---|:---|
| number \| null | コア数；取得できない場合は null。 |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

CPU周波数を取得。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| percpu | boolean | （オプション）true：各コアを返す、false：合計を返す。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| object | CPU周波数；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

CPU利用率パーセンテージを取得（瞬間的、非ブロッキング）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| percpu | boolean | （オプション）true：各コアのリストを返す、false：合計利用率を返す。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| number \| object | 利用率パーセンテージ。 |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

CPU統計情報を取得（コンテキストスワップ、割り込みなど）。

| 戻り値 | 説明 |
|:---|:---|
| object | CPU統計情報（コンテキストスワップ、割り込みなど）；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

CPU時間統計を取得。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| percpu | boolean | （オプション）true：各コアを返す、false：合計を返す。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| object | CPU時間統計；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

CPU時間のパーセンテージ統計を取得（瞬間値）。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| percpu | boolean | （オプション）true：各コアを返す、false：合計を返す。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| object | CPU時間のパーセンテージ統計（瞬間値）；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

ディスクIO統計を取得。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| per_disk | boolean | （オプション）true：各ディスクを返す、false：合計を返す。デフォルトはfalse。 |
| nowrap | boolean | （オプション）カウンターフィールドをnamedtupleに包装するかどうか。デフォルトはtrue。 |

| 戻り値 | 説明 |
|:---|:---|
| object | ディスクIO統計；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

ディスクパーティションリストを取得。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| all_disk | boolean | (オプション) true は仮想ファイルシステム（tmpfs など）を含む、false は物理ディスクのみを含む。デフォルトは false。 |

| 戻り値 | 説明 |
|:---|:---|
| object | ディスクパーティション一覧；失敗時には例外を投げる（Promise が reject される）。 |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

指定パスに属するディスクの使用状況を取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| path | string | (オプション) パス。null の場合はベースデータディレクトリを使用する。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 指定パスに属するディスクの使用状況；失敗時には例外を投げる（Promise が reject される）。 |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

システムの平均負荷（1/5/15分）を取得する。

| 戻り値 | 説明 |
|:---|:---|
| object \| null | (1min, 5min, 15min)；一部のプラットフォームではサポートされていない場合は null を返す。 |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

現在のネットワーク接続を取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| kind | string | (オプション) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' など。デフォルトは 'inet'。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 現在のネットワーク接続；失敗時には例外を投げる（Promise が reject される）。 |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

ネットワークカードアドレスリストを取得する。

| 戻り値 | 説明 |
|:---|:---|
| object | ネットワークカードアドレスリスト；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

ネットワークカードの状態を取得する（オンかどうか、速度など）。

| 戻り値 | 説明 |
|:---|:---|
| object | ネットワークカードの状態（オンかどうか、速度など）；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

ネットワークIO統計を取得する。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| per_nic | boolean | （オプション）true：各ネットワークカードを返す、false：合計を返す。デフォルトはfalse。 |
| nowrap | boolean | （オプション）カウンターフィールドをnamedtupleに包装するかどうか。デフォルトはtrue。 |

| 戻り値 | 説明 |
|:---|:---|
| object | ネットワークIO統計；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

バッテリー情報を取得する。バッテリーがない場合やプラットフォームがサポートしていない場合は空dictを返す。

| 戻り値 | 説明 |
|:---|:---|
| object | バッテリー情報。バッテリーがない場合やプラットフォームがサポートしていない場合は空dictを返す。 |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

ファン回転数を取得。プラットフォーム/ハードウェアがサポートしていない場合は空のdictを返す。

| 戻り値 | 説明 |
|:---|:---|
| object | ファン回転数。プラットフォーム/ハードウェアがサポートしていない場合は空のdictを返す。 |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## getSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

温度センサーデータを取得。プラットフォーム/ハードウェアがサポートしていない場合は空のdictを返す。

| パラメータ | タイプ | 説明 |
|:---|:---|:---|
| fahrenheit | boolean | （オプション）true：華氏度を返す。デフォルトはfalse。 |

| 戻り値 | 説明 |
|:---|:---|
| object | 温度センサーデータ。プラットフォーム/ハードウェアがサポートしていない場合は空のdictを返す。 |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

スワップ領域情報を取得。

| 戻り値 | 説明 |
|:---|:---|
| object | スワップ領域情報；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

現在ログインしているユーザーの一覧を取得。

| 戻り値 | 説明 |
|:---|:---|
| object | 現在ログインしているユーザーの一覧；失敗時は例外を投げる（Promiseがrejectされる）。 |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

仮想メモリ情報を取得する。

| 戻り値 | 説明 |
|:---|:---|
| object | 仮想メモリ情報；失敗時は例外を投げる（Promise が rejectされる）。 |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

空操作。

何のロジックもなく、直接返す。以下の用途に使用できる：
- jsapi が正しく登録されているか、bridge が接続されているかを検証する。
- 最小呼び出しとして、bridge の往復時間を測定する。

100回実行し、平均所要時間を取得する：

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

