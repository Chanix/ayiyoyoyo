---
layout: doc
---

# ayiyoyoyo.api.notification <Badge type="tip" text="Since 26.12.12.1" />

Notification de bureau.

L'interface couvre toutes les fonctionnalités (urgency / icon / sound / actions / timeout),
Les fonctionnalités non prises en charge par la plateforme actuelle sont signalées par getCapabilities(), et notify les traite de manière dégradée.

Points clés de conception :
- L'interface est un contrat, le backend peut être remplacé. À l'avenir, pour desktop-notifier / win11toast, il suffit de modifier le backend.
- La notification est une capacité "au mieux". ok=True signifie qu'elle a été soumise au service de notification du système.
Ne signifie pas que l'utilisateur doit forcément le voir (mode silence du système, refus des permissions, etc., sont imperceptibles).
- actions : toutes les API backend actuelles ne le supportent pas ; notify ignorera ce paramètre ; getCapabilities renvoie false.
- Les backends sont natifs par plateforme : Windows utilise les Toasts natifs Win10/11 (WinRT), macOS le centre de notifications (NSUserNotificationCenter), Linux libnotify (repli sur notify-send si absent).

## getCapabilities() <Badge type="tip" text="Since 26.12.12.1" /> {#getCapabilities}

Obtenir les capacités de notification des backend actuels.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| backend | string | 'linux' / 'macos' / 'windows' / '' |
| urgency | boolean | Support pour low/normal/critical |
| icon | boolean | Support d'icônes personnalisées |
| sound | boolean | Support du son de notification |
| actions | boolean | Support des boutons d'action |
| timeout | boolean | Soutien de la durée d’affichage personnalisable ? |

```javascript
const caps = await __A.notification.getCapabilities();
if (caps.sound) { /* 可以播放声音 */ }
```

## isAvailable() <Badge type="tip" text="Since 26.12.12.1" /> {#isAvailable}

L’environnement actuel prend-il en charge les notifications de bureau ?

| Retour de valeur | Description |
|:---|:---|
| boolean | L’environnement actuel prend-il en charge les notifications de bureau (il renvoie toujours true / false, sans lever d’exception) ? |

```javascript
const ok = await __A.notification.isAvailable();
```

## notify(title, body, urgency, icon, sound, actions, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#notify}

Envoyer une notification de bureau, retour immédiat, sans bloquer l’attente de l’interaction utilisateur.

::: info Remarque
- ok=True signifie que la requête a été envoyée au service de notification système, mais cela ne garantit pas que l’utilisateur la verra nécessairement.
- Les fonctionnalités non prises en charge par le backend actuel sont dégradées et ignorées, ce qui n’entraîne pas une échec global.
Par exemple, si actions n’est pas pris en charge sur tous les backends actuels, la valeur transmise sera également ignorée.
- urgency prend les valeurs low / normal / critical ; les valeurs non valides sont traitées comme normales.
- icon est le chemin de l’icône, pris en charge sous Linux et Windows (Windows utilise aussi automatiquement l’icône de la mini-application active) ; ignoré sous macOS.
- sound n’est pas pris en charge par le backend actuel Linux, il est ignoré ; sur macOS/Windows, une sonnerie par défaut est jouée.
- timeout est le nombre de secondes recommandées d’affichage, pris en charge uniquement par le backend Linux.
- Le backend Windows appelle directement le Toast WinRT du système sans lancer PowerShell ; la notification est soumise et retourne immédiatement.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| title | string | Titre de la notification, obligatoire. |
| body | string | (mini-application) |
| urgency | string | (priorité low / normal / critical. Par défaut normal.) |
| icon | string | (path de l'icône, uniquement pris en charge sur Linux.) |
| sound | boolean | (lecture du son d'avertissement. Par défaut false.) |
| actions | array | (liste des boutons d'action. Aucune implémentation actuelle pour les backends, à ignorer.) |
| timeout | number | (seconde recommandée à afficher, uniquement pris en charge sur Linux.) |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | (s'est-il déjà soumis au service de notification système?) |
| backend | string | (backend utilisé réellement) |
| error | string | Erreur d'information, vide lors du succès |

```javascript
await __A.notification.notify('下载完成', '文件已保存到 Downloads');
await __A.notification.notify('警告', '磁盘空间不足',
    'critical', '', true);
```

