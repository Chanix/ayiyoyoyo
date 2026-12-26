---
layout: doc
---

# ayiyoyoyo.api.fs <Badge type="tip" text="Since 26.11.11.1" />

Opérations de fichier système.

Fournir des capacités de lecture/écriture de texte, de données binaires, d'opérations de répertoires, etc., pour fonctionner avec les droits d'utilisateur actuel.

## basename(path) <Badge type="tip" text="Since 26.11.11.1" /> {#basename}

Obtenir la partie nom du fichier dans une path.

::: info Remarque
Retourner une chaîne vide en cas d'exception.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Retour de valeur | Description |
|:---|:---|
| string | Nom de fichier, vide si échec. |

```javascript
const name = await __A.fs.basename('C:/a/b.txt');  // name === 'b.txt'
```

## copy(src, dst, overwrite) <Badge type="tip" text="Since 26.11.11.1" /> {#copy}

Copier un fichier ou un répertoire.

::: info Remarque
Pour les fichiers, utiliser shutil.copy2 (conservation des métadonnées) ; pour les répertoires, utiliser shutil.copytree.
Par défaut, overwrite=False ; si l'objet existe déjà, l'opération échoue.
Lorsque overwrite=True pour un répertoire, le répertoire cible est remplacé dans son intégralité (sans fusion) : copie complète vers un répertoire temporaire,
puis transfert en entrée après succès ; si l'opération échoue, le répertoire cible original reste inchangé, aucun contenu incomplet n'apparaît.
Les chevauchements entre source et cible (mêmes chemins / cible dans la source / source dans la cible) sont refusés.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| src | string | Chemin de la source. |
| dst | string | Chemin de la destination. |
| overwrite | boolean | (Obligatoire) Si l'objet existe déjà, vérifier si il faut le recopier. Par défaut, false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
await __A.fs.copy('C:/a.txt', 'C:/a.bak');
await __A.fs.copy('C:/dir', 'C:/dir2', true);
```

## dirname(path) <Badge type="tip" text="Since 26.11.11.1" /> {#dirname}

Obtenir la partie parent du chemin.

::: info Remarque
Retourner une chaîne vide en cas d'exception.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Retour de valeur | Description |
|:---|:---|
| string | Répertoire parent, si l'opération échoue, la chaîne vide est renvoyée. |

```javascript
const dir = await __A.fs.dirname('C:/a/b.txt');  // dir === 'C:/a'
```

## exists(path) <Badge type="tip" text="Since 26.11.11.1" /> {#exists}

Vérifier si le chemin existe.

::: info Remarque
Supprime automatiquement OSError ; pour les situations telles que manque de droits ou chemin invalide, False est également renvoyé ; des valeurs non liées au chemin comme path None renvoient également False.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Vérifier l'existence du chemin. |

```javascript
const ok = await __A.fs.exists('C:/a.txt');
if (ok) console.log('存在');
```

## extract(archive, dest, strip_top) <Badge type="tip" text="Since 26.12.12.2" /> {#extract}

Décompresser le fichier archive (zip ou tar.gz).

- Soutient \`.zip\` / \`.tar.gz\` / \`.tgz\` / \`.tar\` ; les barres inverses dans les chemins membres sont traitées comme \`/\`,
Pour \`strip\_top=True\`, la première couche de répertoires est supprimée (applicable à zip et tar)
- Vérification complète avant décompression (chemin absolu / \`..\` traverse / type membre : seuls les fichiers et répertoires ordinaires sont acceptés ;
tar rejette également toutes les liens symboliques et liens durs ; après décompression, les droits sont restaurés selon les attributs externes pour zip)
- Protection contre zip bomb : si le nombre d'éléments dépasse 100000 ou la taille totale de décompression déclarée dépasse 2 GiB, la demande est directement rejetée sans créer aucun fichier
- Décompression initiale dans un répertoire temporaire à côté du répertoire cible, uniquement après succès complet : si le répertoire cible n'existe pas, il est renommé globalement ;
Lorsque le répertoire cible existe déjà, les fichiers sont fusionnés (fichiers avec le même nom sont remplacés, les autres fichiers existants sont conservés).
Vérification ou décompression échouée ne laisse pas de contenu incompris, et ne modifie pas les répertoires cibles existants

::: info Remarque
Sélection automatique de l’implémentation selon le nom de fichier, \*\*zip sous Windows et tar.gz sous Unix sont tous deux pris en charge\*> :
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| archive | string | Chemin du fichier d’archive. |
| dest | string | Répertoire cible (créé automatiquement si ce n’est pas déjà présent). |
| strip_top | boolean | (Optionnel) Vouloir éliminer le premier niveau de répertoires. Par défaut : false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| files | number | Nombre de fichiers décompressés |
| dest | string | Répertoire cible |
| msg | string | Description du résultat |

```javascript
const r = await __A.fs.extract('C:/dl/payload.zip', 'C:/app/bin_1.2.3');
if (!r.ok) console.error(r.msg);
```

## isDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isDir}

Vérifier si un chemin est un répertoire.

::: info Remarque
Absorbe automatiquement OSError ; retourne False en cas de droits insuffisants, de chemin invalide, etc.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Est-ce que le chemin est un répertoire ? |

```javascript
const ok = await __A.fs.isDir('C:/dir');
if (ok) console.log('是目录');
```

## isFile(path) <Badge type="tip" text="Since 26.11.11.1" /> {#isFile}

Déterminer si le chemin est un fichier.

::: info Remarque
Absorbe automatiquement OSError ; retourne False en cas de droits insuffisants, de chemin invalide, etc.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Le chemin est-il un fichier ? |

```javascript
const ok = await __A.fs.isFile('C:/a.txt');
if (ok) console.log('是文件');
```

## join(parts) <Badge type="tip" text="Since 26.11.11.1" /> {#join}

Joindre les chemins.

::: info Remarque
Joindre avec le séparateur système, traitement automatique des séparateurs superflus.
Retourner une chaîne vide en cas de paramètres nuls ou d'erreur.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| parts | string | Fragment de chemin, paramètres variables. |

| Retour de valeur | Description |
|:---|:---|
| string | Résultat de la jointure, chaîne vide en cas d'échec. |

```javascript
const p = await __A.fs.join('C:/a', 'b', 'c.txt');
// p === 'C:/a/b/c.txt'（Windows 下为 C:\a\b\c.txt）
```

## listDir(path) <Badge type="tip" text="Since 26.11.11.1" /> {#listDir}

Lister le contenu du répertoire (sans recursion).

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin de répertoire. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| entries | array \| null | Liste d'entrées, chaque entrée contient : |
| name | string | Nom |
| path | string | Chemin complet |
|  |  | is_file (bool) |
|  |  | is_dir (bool) |
| size | number | Nombre de octets (0 pour les dossiers) |
| mtime | number | Date de modification |

```javascript
const res = await __A.fs.listDir('C:/dir');
if (res.ok) for (const e of res.entries) console.log(e.name, e.is_dir);
```

## mkdirs(path) <Badge type="tip" text="Since 26.11.11.1" /> {#mkdirs}

Création récursive de dossiers (incluant tous les dossiers parents nécessaires).

::: info Remarque
Aucune erreur si le dossier existe déjà.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin de répertoire. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| created | boolean | Est-ce une création nouvelle cette fois-ci (false si il existe déjà) |

```javascript
await __A.fs.mkdirs('C:/a/b/c');
```

## readBase64(path) <Badge type="tip" text="Since 26.11.11.1" /> {#readBase64}

Lire un fichier binaire et retourner le contenu en base64.

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin du fichier. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| base64 | string \| null | Contenu base64 (en cas de succès) |
| size | number \| null | Nombre de bytes (en cas de succès) |

```javascript
const res = await __A.fs.readBase64('C:/a.png');
if (res.ok) img.src = 'data:image/png;base64,' + res.base64;
```

## readText(path, encoding) <Badge type="tip" text="Since 26.11.11.1" /> {#readText}

Lire un fichier texte.

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin du fichier. |
| encoding | string | (Optionnel) Codage, par défaut 'utf-8-sig'. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| text | string \| null | Contenu du fichier (en cas de succès) |

```javascript
const res = await __A.fs.readText('C:/a.txt');
if (res.ok) console.log(res.text);
```

## remove(path) <Badge type="tip" text="Since 26.11.11.1" /> {#remove}

Supprimer un fichier ou un répertoire vide.

::: info Remarque
En cas d'absence du chemin, on considère que la suppression a été effectuée et on retourne un succès.
Le rmtree échouera si le répertoire n'est pas vide.
Les liens symboliques (y compris ceux pointant vers des répertoires, suspendus) ne suppriment que le lien lui-même, sans toucher l'objet cible du lien.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
await __A.fs.remove('C:/a.txt');
```

## rename(src, dst) <Badge type="tip" text="Since 26.11.11.1" /> {#rename}

Renommer ou déplacer des fichiers/répertoires.

::: info Remarque
Au niveau inférieur, on utilise os.replace : les fichiers identiques sont superposés ; lors du déplacement de répertoires, l'objet cible doit être inexistant ou vide.
(POSIX permet de remplacer un répertoire vide, mais sur Windows, si le répertoire cible existe déjà, cela échouera) ; répertoires non vides, fichiers ↔ répertoires, transferts entre disques/volumes
Tous les déplacements échoueront et renverront ok=false (ils ne seront pas automatiquement convertis en copie+suppression).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| src | string | Chemin de la source. |
| dst | string | Chemin de la destination. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
await __A.fs.rename('C:/a.txt', 'C:/b.txt');
```

## rmtree(path) <Badge type="tip" text="Since 26.11.11.1" /> {#rmtree}

Supprimer récursivement un répertoire et son contenu.

::: info Remarque
En cas d'absence du chemin, on considère que la suppression a été effectuée et on retourne un succès.
Les liens symboliques (y compris ceux pointant vers des répertoires, suspendus) ne suppriment que le lien lui-même, sans s'y intégrer.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin de répertoire. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |

```javascript
await __A.fs.rmtree('C:/dir');
```

## sha256(path, chunk_size) <Badge type="tip" text="Since 26.12.12.2" /> {#sha256}

Calculer le sha256 d'un fichier (lecture en flux, sans charger tout le fichier en mémoire).

::: info Remarque
Utilisé pour vérifier les paquets de mise à jour téléchargés : on calcule d'abord l'hachage puis on compare avec la valeur figurant dans la liste ; seul le décompression est effectuée si les deux sont identiques.
Par défaut, on lit 1 Mo à chaque fois ; même pour des paquets de 25 Mo, il n'y aura pas de pic de mémoire.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin du fichier. |
| chunk_size | number | (Optionnel) Nombre de bytes lus à chaque fois, par défaut 1 Mo, plage 4 Ko ~ 16 Mo. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| sha256 | string | Résumé en minuscules hexadécimal ; vide si échec |
| size | number | Nombre de bytes du fichier |
| msg | string | Description du résultat |

```javascript
const r = await __A.fs.sha256('C:/dl/payload.zip');
r.ok && r.sha256 === item.sha256;
```

## stat(path) <Badge type="tip" text="Since 26.11.11.1" /> {#stat}

Obtenir les métadonnées de la path.

::: info Remarque
Symbole de chemin normal suivant les liens symboliques (conforme au support \`stat\`) ; les liens symboliques suspendus ne sont pas considérés comme « inexistants » —
Renvoie ok=True, info contenant les informations propres au lien (is_symlink=True, is_file/is_dir=False).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Path. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| info | object \| null | Métadonnées, incluant size / mtime / ctime / is_file / is_dir / is_symlink / mode |

```javascript
const res = await __A.fs.stat('C:/a.txt');
if (res.ok) console.log(res.info.size);
```

## writeBase64(path, b64, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeBase64}

Écrire le base64 dans un fichier binaire (écriture atomique).

::: info Remarque
par défaut mkdir=False, erreur si le répertoire parent n'existe pas.
compatible avec le préfixe data URL (data:image/png;base64,xxx).
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin du fichier. |
| b64 | string | chaîne base64. |
| mkdir | boolean | (optionnel) Créer automatiquement si le répertoire parent n'existe pas. Par défaut false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| size | number \| null | nombre de bytes écrits (en cas succès) |

```javascript
await __A.fs.writeBase64('C:/a.png', base64Str);
```

## writeText(path, text, encoding, mkdir) <Badge type="tip" text="Since 26.11.11.1" /> {#writeText}

écriture dans un fichier texte (écriture atomique : fichier temporaire + substitution).

::: info Remarque
par défaut mkdir=False, erreur si le répertoire parent n'existe pas.
écriture utilisant uniquement utf-8, sans BOM. Écriture atomique (fichier temporaire + fsync + substitution), préservation des permissions du fichier original sur POSIX.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| path | string | Chemin du fichier. |
| text | string | texte du contenu. |
| encoding | string | (optionnel) codage, par défaut 'utf-8'. |
| mkdir | boolean | (optionnel) Créer automatiquement si le répertoire parent n'existe pas. Par défaut false. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Description du résultat |
| size | number \| null | nombre de bytes écrits (en cas succès) |

```javascript
const res = await __A.fs.writeText('C:/a.txt', 'hello');
const res2 = await __A.fs.writeText('C:/new/dir/a.txt', 'hi', 'utf-8', true);
```

