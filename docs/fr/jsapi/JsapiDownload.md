---
layout: doc
---

# ayiyoyoyo.api.download <Badge type="tip" text="Since 26.12.12.1" />

Télécharger un fichier, avec résultats synchronisés, progression pouvant être interrogée et possibilité d'annulation.

Points clés de conception :
- download bloque jusqu'à la fin du téléchargement, retourne {ok, path, size, error}, le frontend attend directement.
- download est exécuté dans le thread de travail du bridge, sans interférer avec aucune interface graphique, sécurité des threads.
- progress() renvoie un dictionnaire verrouillé à lecture seule, pouvant être appelé en parallèle pendant que download bloque.
- cancel() met à jour le flag d'annulation ; le thread de téléchargement s'interrompt après vérification lors du prochain cycle de lecture.
- Une seule télécharche est autorisée à un moment donné : l'appel en parallèle de download renvoie immédiatement error='Another download is in progress.'
- Support de spécification du Referer.
- Priorité source du nom de fichier : explicitement file_name > Content-Disposition > chemin URL.
- Lorsque overwrite=True (par défaut), le fichier ayant le même nom est remplacé ; lorsque overwrite=False, des suffixes (1) et (2) sont ajoutés automatiquement.

## cancel() <Badge type="tip" text="Since 26.12.12.1" /> {#cancel}

Annule la demande de téléchargement en cours.

Seul le marqueur d'annulation est défini ; l'interruption réelle se produit lors de la prochaine vérification du cycle de lecture dans la thread de téléchargement.
read() bloque lui-même sur le socket, attendant au maximum un temps de lecture par bloc ou un délai d'expiration.

| Retour de valeur | Description |
|:---|:---|
| object | {ok: bool, msg: str} |

```javascript
await __A.download.cancel();
```

## download(url, file_name, save_dir, referer, overwrite) <Badge type="tip" text="Since 26.12.12.1" /> {#download}

Téléchargement synchrone du fichier ; retourne seulement à la fin du processus de blocage.

::: info Remarque
Priorité source du nom de fichier : explicitement file_name > Content-Disposition > chemin URL.
Le répertoire de sauvegarde est déterminé par save_dir ; s'il est vide, on utilise le répertoire actif de travail.
Pendant le téléchargement, un fichier temporaire est d'abord écrit ; après confirmation du nom final du fichier, le renommage atomique a lieu.
Lorsque overwrite=True (par défaut), le fichier ayant le même nom est remplacé ; lorsque overwrite=False, des suffixes (1) et (2) sont ajoutés automatiquement.
Une seule tâche de téléchargement est autorisée à tout moment ; si une tâche de téléchargement est déjà en cours, on retourne immédiatement avec error='Another download is in progress.'
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| url | string | Adresse de téléchargement, uniquement http/https supportés. |
| file_name | string | (Optionnel) Nom du fichier ou chemin absolu. Si vide, déterminé par le serveur ou l'URL. |
| save_dir | string | (Optionnel) Dossier de sauvegarde. Si vide, utilise le répertoire actif. |
| referer | string | (Optionnel) En-tête Referer ; pas envoyé si vide. |
| overwrite | boolean | (Optionnel) Si le fichier cible existe déjà, vérifier si il faut le remplacer. Valeur par défaut : true. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| path | string \| null | Chemin absolu réel de sauvegarde ; null en cas d'échec. |
| size | number \| null | Nombre de octets du fichier ; null en cas d'échec. |
| error | string | Erreur d'information, vide lors du succès ; 'Cancelled by user.' lors de l'annulation. |

```javascript
const res = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    'https://example.com/page.html');
// 不覆盖同名文件
const res2 = await __A.download.download(
    'https://example.com/a.zip', '', '/home/user/Downloads',
    '', '', false);
```

## progress() <Badge type="tip" text="Since 26.12.12.1" /> {#progress}

Obtenir le pourcentage de téléchargement actuel.

Peut être appelé en parallèle pendant que download est bloqué. Le retour est une snapshot.

| Retour de valeur | Description |
|:---|:---|
| object | state / downloaded / total / speed / error / path |

```javascript
const p = await __A.download.progress();
if (p.total) bar.value = p.downloaded / p.total * 100;
```

