---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

Информация о времени выполнения и управление.

Предоставление контроля во время работы текущей приложения, информации о динамических ресурсах и системных запросов.

## выход(кодошибки) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

Выход из текущего мини-приложения.

| Параметр | Тип | Описание |
|:---|:---|:---|
| retcode | number | (По желанию) Код выхода процесса, по умолчанию — 0. |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

Получение времени запуска системы (Unix-время).

| Возвращаемое значение | Описание |
|:---|:---|
| number | Время запуска системы (Unix-время); при неудаче выбрасывается исключение (Promise reject). |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

Получение количества ядер процессора.

| Параметр | Тип | Описание |
|:---|:---|:---|
| logical | boolean | (опционально) true — возвращает количество логических ядер, false — возвращает количество физических ядер. По умолчанию true. |

| Возвращаемое значение | Описание |
|:---|:---|
| number \| null | Количество ядер; при недоступности — null. |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

Получение частоты процессора.

| Параметр | Тип | Описание |
|:---|:---|:---|
| percpu | boolean | (опционально) true — возвращает частоту для каждого ядра, false — возвращает общую частоту. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Частота процессора; при неудаче выбрасывается исключение (Promise reject). |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

Получить процент использования CPU (мгновенный, неблокирующий).

| Параметр | Тип | Описание |
|:---|:---|:---|
| percpu | boolean | (Опционально) true — возвращает список для каждого ядра, false — возвращает общий процент использования. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| number \| object | Процент использования CPU. |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

Получить статистику CPU (переключения контекста, прерывания и т. д.).

| Возвращаемое значение | Описание |
|:---|:---|
| object | Статистика CPU (переключения контекста, прерывания и т. д.); при неудаче выбрасывается исключение (Promise rejected). |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

Получить статистику времени CPU.

| Параметр | Тип | Описание |
|:---|:---|:---|
| percpu | boolean | (опционально) true — возвращает частоту для каждого ядра, false — возвращает общую частоту. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Статистика времени CPU; при неудаче выбрасывается исключение (Promise rejected). |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

Получить статистику доли времени CPU (мгновенный).

| Параметр | Тип | Описание |
|:---|:---|:---|
| percpu | boolean | (опционально) true — возвращает частоту для каждого ядра, false — возвращает общую частоту. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Статистика доли времени CPU (мгновенный); при неудаче выбрасывается исключение (Promise rejected). |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

Получить статистику дискового I/O.

| Параметр | Тип | Описание |
|:---|:---|:---|
| per_disk | boolean | (опционально) true — возвращает данные для каждого диска, false — возвращает общий итог. По умолчанию false. |
| nowrap | boolean | (опционально) отображать ли поле счётчика в виде namedtuple. По умолчанию true. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Статистика дискового I/O; при ошибке выбрасывается исключение (Promise rejected). |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

Получение списка разделов диска.

| Параметр | Тип | Описание |
|:---|:---|:---|
| all_disk | boolean | (опционально) true — включает псевдофайловую систему (tmpfs и т. д.), false — только физические диски. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Список разделов диска; при ошибке выбрасывается исключение (Promise rejected). |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

Получение информации об использовании диска по указанному пути.

| Параметр | Тип | Описание |
|:---|:---|:---|
| path | string | (опционально) Путь. При значении null используется корневой каталог данных. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Информация об использовании диска по указанному пути; при ошибке выбрасывается исключение (Promise rejected). |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

Получение среднего системного нагрузочного уровня (1/5/15 минут).

| Возвращаемое значение | Описание |
|:---|:---|
| object \| null | (1min, 5min, 15min); возвращает null, если некоторые платформы не поддерживают это. |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

Получение текущих сетевых соединений.

| Параметр | Тип | Описание |
|:---|:---|:---|
| kind | string | (опционально) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' и т.д.; по умолчанию 'inet'. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Текущее сетевое соединение; в случае ошибки выбрасывается исключение (Promise rejected). |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

Получение списка адресов сетевых интерфейсов.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Список адресов сетевых интерфейсов; в случае ошибки выбрасывается исключение (Promise rejected). |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

Получение состояния сетевого интерфейса (активен/неактивен, скорость и т.д.).

| Возвращаемое значение | Описание |
|:---|:---|
| object | Состояние сетевого интерфейса (активен/неактивен, скорость и т.д.); в случае ошибки выбрасывается исключение (Promise rejected). |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

Получение статистики сетевых операций ввода-вывода.

| Параметр | Тип | Описание |
|:---|:---|:---|
| per_nic | boolean | (опционально) true — возвращает данные для каждой сетевой карты, false — возвращает общий итог. По умолчанию false. |
| nowrap | boolean | (опционально) отображать ли поле счётчика в виде namedtuple. По умолчанию true. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Статистика сетевых операций ввода-вывода; при ошибке выбрасывается исключение (Promise reject). |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

Получение информации о батарее. При отсутствии батареи или неподдерживаемой платформе возвращается пустой словарь.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Информация о батарее. При отсутствии батареи или неподдерживаемой платформе возвращается пустой словарь. |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

Получение скорости вращения вентиляторов. При неподдержке платформы/оборудования возвращается пустой словарь.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Скорость вращения вентиляторов. При неподдержке платформы/оборудования возвращается пустой словарь. |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## getSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

Получение данных датчиков температуры. При неподдержке платформы/оборудования возвращается пустой словарь.

| Параметр | Тип | Описание |
|:---|:---|:---|
| fahrenheit | boolean | (Опционально) true — возвращает градусы Фаренгейта. По умолчанию false. |

| Возвращаемое значение | Описание |
|:---|:---|
| object | Данные датчика температуры. При отсутствии поддержки платформы/оборудования возвращается пустой словарь. |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

Получить информацию о обменных разделах.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Обмен информацией о разделах; при неудаче выбрасывается исключение (Promise rejected). |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

Получить список текущего логинаемого пользователя.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Список текущих логиненных пользователей; при неудаче выбрасывается исключение (Promise rejected). |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

Получить информацию о виртуальной памяти.

| Возвращаемое значение | Описание |
|:---|:---|
| object | Информация о виртуальной памяти; исключение выбрасывается при неудаче (Promise отклонен). |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

Пустая операция.

Без какой-либо логики — возвращаем сразу. Можно использовать для:
- Проверить, правильно ли зарегистрирован jsapi, связь bridge — наладилась ли она.
- В качестве минимального вызова измерить время обхода bridge.

Выполнить 100 раз и получить среднее время затрат:

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

