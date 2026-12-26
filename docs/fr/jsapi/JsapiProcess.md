---
layout: doc
---

# ayiyoyoyo.api.process <Badge type="tip" text="Since 26.11.11.1" />

(gestion et manipulation des processus.)

(provient la capacité d'exécuter des programmes externes, de consulter et de gérer les processus du système.)

::: info Remarque
(Les interfaces impliquant la terminaison de processus (kill / terminate / suspend) sont destructives,
le requérant doit vérifier lui-même le processus cible. Toutes les méthodes retournent une structure uniforme ; en cas d'échec,
retourne ok=False plutôt qu'une exception est levée.)
:::
::: danger Danger
Grâce à ce module, il est possible d'arrêter n'importe quel processus (dans les limites des droits de l'utilisateur), le risque étant entièrement assumé par l'utilisateur.
:::

## execute(bin_name, params) <Badge type="tip" text="Since 26.11.11.1" /> {#execute}

Exécute le fichier exécutable spécifié (sans attendre), renvoie le numéro de processus.

::: info Remarque
Lorsque bin\_name est le nom de commande (et non la chemin absolu), il doit figurer dans PATH ;
Les commandes intégrées cmd (comme dir, echo) doivent être appelées manuellement via \`cmd /c\`.
params sont analysés selon les règles du shell POSIX ; les chemins Windows contenant des espaces doivent être entre guillemets.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| bin_name | string | Chemin du fichier exécutable ou nom de commande. |
| params | string \| array | (Automatique) Paramètres de ligne de commande supplémentaires. Les chaînes sont analysées selon les règles du shell |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| pid | number \| null | Numéro de processus |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.execute('notepad.exe');
if (res.ok) console.log('pid:', res.pid);
```

## executeWait(bin_name, params, timeout) <Badge type="tip" text="Since 26.11.11.1" /> {#executeWait}

Exécute le fichier exécutable spécifié et attend sa fin, renvoie le résultat de l'exécution.

::: info Remarque
Lorsque bin\_name est le nom de commande (et non la chemin absolu), il doit figurer dans PATH ;
Les commandes intégrées cmd (comme dir, echo) doivent être appelées manuellement via \`cmd /c\`.
params sont analysés selon les règles du shell (sur Windows, les barres inverses sont conservées comme caractères de chemin, et si le chemin contient des espaces, il doit être entre guillemets),
On peut également transmettre directement un tableau de chaînes (sans partitionnement, recommandé).
L'affichage est automatiquement décodé selon le codage local/UTF-8 (pas de codage UTF-8 forcé).
Si le timeout est dépassé, le sous-processus est terminé et retourne ok=false (le message commence par 'Timeout').
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| bin_name | string | Chemin du fichier exécutable ou nom de commande. |
| params | string \| array | (Optionnel) Paramètres de ligne de commande supplémentaires. Valeur par défaut : "". |
| timeout | number | (Optionnel) Attente avec timeout (secondes). null par défaut signifie attendre indéfiniment. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Succès de l'exécution (ne signifie pas que le code de sortie est 0) |
| retcode | number \| null | Code de retour du processus |
| stdout | string | Sortie standard |
| stderr | string | Erreur standard |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.executeWait('python', '--version');
console.log(res.retcode, res.stdout, res.stderr);
const res2 = await __A.process.executeWait('git', ['status', '-s'], 10);
```

## exists(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Vérifier si le processus spécifié existe.

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Existence du processus. |

```javascript
const alive = await __A.process.exists(1234);
```

## getInformation(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#getInformation}

Obtenir les informations détaillées du processus spécifié.

::: info Remarque
info est le résultat de psutil.Process.as\_dict(), les noms de champ se trouvent dans la documentation de psutil, et peuvent varier entre les versions.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| info | object \| null | Dictionnaire d'informations sur les processus (résultat as\_dict de psutil) |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.getInformation(1234);
if (res.ok) console.log(res.info.name, res.info.cpu_percent);
```

## kill(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#kill}

Terminer forçément le processus spécifié.

::: info Remarque
En UNIX, envoyer SIGKILL ; en Windows, utiliser TerminateProcess.
:::
::: danger Danger
Le processus est immédiatement terminé, sans possibilité de sauvegarder des données.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.kill(1234);
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

Obtenir la liste des PID de tous les processus actuels.

| Retour de valeur | Description |
|:---|:---|
| array | Liste des numéros de processus. |

```javascript
const pids = await __A.process.list();
```

## resume(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#resume}

Rétablir le processus spécifié.

::: info Remarque
Envoyer SIGCONT sous UNIX ; rétablir tous les threads sous Windows.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.resume(1234);
```

## sendSignal(pid, signal) <Badge type="tip" text="Since 26.11.11.1" /> {#sendSignal}

Envoyer un signal au processus spécifié.

::: info Remarque
Sous UNIX, équivaut à os.kill(pid, sig) ;
Sous Windows, ne prend en charge que SIGTERM, CTRL\_C\_EVENT, CTRL\_BREAK\_EVENT,
où SIGTERM est considéré comme un alias de kill().
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |
| signal | number | Valeur du signal (voir constantes du module signal). |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.sendSignal(1234, 15);  // SIGTERM
```

## suspend(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#suspend}

Suspendre le processus spécifié.

::: info Remarque
Envoyer SIGSTOP sous UNIX ; suspendre tous les threads sous Windows.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.suspend(1234);
```

## terminate(pid) <Badge type="tip" text="Since 26.11.11.1" /> {#terminate}

Terminer le processus spécifié.

::: info Remarque
Envoyer SIGTERM sous UNIX ; sous Windows, équivaut à kill().
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| pid | number | Numéro de processus. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
const res = await __A.process.terminate(1234);
```

