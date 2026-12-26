---
layout: doc
---

# ayiyoyoyo.api.tray <Badge type="tip" text="Since 26.12.12.1" />

Panneau système.

Chaque petite application possède son propre panneau indépendamment, isolé par appchip_id, sans interférence mutuelle.
Une même petite application n'a qu'un seul panneau à un moment donné ; après remove, il faut créer à nouveau.

Un clic gauche (double-clic sur Windows également) sur l'icône du panneau exécute l'option par défaut dans le menu ;
Lorsque le menu n'a pas spécifié default, la base ajoute automatiquement « Afficher la fenêtre principale ».

Utilisé avec appchip.json pour win_close_to_tray : lors de la fermeture de la fenêtre, elle est cachée dans le panneau,
Le processus continue à fonctionner, l'utilisateur récupère la fenêtre depuis le panneau ou quitte. Lorsque les petites applications activant ce champ démarrent,
La base crée d'abord un panneau de secours (affiche la fenêtre principale / quitte), donc même sans appeler create() on peut fermer la fenêtre
dans le panneau ; si on appelle create(), on réutilise le même panneau, avec ses propres icônes et menu.

Back-end : sur Windows, pystray ; sur Linux, StatusNotifierItem (org.kde.StatusNotifierItem)
+ DBusMenu (com.canonical.dbusmenu), implémentation pure D-Bus, sans dépendance à X11/AppIndicator typelib,
Utilisable dans les sessions X11 et Wayland (deepin 23, KDE, Ubuntu GNOME avec l'extension AppIndicator, etc.).
isAvailable retourne False lorsque ni l'un ni l'autre ne sont satisfaits (par exemple macOS ou lorsqu'il n'y a pas de hôte StatusNotifier sur Linux).
Chaque méthode retourne "non pris en charge". L'interface est fixe pour une fonctionnalité complète, le backend peut être remplacé.

Il existe trois façons de renvoyer des événements, de la plus haute à la plus basse priorité :
1. Les éléments de menu sont écrits avec \`action: 'show'\|'hide'\|'quit'\|'reload'\` — le support exécute directement,
0 délai, fonctionne même en cas de problème sur la page ;
2. Écriture d'élément menu \`onClick: function\` —— Le backend renvoie immédiatement la page pour exécution lors du clic, sans polling ;
3. Aucune écriture —— L'événement de clic est ajouté à la file et pollue par le frontend via pollEvents
({type: 'menu\_click', itemId, timestamp(millisecondes)}).

## create(options) <Badge type="tip" text="Since 26.12.12.1" /> {#create}

Crée un menu déroulant pour la mini-application actuelle. Si il existe déjà, met à jour l'icône et le menu.

::: info Remarque
- options.iconBase64 facultatif : image codée en base64 (compatible avec le préfixe data URL),
agrandie uniformément à 32×32 ; par défaut, on tente d'utiliser l'icône propre à la mini-application.
- options.menu est un tableau d'éléments de menu, le schéma se trouve dans updateMenu.
- Lorsqu'il n'y a pas l'élément par défaut dans le menu, la base automatiquement ajoute « Afficher la fenêtre principale ».
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| options | object | {iconBase64?, title?, menu?} |

| Retour de valeur | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.create({
    title: '我的应用',
    menu: [
        {label: '显示主窗口', action: 'show', default: true},
        {label: '打开设置', onClick: () => showSettings()},
        {label: '退出', action: 'quit'},
    ],
});
```

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

Obtenir les capacités de la trappe du backend actuel.

::: info Remarque
click signifie « un clic gauche déclenche l'élément par défaut du menu », sans événement double-clic indépendant ;
Sur Windows, le premier double-clic déclenche également l'élément par défaut.
action signifie que l'élément du menu dispose d'actions intégrées (show/hide/quit/reload) ;
callback signifie que l'élément du menu peut directement contenir une fonction onClick (le clic est repoussé par la base vers la page, sans polling).
:::

| Retour de valeur | Description |
|:---|:---|
| object | {tray, menu, icon, click, action, callback, backend} |

```javascript
const caps = await __A.tray.getCapabilities();
if (caps.menu) { /* 可以设置右键菜单 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

La plateforme actuelle prend-elle en charge la trappe système ?

| Retour de valeur | Description |
|:---|:---|
| boolean | Supporte retourner true, sinon false. |

```javascript
const ok = await __A.tray.isAvailable();
```

## pollEvents() <Badge type="tip" text="Since 26.12.12.1" /> {#pollEvents}

Extraire tous les événements de la trappe de la petite application actuelle depuis la dernière appel, puis vider la file d'attente.

::: info Remarque
Structure de l'événement : {type: 'menu\_click', itemId, timestamp(ms)}.
Il est recommandé de faire une requête périodique à la frontière toutes les 500 ms.
:::

| Retour de valeur | Description |
|:---|:---|
| array | Tableau d'événements ; retourne un tableau vide lorsqu'il n'y a pas d'événements. |

```javascript
setInterval(async () => {
    const events = await __A.tray.pollEvents();
    for (const e of events) {
        if (e.type === 'menu_click' && e.itemId === 'quit') {
            await __A.runtime.exit();
        }
    }
}, 500);
```

## remove() <Badge type="tip" text="Since 26.12.12.1" /> {#remove}

Supprime la barre de notification de la mini-application actuelle. Il faut re-creer après remove.

| Retour de valeur | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.remove();
```

## setIcon(icon) <Badge type="tip" text="Since 26.12.12.1" /> {#setIcon}

Définit l'icône de la barre de notification, ou fait clignoter l'icône entre plusieurs images.

::: info Remarque
- Transmet une chaîne de caractères : icône statique, tout en arrêtant le clignotement en cours.
- Transmet un objet \`{icons: \[图1, 图2\], interval: 500}\` : la base alternera ces images dans les threads de fond,
pour « changer l'avatar de l'autre lorsque des messages arrivent et faire clignoter », le utilisateur peut transmettre à nouveau une icône statique après avoir traité, ce qui permet de revenir à la normale.
- Le clignotement se déroule côté base ; il reste actif même après que la fenêtre soit cachée dans la barre de notification (le timer de la frontière sera réduit en fréquence).
- L'image est agrandie uniformément à 32×32, prend en charge les formats PIL tels que PNG/JPEG qui peuvent être ouverts, et permet d'inclure
\`data:image/png;base64,\` comme préfixe.
- \`icons\` nécessite 2\~8 images ; \`interval\` 100\~5000 millisecondes, par défaut 500.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| icon | string \| object | Images base64, ou objet {icons, interval}. |

| Retour de valeur | Description |
|:---|:---|
| object | {ok, error} |

```javascript
// 静态图标
await __A.tray.setIcon(myIconB64);

// 收到消息：换成对方头像并闪烁，用户读完后恢复
await __A.tray.setIcon({ icons: [avatarB64, normalB64], interval: 500 });
await __A.tray.setIcon(normalB64);
```

## updateMenu(items) <Badge type="tip" text="Since 26.12.12.1" /> {#updateMenu}

Mettre à jour le menu de la barre des tâches de la mini-application actuelle.

Mode de réponse après clic (de la plus haute à la plus basse priorité) :
1. \`action\` : action intégrée, exécutée directement côté support, 0 délai, utilisable même en cas de problème sur la page.
Options : 'show' \| 'hide' \| 'quit' \| 'reload'.
2. \`onClick\` : écrire une fonction qui, lors du clic, repousse immédiatement l'événement vers la page depuis le socle (sans polling).
Après mise à jour de la page, la réponse en callback devient automatiquement invalide et retourne dans la file d'événements.
3. Sans écrire : le résultat du clic est envoyé dans la file pollEvents, où il est récupéré par polling côté frontend.
Le état checked du checkbox prend effet lors de la reconstruction du menu ; le clic lui-même ne change pas automatiquement l'état.

::: info Remarque
Schéma des éléments du menu :
{id, label, enabled=True, checked=False, default=False,
type: 'normal'\|'checkbox'\|'separator', submenu: \[\], action, onClick}
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| items | array | Tableau d'éléments du menu. |

| Retour de valeur | Description |
|:---|:---|
| object | {ok, error} |

```javascript
await __A.tray.updateMenu([
    {label: '显示主窗口', action: 'show', default: true},
    {type: 'separator'},
    {label: '打开设置', onClick: () => showSettings()},
    {label: '退出', action: 'quit'},
]);

// 也可以完全不用上面两种，走轮询：
await __A.tray.updateMenu([{id: 'about', label: '关于'}]);
```

