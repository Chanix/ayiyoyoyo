---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

Runtime-Informationen und Steuerung.

Bietet Steuerung während der aktuellen App-Laufzeit, dynamische Ressourceninformationen und Systemabfragen.

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

Beenden der aktuellen Mini-App.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| retcode | number | (Optional) Prozess-Ausgangswert, Standard ist 0. |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

Erhalten des Systemstartzeitstempels (Unix-Zeit).

| Rückgabewert | Beschreibung |
|:---|:---|
| number | Systemstartzeitstempel (Unix-Zeit); bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

Erhalten der Anzahl CPU-Kerne.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| logical | boolean | (Optional) true gibt die logische Anzahl der Kerne zurück, false gibt die physische Anzahl der Kerne zurück. Standard: true. |

| Rückgabewert | Beschreibung |
|:---|:---|
| number \| null | Anzahl der Kerne; bei Nichterreichen: null. |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

Erhalten der CPU-Frequenz.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| percpu | boolean | (Optional) true gibt pro Kern zurück, false gibt die Gesamtzahl zurück. Standard: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | CPU-Frequenz; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

Erhalten Sie den Prozentsatz der CPU-Nutzung (in Echtzeit, nicht blockierend).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| percpu | boolean | (Optional) true gibt eine Liste für jede Kerne zurück, false gibt die Gesamtnutzung zurück. Standard: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| number \| object | Prozentsatz der Nutzung. |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

Erhalten Sie CPU-Statistiken (Kontextwechsel, Interrupts usw.).

| Rückgabewert | Beschreibung |
|:---|:---|
| object | CPU-Statistiken (Kontextwechsel, Interrupts usw.); bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

Erhalten Sie CPU-Zeitstatistiken.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| percpu | boolean | (Optional) true gibt pro Kern zurück, false gibt die Gesamtzahl zurück. Standard: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | CPU-Zeitstatistiken; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

Erhalten Sie statistische Aufschlüsselung der CPU-Zeit (in Echtzeit).

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| percpu | boolean | (Optional) true gibt pro Kern zurück, false gibt die Gesamtzahl zurück. Standard: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Statistische Aufschlüsselung der CPU-Zeit (in Echtzeit); bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

Erhalten Sie statistische Daten zu Festplatten-IO.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| per_disk | boolean | (Optional) true gibt jede Festplatte zurück, false gibt die Gesamtzahl zurück. Standard: false. |
| nowrap | boolean | (Optional) Ob das Feld für den Zähler als namedtuple verpackt wird. Standard: true. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Statistiken für Festplatten-IO; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

Liste der Festplattenträger erhalten.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| all_disk | boolean | (Optional) true enthält Pseudofestplatten (tmpfs usw.), false enthält nur physische Festplatten. Standard: false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Liste der Festplattenträger; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

Verwendung der Festplatte für den angegebenen Pfad erhalten.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| path | string | (Optional) Pfad. Bei null verwendet die Basisdatenverzeichnis. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Verwendung der Festplatte für den angegebenen Pfad; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

Erhalten der Systemdurchschnittliche Last (1/5/15 Minuten).

| Rückgabewert | Beschreibung |
|:---|:---|
| object \| null | (1min, 5min, 15min); bei fehlender Unterstützung auf einigen Plattformen zurück null. |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

Erhalten der aktuellen Netzwerkverbindungen.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| kind | string | (Optional) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' usw. Standardmäßig 'inet'. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Aktuelle Netzwerkverbindungen; bei Fehler Ausnahme werfen (Promise wird reject). |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

Erhalten der Liste der Netzwerkkartenadressen.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Liste der Netzwerkkartenadressen; bei Fehler Ausnahme werfen (Promise wird reject). |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

Erhalten des Zustands der Netzwerkkarte (ob up, Geschwindigkeit usw.).

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Zustand der Netzwerkkarte (ob up, Geschwindigkeit usw.); bei Fehler Ausnahme werfen (Promise wird reject). |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## getNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

Erhalten der Netzwerk-IO-Zählerdaten.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| per_nic | boolean | (Optional) true gibt pro Netzwerkkarte zurück, false gibt Gesamtsumme zurück. Standard: false. |
| nowrap | boolean | (Optional) Ob das Feld für den Zähler als namedtuple verpackt wird. Standard: true. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Netzwerk-IO-Zählerdaten; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## getSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

Erhalten der Batterieinformationen. Bei fehlender Batterie oder fehlender Unterstützung durch Plattform zurückleer Dictionary.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Batterieinformationen. Bei fehlender Batterie oder fehlender Unterstützung durch Plattform zurückleer Dictionary. |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## getSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

Erhalten der Lüftergeschwindigkeit. Bei fehlender Unterstützung durch Plattform/Hardware zurückleer Dictionary.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Lüftergeschwindigkeit. Bei fehlender Unterstützung durch Plattform/Hardware zurückleer Dictionary. |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## getSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

Erhalten der Temperatursensor-Daten. Bei fehlender Unterstützung durch Plattform/Hardware zurückleer Dictionary.

| Parameter | Typ | Beschreibung |
|:---|:---|:---|
| fahrenheit | boolean | (Optional) true gibt Fahrenheit zurück. Standardmäßig false. |

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Daten des Temperatursensors. Bei fehlender Unterstützung der Plattform/Hardware wird ein leerer dict zurückgegeben. |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

Informationen zur Swap-Partition abrufen.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Informationen zur Swap-Partition; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

Liste der aktuell angemeldeten Benutzer abrufen.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Liste der aktuell angemeldeten Benutzer; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

Informationen über virtuelle Speicherung abrufen.

| Rückgabewert | Beschreibung |
|:---|:---|
| object | Informationen über virtuelle Speicherung; bei Fehler wird eine Ausnahme geworfen (Promise wird reject). |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

Leere Operation.

Keine logische Funktion, direkt zurückgeben. Kann für:
- Verifizieren, ob jsapi korrekt registriert ist und ob der Bridge verbunden ist.
- Als minimale Anfrage: Messen der Zeit für einen Bridge-Rückruf.

100 Mal ausführen, um die durchschnittliche Verarbeitungszeit zu erhalten:

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

