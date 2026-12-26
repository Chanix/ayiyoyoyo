---
layout: doc
---

# ayiyoyoyo.api.autostart <Badge type="tip" text="Since 26.12.12.1" />

Gestion de l'autostart des mini-applications.

Configurer, annuler et consulter l'autostart pour les mini-applications spécifiées.

Prise en charge :
- Windows : raccourcis .lnk dans le dossier de démarrage
- Linux : fichiers .desktop dans \~/.config/autostart/
- macOS : fichiers plist dans \~/Library/LaunchAgents/

## disable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#disable}

Annuler l'autostart de la mini-application spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| boolean | Annulation réussie. |

```javascript
await __A.autostart.disable();
await __A.autostart.disable('myapp');
```

## enable(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#enable}

Définir le mini-application spécifié pour démarrage automatique à l'allumage.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| boolean | Définition réussie ? |

```javascript
await __A.autostart.enable();
await __A.autostart.enable('myapp');
```

## isEnabled(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#isEnabled}

Vérifier si le mini-application spécifié est déjà configuré pour démarrage automatique à l'allumage.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| boolean | Défini ? |

```javascript
const on = await __A.autostart.isEnabled();
```

