---
layout: doc
---

# ayiyoyoyo.api.hotkey <Badge type="tip" text="Since 26.12.12.1" />

touche rapide au niveau système global.

Toutes les plateformes utilisent les droits d'utilisateur standard, pas besoin d'administrateur / root. Windows et Linux (X11) sont déjà implémentés ;
Linux (Wayland) et macOS ne le supportent pas actuellement, \`isAvailable()\` indiquera la raison.

Le déclenchement de distribution est identique à celui du panneau, avec trois niveaux de priorité :

1. \`action\` : actions intégrées (show / hide / toggle / quit / reload), exécutées côté support, 0 délai ;
2. \`onClick\` : appel de fonction en callback, base renvoie la page (les fonctions dans la page seront automatiquement remplacées par id et transmises à la base) ;
3. Pas de réponse : les événements sont ajoutés à la file, le frontend utilise \`pollEvents()\` pour les récupérer.

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

Vérifier si l'environnement actuel peut enregistrer des touches rapides globales.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Le succès de la requête est fixé à true. |
| supported | boolean | L'environnement actuel peut-il enregistrer des touches rapides globales ? |
| backend | string | Identifiant du backend, win32 / x11 / unsupported. |
| reason | string | Raison de l'indisponibilité (Wayland, pas de DISPLAY, macOS non implémenté, etc.); lorsque disponible, chaîne vide. |

```javascript
const info = await __A.hotkey.isAvailable();
if (!info.supported) console.warn('热键不可用:', info.reason);
```

## list() <Badge type="tip" text="Since 26.12.12.1" /> {#list}

Liste des raccourcis actuellement enregistrés.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Le succès de la requête est fixé à true. |
| items | array | Chaque item contient les quatre champs id, combo, action, hasCallback. |

```javascript
const { items } = await __A.hotkey.list();
console.table(items);
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Extraire les événements déclencheurs non envoyés (à utiliser uniquement si on ne donne que l'id, sans action/onClick).

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Le succès de la requête est fixé à true. |
| events | array | Chaque item contient type (raccourci fixe), id, combo, action, timestamp (millisecondes). |

```javascript
setInterval(async () => {
  const { events } = await __A.hotkey.pollEvents();
  for (const e of events) console.log('触发', e.id, e.combo);
}, 300);
```

## register(options) <Badge type="tip" text="Since 26.12.12.1" /> {#register}

Enregistrer un raccourci global.

::: info Remarque
Champ options :
- \`id\` (str) : identifiant du raccourci ; en enregistrant à nouveau le même id, l'ancien sera d'abord désactivé.
- \`combo\` (str) : combinaison de touches, comme \`Ctrl+Alt+K\`, touche modificatrice + une touche principale.
- \`action\` (str, optionnel) : action intégrée, show / hide / toggle / quit / reload, exécutée côté support.
- \`onClick\` (fonction, optionnelle) : fonction de page appelée lors du déclenchement ; si elle est donnée en même temps que action, action prévaut.
- \`callback\` (chaîne, optionnelle) : utilisé en interne, identifiant de callback généré après le pontage par la fonction de page.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| options | object | Paramètres de configuration ; les champs sont décrits ci-dessous. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Échec de l'enregistrement. |
| id | string | Identifiant du raccourci, retourné tel quel. |
| combo | string | En cas de succès, c'est la forme de combinaison normalisée (par exemple Ctrl+Alt+K). |
| reason | string | Raison d'échec : conflict / unsupported / invalid_combo / unknown_action. |

```javascript
await __A.hotkey.register({ id: 'toggle', combo: 'Ctrl+Alt+K', action: 'toggle' });
await __A.hotkey.register({ id: 'shot', combo: 'Ctrl+Alt+S', onClick: () => capture() });
```

## unregister(rid) <Badge type="tip" text="Since 26.12.12.1" /> {#unregister}

Désenregistrer un raccourci.

| Paramètres | Type | Description |
|:---|:---|:---|
| rid | string | id utilisé lors de l'enregistrement ; absence = succès. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Le succès de la requête est fixé à true. |
| removed | boolean | Vérifier si une touche rapide existante a vraiment été désactivée ; false si elle n'existe pas. |

```javascript
await __A.hotkey.unregister('toggle');
```

