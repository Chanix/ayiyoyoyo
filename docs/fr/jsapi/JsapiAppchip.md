---
layout: doc
---

# ayiyoyoyo.api.appchip <Badge type="tip" text="Since 26.11.11.1" />

Gérer les mini-applications, y compris l'exécution, l'installation, la désinstallation, le packaging, etc.

::: warning Avertissement
Ce module est réservé exclusivement à ayiyoyoyo ; ne l'utilisez pas si ce n'est pas nécessaire.
:::

## checkUpdate(appchip_id) <Badge type="tip" text="Since 26.12.12.1" /> {#checkUpdate}

Vérifier s'il existe une nouvelle version de la mini-application spécifiée (seulement vérification, sans téléchargement ni installation).

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Vérifie si le processus a été terminé (false en cas d'erreur de réseau ou de format). |
| appchip_id | string \| null | Identifiant de la mini-application. |
| current | string \| null | Version locale. |
| latest | string \| null | Version sur la source d'actualisation. |
| has_update | boolean | Peut-on passer à une version plus récente ? |
| source | string \| null | Mettre à jour le domaine source pour l'affichage de l'interface. |
| msg | string | Texte d'explication. |

```javascript
const r = await __A.appchip.checkUpdate('calc');
if (r.has_update) {
    // r.current -> r.latest，来源 r.source
}
```

## createBlank(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createBlank}

Créer une nouvelle mini-application (à partir d'un squelette vide).

| Paramètres | Type | Description |
|:---|:---|:---|
| config | object | Configuration de la mini-application, doit inclure id et name. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de création, contenant ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createBlank({
    id: 'my-app',
    name: '我的应用',
    win_width: 1024,
    win_height: 768,
});
```

## createLocalhost(config, src_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#createLocalhost}

Créer une nouvelle mini-application (empaqueter un site local).

Copier l'intégralité du répertoire du site local spécifié dans le webroot de la nouvelle mini-application, avec l'entrée fixée sur index.html.

| Paramètres | Type | Description |
|:---|:---|:---|
| config | object | Configuration de la mini-application, les champs sont indiqués ci-dessous @example. |
| src_dir | string | Chemin complet du répertoire du site local. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de création, contenant ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createLocalhost({ name: '我的应用' }, 'path');
```

## createRemote(config) <Badge type="tip" text="Since 26.11.11.1" /> {#createRemote}

Créer une nouvelle mini-application (empaqueter le site distant).

| Paramètres | Type | Description |
|:---|:---|:---|
| config | object | Configuration de la mini-application, les champs sont indiqués ci-dessous @example. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de création, contenant ok / id / msg / path / icon. |

```javascript
const res = await __A.appchip.createRemote({
    name: '我的应用',
    url: 'https://example.com',
    win_width: 1280,
    win_height: 800,
});
```

## exist(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#exist}

Vérifier si la mini-application spécifiée est installée.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | Identifiant de mini-application |

| Retour de valeur | Description |
|:---|:---|
| boolean | Existence de la mini-application. |

```javascript
await __A.appchip.exist('default');
```

## getDirAppchip(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirAppchip}

Obtenir le répertoire du programme de la mini-application spécifiée.

::: info Remarque
Seul le chemin est concaténé selon les normes ; il n'est pas vérifié si la mini-application spécifiée existe réellement.
Les mini- applications intégrées n'ont pas de répertoire sur disque, retourne None.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| string \| null | Chemin absolu du répertoire des mini- applications ; les mini- applications intégrées retournent null. |

```javascript
const dir = await __A.appchip.getDirAppchip('default');
const currentDir = await __A.appchip.getDirAppchip(); // 默认为当前小应用
```

## getDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirData}

Obtenir le répertoire de données de la mini-application spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| string | Chemin absolu du répertoire de données de la mini-application. |

```javascript
await __A.appchip.getDirData();
await __A.appchip.getDirData('default');
```

## getDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#getDirWebview}

Obtenir le répertoire de données des contrôles navigateur de la mini-application spécifiée.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| string | Chemin absolu du répertoire de données des contrôles navigateur de la mini-application. |

```javascript
await __A.appchip.getDirWebview();
await __A.appchip.getDirWebview('default');
```

## inspectWebsite(url) <Badge type="tip" text="Since 26.12.26.1" /> {#inspectWebsite}

Détecter les candidats titre, description et icône d'un site distant (lecture seule, sans écriture de fichiers).

Seulement capturer le HTML statique/icônes, sans exécuter le JS du page ; les requêtes et redirections passent par la vérification de l'adresse publique,
limiter le délai d'attente et la taille de la réponse. En cas de détection échouée, aucune exception n'est levée ; dans le retour de valeur, ok est false ; l'appelant
peut toujours utiliser suggested_name et suggested_id pour continuer à créer.

| Paramètres | Type | Description |
|:---|:---|:---|
| url | string | Adresse du site à détecter, doit commencer par http:// ou https://. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
|  |  | site_name, icons, suggested_name, suggested_id, warnings, msg ; |
|  |  | mini-application 每项包含 url、source、sizes、preview_png（64px PNG 的 data URL）。 |

```javascript
const info = await __A.appchip.inspectWebsite('https://example.com');
if (info.ok) {
    console.log(info.suggested_name, info.icons[0]?.url);
}
```

## installFromUrl(url) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromUrl}

Installer la mini-application depuis l'URL spécifiée (installation par substitution). Le lien peut être un lien direct vers un zip ou une liste mise à jour update.json.

::: info Remarque
- Détection automatique du contenu du lien : lorsque le contenu téléchargé correspond à une liste mise à jour légale (incluant version / url / sha256),
Traitement selon la procédure de liste — téléchargement du zip pointé par l'url dans la liste, vérification du sha256 (ainsi que du size, si fourni dans la liste),
et comparaison entre la version de appchip.json au sein du paquet et celle de la liste ; sinon, installation via le lien direct vers zip.
- L'adresse de la liste mise à jour est \`update\_url\` de appchip.json : le même lien peut être utilisé pour l'installation initiale,
ou pour « vérifier les mises à jour ».
- Il s'agit d'une action d'installation explicite : lorsqu'elle est déjà installée, il est possible de la remplacer, de la réinstaller ou de la remettre à une version antérieure (checkUpdate ne permet que l'évolution, pas la rétrogradation).
- Seule la répertoire du programme est remplacée ; les répertoires de données de la mini-application et de webview sont conservés ; en cas d'échec à n'importe quel stade, le répertoire du programme existant ne sera pas modifié.
- En cas d'échec de la connexion directe vers l'adresse GitHub, une tentative automatique de redémarrage via un nœud accéléré est effectuée.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| url | string | L'adresse de téléchargement du fichier zip, ou celle de update.json (liste mise à jour). |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| version | string \| null | Version installée réellement (version de appchip.json au sein du paquet). |
| previous | string \| null | Version déjà installée avant l'installation ; null lors de la première installation. |

```javascript
// zip 直链
const r1 = await __A.appchip.installFromUrl('https://example.com/myapp-1.0.1.zip');
// 更新清单链接（与 appchip.json 的 update_url 相同）：首次安装 / 重装 / 降级
const r2 = await __A.appchip.installFromUrl('https://example.com/appchip/myapp/update.json');
```

## installFromZip(zip_file) <Badge type="tip" text="Since 26.11.11.1" /> {#installFromZip}

Installer une mini-application à partir d'un fichier zip (installation sur le même disque).

| Paramètres | Type | Description |
|:---|:---|:---|
| zip_file | string | Chemin du fichier zip. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'installation, contenant ok / id / msg. |

```javascript
const res = await __A.appchip.installFromZip('C:/downloads/myapp.zip');
```

## installUpdate(appchip_id, expect_version) <Badge type="tip" text="Since 26.12.12.1" /> {#installUpdate}

Télécharger et installer la nouvelle version de la mini-application spécifiée (remplacement du répertoire programme, conservation du répertoire données).

::: info Remarque
Tout le processus se déroule dans un répertoire temporaire ; en cas d'échec d'une étape, le répertoire programme existant ne sera pas modifié :
Prendre update.json → Télécharger zip → Vérifier sha256 / taille → Vérifier l'id et la version au sein du paquet
→ Installation sur le même disque (déplacement du répertoire ancien, rollback en cas d'échec).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |
| expect_version | string | (Optionnel) Version cible confirmée par l'utilisateur. Passée lors de l'appel, elle correspond à la source d'actualisation |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | L'installation a-t-elle réussi ? |
| appchip_id | string \| null | Identifiant de la mini-application. |
| previous | string \| null | Version avant l'upgrade. |
| version | string \| null | Version installée réellement. |
| msg | string | Texte d'explication. |

```javascript
const r = await __A.appchip.installUpdate('calc', '26.12.12.2');
```

## isKitAvailable() <Badge type="tip" text="Since 26.11.11.1" /> {#isKitAvailable}

Vérifier s'il existe un fichier exécutable de version DEBUG (Kit) dans le même dossier.

| Retour de valeur | Description |
|:---|:---|
| boolean | La version Kit est-elle disponible ? |

```javascript
const ok = await __A.appchip.isKitAvailable();
```

## list() <Badge type="tip" text="Since 26.11.11.1" /> {#list}

Obtenir la liste de toutes les mini-applications installées (sauf celles commençant par '\_').

| Retour de valeur | Description |
|:---|:---|
| array | Liste d'objets triés par ordre croissant selon l'ID de la mini-application. |

```javascript
// 获取所有已安装的小应用列表（包括默认小应用）
const all_appchips = await __A.appchip.list();
```

## pack(appchip_id, out_dir) <Badge type="tip" text="Since 26.11.11.1" /> {#pack}

Packer les mini-applications installées en un zip distribuable.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | Identifiant de la mini-application. |
| out_dir | string | Chemin complet du dossier de sortie. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'empaquetage, contenant ok / id / msg / path / size / overwritten. |

```javascript
const res = await __A.appchip.pack('myapp', 'C:/out');
```

## resetDirData(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirData}

Vider le contenu du répertoire des données de la mini-application spécifiée, en conservant le répertoire lui-même.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat, contenant ok / id / msg. |

```javascript
const res = await __A.appchip.resetData('myapp');
```

## resetDirWebview(appchip_id) <Badge type="tip" text="Since 26.11.11.1" /> {#resetDirWebview}

Vider le contenu du répertoire des données navigateur de la mini-application spécifiée, en conservant le répertoire lui-même.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat, contenant ok / id / msg. |

```javascript
const res = await __A.appchip.resetWebview('myapp');
```

## run(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#run}

Exécuter la mini-application spécifiée en tant que processus indépendant (sans attendre sa fin).

Choisir la version de production ou la version DEBUG (Kit) à exécuter selon in_debug_mode :
- in_debug_mode=True → Démarrer la version xxxKit du même répertoire ;
- in_debug_mode=False → Démarrer le fichier d'exécution actuel (version de production) ;
- in_debug_mode=None → Utiliser ayiyoyoyo.is_debug (comportement par défaut).

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |
| params | string | (Optionnel) Paramètres ligne de commande supplémentaires, analysés selon les règles du shell. Valeur par défaut : "". |
| in_debug_mode | boolean | (Optionnel) Exécuter en mode DEBUG. |

| Retour de valeur | Description |
|:---|:---|
| number | Numéro de processus (PID) du nouveau processus exécutant la mini-application. |

```javascript
const pid = await __A.appchip.run('myapp');
const pid2 = await __A.appchip.run('myapp', '--verbose', false);
const pid3 = await __A.appchip.run('myapp', '', true);
```

## runWait(appchip_id, params, in_debug_mode) <Badge type="tip" text="Since 26.11.11.1" /> {#runWait}

Exécuter la mini-application spécifiée et attendre sa fin de traitement, retourner le résultat d'exécution.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | (Optionnel) Identifiant de mini-application. Valeur par défaut : null (c'est-à-dire la mini-application actuelle). |
| params | string | (Optionnel) Paramètres ligne de commande supplémentaires, analysés selon les règles du shell. Valeur par défaut : "". |
| in_debug_mode | boolean | (Optionnel) Exécuter en mode DEBUG. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat d'exécution, incluant retcode / stdout / stderr. |

```javascript
const result = await __A.appchip.runWait('default');
console.log(result.retcode, result.stdout, result.stderr);
```

## setTags(appchip_id, tags) <Badge type="tip" text="Since 26.12.27" /> {#setTags}

Définir les étiquettes de la mini-application et écrire à nouveau dans appchip.json.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | Identifiant de mini-application |
| tags | array | Liste d'étiquettes ; suppression des espaces, suppression des doublons ; jusqu'à 16 éléments, chacun ne dépassant pas 12 caractères |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de la définition, incluant ok / id / tags / msg |

```javascript
await __A.appchip.setTags('myapp', ['AI', '阅读']);
```

## uninstall(appchip_id, purge) <Badge type="tip" text="Since 26.11.11.1" /> {#uninstall}

Désinstaller la mini-application spécifiée.

- Quand purge est True, supprimer le paquet de l'application mini, le dossier des données et le dossier des données Webview ;
- Quand purge est False, supprimer uniquement le paquet, conserver les données.

| Paramètres | Type | Description |
|:---|:---|:---|
| appchip_id | string | Identifiant de la mini-application. |
| purge | boolean | (Optionnel) Supprimer complètement toutes les données associées. Valeur par défaut : false. |

| Retour de valeur | Description |
|:---|:---|
| object | Résultat de l'installation, incluant ok / id / msg. |

```javascript
await __A.appchip.uninstall('myapp');
await __A.appchip.uninstall('myapp', true);
```

