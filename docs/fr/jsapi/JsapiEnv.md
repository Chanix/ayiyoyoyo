---
layout: doc
---

# ayiyoyoyo.api.env <Badge type="tip" text="Since 26.11.11.1" />

Fournit la capacité d'écriture et de lecture sur les variables d'environnement.

::: info Remarque
Portée : le processus actuel et ses sous-processus lancés (par exemple, les programmes démarrés par \_\_A.process) ;
Les modifications ne sont pas persistantes dans le système d'exploitation (registre Windows / configuration du shell Linux), elles cessent d'avoir effet lorsque le processus se termine.
Sur Windows, les noms de variables ne sont pas sensibles à la casse ; après écriture, ils sont stockés en majuscules ; sur Linux, la casse est prise en compte.
Tous les valeurs non chaînes sont converties par str() avant écriture (attention : true en JS devient 'True' et non 'true').
:::
::: danger Danger
items()/values() exporte toutes les variables d'environnement (peut contenir des informations sensibles telles que des clés) ;
set() peut modifier des variables comme PATH, influençant le comportement des sous-processus. Responsabilité du risque lié à l'utilisation.
:::

## get(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#get}

Lire l'environnement variable.

::: info Remarque
Si default n'est pas None, il est converti par str() et retourné (par exemple, en passant 42, on obtient '42').
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| name | string | Nom de la variable. |
| default | any | (Optionnel) Valeur par défaut lorsque la variable n'existe pas. La valeur par défaut est null. |

| Retour de valeur | Description |
|:---|:---|
| string \| null | Valeur de la variable (str), ou str(default) ; si default est null, on retourne null. |

```javascript
const v = await __A.env.get('PATH');
const v2 = await __A.env.get('NOT_EXIST', 'fallback');
```

## has(name) <Badge type="tip" text="Since 26.12.12.1" /> {#has}

Vérifier si l'environnement variable existe.

::: info Remarque
Sur Windows, la correspondance est casse-grille ; une chaîne vide est également considérée comme existante.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| name | string | Nom de la variable. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Si elle existe, retourner true, sinon false. |

```javascript
if (await __A.env.has('PATH')) { /* ... */ }
```

## items() <Badge type="tip" text="Since 26.11.11.1" /> {#items}

Obtenir une snapshot de tous les environnements variables (paires clé-valeur).

::: danger Danger
Exporter tous les environnements variables, qui peuvent contenir des informations sensibles telles que des clés. Les risques sont à votre charge.
:::

| Retour de valeur | Description |
|:---|:---|
| dict[str, str] | Dictionnaire de paires clé-valeur d'environnements variables. Sur Windows, les clés sont en majuscules. |

```javascript
const all = await __A.env.items();
```

## keys() <Badge type="tip" text="Since 26.11.11.1" /> {#keys}

Obtenir une snapshot des clés de tous les environnements variables.

| Retour de valeur | Description |
|:---|:---|
| array | Liste des noms d'environnements variables. Sur Windows, les noms sont en majuscules. |

```javascript
const names = await __A.env.keys();
```

## pop(name, default) <Badge type="tip" text="Since 26.11.11.1" /> {#pop}

Supprimer un environnement variable et retourner sa valeur originale.

::: info Remarque
Si default n'est pas None, il est converti par str() avant d'être retourné.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| name | string | Nom de la variable. |
| default | any | (Optionnel) Valeur par défaut retournée lorsque la variable n'existe pas. La valeur par défaut est null. |

| Retour de valeur | Description |
|:---|:---|
| string \| null | Valeur originale de la variable supprimée (str), ou str(default) ; si default est null, on retourne null. |

```javascript
const old = await __A.env.pop('MY_VAR');
```

## set(name, value) <Badge type="tip" text="Since 26.11.11.1" /> {#set}

Définir un environnement variable. Si value est None, cela équivaut à la suppression de cette variable.

::: info Remarque
value non None est converti en chaîne par str() puis écrit (true → 'True').
Applique uniquement au processus actuel et à ses sous-processus, sans persistance dans le système.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| name | string | Nom de variable. Ne doit pas être vide, ne doit pas contenir '=' ni caractère vide. |
| value | any | (optionnel) Valeur de variable. Par défaut null (supprimer cette variable). |

| Retour de valeur | Description |
|:---|:---|
| null | Aucune valeur de retour. |

```javascript
await __A.env.set('MY_VAR', 'hello');
await __A.env.set('MY_VAR', 42);       // 写入 '42'
await __A.env.set('MY_VAR');           // 删除 MY_VAR
```

## unset(name) <Badge type="tip" text="Since 26.11.11.1" /> {#unset}

Supprime l'environnement variable. Réussit silencieusement si la variable n'existe pas.

| Paramètres | Type | Description |
|:---|:---|:---|
| name | string | Nom de la variable. |

| Retour de valeur | Description |
|:---|:---|
| null | Aucune valeur de retour. |

```javascript
await __A.env.unset('MY_VAR');
```

## update(mapping) <Badge type="tip" text="Since 26.12.12.1" /> {#update}

Définit les environnements variables par lots.

::: info Remarque
Semantique identique à set : la valeur est convertie par str(); les clés ayant une valeur None sont supprimées.
Les lots sont exécutés en séquence au sein de ce verrou du module ; les noms de variables invalides provoquent une erreur (les clés déjà écrites ne sont pas revertées).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| mapping | dict[str, any] | Mappage des variables à leurs valeurs. |

| Retour de valeur | Description |
|:---|:---|
| null | Aucune valeur de retour. |

```javascript
await __A.env.update({ MY_VAR: 'hello', OTHER: 42, TO_REMOVE: null });
```

## values() <Badge type="tip" text="Since 26.11.11.1" /> {#values}

Obtenir une snapshot des valeurs de tous les environnements variables.

::: danger Danger
Exporter toutes les valeurs des environnements variables, qui peuvent contenir des informations sensibles telles que des clés. Responsabilité du risque.
:::

| Retour de valeur | Description |
|:---|:---|
| array | Liste des valeurs des environnements variables. |

```javascript
const vals = await __A.env.values();
```

