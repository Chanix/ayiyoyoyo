---
layout: doc
---

# ayiyoyoyo.api.runtime <Badge type="tip" text="Since 26.11.11.1" />

Informations et contrôle au niveau de l'exécution.

Fournit le contrôle lors de l'exécution de l'application actuelle, des informations sur les ressources dynamiques et des requêtes système.

## exit(retcode) <Badge type="tip" text="Since 26.11.11.1" /> {#exit}

Quitter la petite application en cours.

| Paramètres | Type | Description |
|:---|:---|:---|
| retcode | number | (Optionnel) Code de sortie du processus, par défaut 0. |

```javascript
await __A.runtime.exit();
```

```javascript
await __A.runtime.exit(10);
```

## getBootTime() <Badge type="tip" text="Since 26.12.12.1" /> {#getBootTime}

Obtenir l’heure de démarrage du système (temps Unix).

| Retour de valeur | Description |
|:---|:---|
| number | Heure de démarrage du système (temps Unix) ; échec → exception levée (Promise rejecté). |

```javascript
const ts = await __A.runtime.getBootTime();
```

## getCpuCount(logical) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuCount}

Obtenir le nombre de cœurs CPU.

| Paramètres | Type | Description |
|:---|:---|:---|
| logical | boolean | (Optionnel) true → nombre de cœurs logiques, false → nombre de cœurs physiques. Valeur par défaut : true. |

| Retour de valeur | Description |
|:---|:---|
| number \| null | Nombre de cœurs ; null si indisponible. |

```javascript
const n = await __A.runtime.getCpuCount();
const physical = await __A.runtime.getCpuCount(false);
```

## getCpuFreq(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuFreq}

Obtenir la fréquence CPU.

| Paramètres | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optionnel) true → pour chaque cœur, false → pour le total. Valeur par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| object | Fréquence CPU ; échec → exception levée (Promise rejecté). |

```javascript
const f = await __A.runtime.getCpuFreq();
```

## getCpuPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuPercent}

Obtenir le pourcentage d'utilisation de la CPU (en temps réel, non bloquant).

| Paramètres | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Opcional) true renvoie une liste par cœur, false renvoie l'utilisation totale. Par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| number \| object | Pourcentage d'utilisation de la CPU. |

```javascript
const p = await __A.runtime.getCpuPercent();
const per = await __A.runtime.getCpuPercent(true);
```

## getCpuStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuStats}

Obtenir les statistiques de la CPU (changement de contexte, interruptions, etc.).

| Retour de valeur | Description |
|:---|:---|
| object | Statistiques de la CPU (changement de contexte, interruptions, etc.); échec → exception levée (Promise rejecté). |

```javascript
const s = await __A.runtime.getCpuStats();
```

## getCpuTimes(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimes}

Obtenir les statistiques de temps de la CPU.

| Paramètres | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optionnel) true → pour chaque cœur, false → pour le total. Valeur par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| object | Statistiques de temps de la CPU; échec → exception levée (Promise rejecté). |

```javascript
const t = await __A.runtime.getCpuTimes();
```

## getCpuTimesPercent(percpu) <Badge type="tip" text="Since 26.12.12.1" /> {#getCpuTimesPercent}

Obtenir les statistiques de pourcentage de temps de la CPU (en temps réel).

| Paramètres | Type | Description |
|:---|:---|:---|
| percpu | boolean | (Optionnel) true → pour chaque cœur, false → pour le total. Valeur par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| object | Statistiques de pourcentage de temps de la CPU (en temps réel); échec → exception levée (Promise rejecté). |

```javascript
const t = await __A.runtime.getCpuTimesPercent();
```

## getDiskIoCounters(per_disk, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskIoCounters}

Obtenir les statistiques d'I/O disque.

| Paramètres | Type | Description |
|:---|:---|:---|
| per_disk | boolean | (Optionnel) true renvoie chaque disque, false renvoie le total. Par défaut : false. |
| nowrap | boolean | (Optionnel) Vérifier si le champ compteur est encapsulé en namedtuple. Par défaut : true. |

| Retour de valeur | Description |
|:---|:---|
| object | Statistiques d'I/O des disques ; une exception est levée en cas de échec (Promise rejecté). |

```javascript
const io = await __A.runtime.getDiskIoCounters();
```

## getDiskPartitions(all_disk) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskPartitions}

Obtenir la liste des partitions du disque.

| Paramètres | Type | Description |
|:---|:---|:---|
| all_disk | boolean | (Optionnel) true inclut le système de fichiers pseudo (tmpfs, etc.), false ne contient que les disques physiques. Par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| object | Liste des partitions du disque ; une exception est levée en cas de échec (Promise rejecté). |

```javascript
const parts = await __A.runtime.getDiskPartitions();
```

## getDiskUsage(path) <Badge type="tip" text="Since 26.12.12.1" /> {#getDiskUsage}

Obtenir l'utilisation du disque sur lequel se trouve la path spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | (Optionnel) Path. En cas de null, utiliser le dossier de données de base. |

| Retour de valeur | Description |
|:---|:---|
| object | Utilisation du disque sur lequel se trouve la path spécifiée ; une exception est levée en cas de échec (Promise rejecté). |

```javascript
const u = await __A.runtime.getDiskUsage();
const u2 = await __A.runtime.getDiskUsage('/home');
```

## getLoadAvg() <Badge type="tip" text="Since 26.12.12.1" /> {#getLoadAvg}

Obtenir la charge moyenne du système (1/5/15 minutes).

| Retour de valeur | Description |
|:---|:---|
| object \| null | (1min, 5min, 15min) ; retourne null si certaines plateformes ne le supportent pas. |

```javascript
const [a, b, c] = await __A.runtime.getLoadAvg();
```

## getNetConnections(kind) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetConnections}

Obtenir les connexions réseau actuelles.

| Paramètres | Type | Description |
|:---|:---|:---|
| kind | string | (Optionnel) 'inet' / 'inet4' / 'inet6' / 'tcp' / 'udp' / 'all' etc. par défaut 'inet'. |

| Retour de valeur | Description |
|:---|:---|
| object | Connexions réseau actuelles ; lance une exception si échec (Promise rejecté). |

```javascript
const conns = await __A.runtime.getNetConnections();
```

## getNetIfAddrs() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfAddrs}

Obtenir la liste des adresses de carte réseau.

| Retour de valeur | Description |
|:---|:---|
| object | Liste des adresses de carte réseau ; lance une exception si échec (Promise rejecté). |

```javascript
const addrs = await __A.runtime.getNetIfAddrs();
```

## getNetIfStats() <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIfStats}

Obtenir l'état de la carte réseau (état actif, débit, etc.).

| Retour de valeur | Description |
|:---|:---|
| object | État de la carte réseau (actif, débit, etc.) ; lance une exception si échec (Promise rejecté). |

```javascript
const stats = await __A.runtime.getNetIfStats();
```

## obtenirNetIoCounters(per_nic, nowrap) <Badge type="tip" text="Since 26.12.12.1" /> {#getNetIoCounters}

Obtenir les statistiques d'I/O réseau.

| Paramètres | Type | Description |
|:---|:---|:---|
| per_nic | boolean | (Optionnel) true renvoie pour chaque interface réseau, false renvoie le total. Par défaut : false. |
| nowrap | boolean | (Optionnel) Vérifier si le champ compteur est encapsulé en namedtuple. Par défaut : true. |

| Retour de valeur | Description |
|:---|:---|
| object | Statistiques d'I/O réseau ; une exception est levée en cas d'échec (Promise rejecté). |

```javascript
const io = await __A.runtime.getNetIoCounters();
```

## obtenirSensorsBattery() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsBattery}

Obtenir les informations sur la batterie. Un dict vide est renvoyé si aucune batterie n'est présente ou si la plateforme ne le prend pas en charge.

| Retour de valeur | Description |
|:---|:---|
| object | Informations sur la batterie. Un dict vide est renvoyé si aucune batterie n'est présente ou si la plateforme ne le prend pas en charge. |

```javascript
const b = await __A.runtime.getSensorsBattery();
if (b.percent !== undefined) console.log(b.percent);
```

## obtenirSensorsFans() <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsFans}

Obtenir la vitesse des ventilateurs. Un dict vide est renvoyé si la plateforme/le matériel ne le prend pas en charge.

| Retour de valeur | Description |
|:---|:---|
| object | Vitesse des ventilateurs. Un dict vide est renvoyé si la plateforme/le matériel ne le prend pas en charge. |

```javascript
const fans = await __A.runtime.getSensorsFans();
```

## obtenirSensorsTemperatures(fahrenheit) <Badge type="tip" text="Since 26.12.12.1" /> {#getSensorsTemperatures}

Obtenir les données des capteurs de température. Un dict vide est renvoyé si la plateforme/le matériel ne le prend pas en charge.

| Paramètres | Type | Description |
|:---|:---|:---|
| fahrenheit | boolean | (Optionnel) true renvoie en degrés Fahrenheit. Par défaut, false. |

| Retour de valeur | Description |
|:---|:---|
| object | Données de capteur de température. Renvoie un dict vide si la plateforme/le matériel ne le supporte pas. |

```javascript
const temps = await __A.runtime.getSensorsTemperatures();
```

## getSwapMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getSwapMemory}

Obtenir les informations sur le partitionnement d'échange.

| Retour de valeur | Description |
|:---|:---|
| object | Informations sur le partitionnement d'échange ; une exception est levée en cas d'échec (Promise rejecté). |

```javascript
const s = await __A.runtime.getSwapMemory();
```

## getUsers() <Badge type="tip" text="Since 26.12.12.1" /> {#getUsers}

Obtenir la liste des utilisateurs connectés actuels.

| Retour de valeur | Description |
|:---|:---|
| object | Liste des utilisateurs connectés actuels ; une exception est levée en cas d'échec (Promise rejecté). |

```javascript
const users = await __A.runtime.getUsers();
```

## getVirtualMemory() <Badge type="tip" text="Since 26.12.12.1" /> {#getVirtualMemory}

Obtenir les informations sur la mémoire virtuelle.

| Retour de valeur | Description |
|:---|:---|
| object | Informations sur la mémoire virtuelle ; une exception est levée en cas d'échec (Promise rejecté). |

```javascript
const m = await __A.runtime.getVirtualMemory();
console.log(m.percent);
```

## noop() <Badge type="tip" text="Since 26.11.11.1" /> {#noop}

Opération vide.

Aucune logique, retour direct. Peut être utilisé pour :
- Vérifier si la jsapi est correctement enregistrée et si le bridge est connecté.
- En tant que première invocation minimale, mesurer le temps de trajet aller-retour du bridge.

Exécuter 100 fois pour obtenir la durée moyenne :

```javascript
const times = 100;
const start = performance.now();

for (let i = 0; i < times; i++) {
  await __A.runtime.noop();
}
const avgMs = (performance.now() - start) / times;

console.log(`AVG time: ${avgMs.toFixed(4)} ms`);
```

