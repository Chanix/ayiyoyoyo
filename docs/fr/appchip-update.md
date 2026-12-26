---
layout: doc
---

# Publication et mise à jour {#appchip-update}

Après le développement et l'empaquetage d'une mini-application, il est nécessaire de la fournir aux utilisateurs et de publier des nouvelles versions par la suite. Cet article explique le protocole de distribution et de mise à jour des mini-applications ayiyoyoyo : configuration de la source de mise à jour, génération de la liste de mise à jour, hébergement des fichiers, ainsi que comment les utilisateurs installent et mettent à jour.

> En une phrase : **Un lien `update.json` est à la fois source de mise à jour et lien d'installation.**

## Processus global

1. Dans `appchip.json`, indiquez le numéro de version `version` et l'adresse de mise à jour `update_url` ;
2. L'empaquetage donne un fichier zip ;
3. Générez la liste de mise à jour `update.json` (version, adresse zip, sha256, taille) ;
4. Téléversez le zip et `update.json` sur n'importe quel endroit supportant l'accès http/https ;
5. Envoyez `update_url` aux utilisateurs — lors de la première utilisation, ils peuvent l'installer « depuis le lien » ; après l'installation, cliquez avec le bouton droit et sélectionnez « Vérifier les mises à jour » pour passer à la version suivante.

## 1. Déclarer la version et la source de mise à jour dans appchip.json

Pour plus d'informations sur les champs, voir [Introduction à la mini-application - appchip.json](/fr/what-is-appchip#appchip-json). Les deux champs suivants sont liés à la publication et à la mise à jour :

```json
{
  "id": "myapp",
  "version": "1.0.1",
  "update_url": "https://example.com/appchip/myapp/update.json"
}
```

| Champ | Description |
|---|---|
| `version` | Numéro de version, doit être uniquement un **chiffre et un point** (comme `1.0.1`, `26.12.12.2`), par défaut `0.0.0.1` ; pour le prépublié, utilisez le chiffre du quatrième paragraphe (comme `1.0.0.1`), ne pas écrire de suffixes ou préfixes comme `-beta`, `v1.0`. |
| `update_url` | Mettre à jour l'adresse de la liste `update.json`, uniquement les adresses `http` / `https` sont prises en charge ; il est recommandé d'utiliser une adresse permanente et fixe. |

- Ne pas définir `update_url` signifie que la mini-application ne propose pas de mise à jour ; « Vérifier les mises à jour » n'apparaît pas dans le menu contextuel du gestionnaire ;
- L'upgrade ne peut être qu'en hausse, pas en baisse : le numéro de version dans la liste doit être supérieur à celui du système local pour être considéré comme une mise à jour ;
- Chaque mise à jour, `version` dans `appchip.json` doit correspondre à `version` déclaré dans `update.json` (la procédure de validation vérifie cela) ;
- Après modification de `update_url`, il est nécessaire de recompacter et de relancer la publication ; les utilisateurs ne changeront d'adresse qu'après avoir installé la nouvelle version.

## 2. Emballage

Emballez selon la méthode indiquée dans [Emballer et distribuer](/fr/packaging) (le « Mini-application » du DevKit ou `__A.appchip.pack`). Il est conseillé d'ajouter le numéro de version au nom du fichier zip (par exemple `myapp-1.0.1.zip`), et **cezip est le fichier final à téléverser**.

::: warning
Le `sha256` dans `update.json` est calculé à partir du fichier zip final téléversé. Le zip contient des timestamps de fichiers ; un répackage dans le même dossier produira des octets différents, et les hachages ne correspondront pas. Ne répackagez pas après avoir calculé l'hachage ou après téléversement.
:::

## 3. Générer la liste des mises à jour update.json

```json
{
  "version": "1.0.1",
  "url": "myapp-1.0.1.zip",
  "sha256": "d1c4bb39cb369ba4103f2c6e2306700316d41495a9f0068556a02979e05638f6",
  "size": 324
}
```

| Champ | Obligatoire | Description |
|---|---|---|
| `version` | Oui | Nouveau numéro de version, doit correspondre à `^\d+(\.\d+)*$` (chiffres et point), sinon l'ensemble de la liste est annulée. |
| `url` | Oui | L'adresse de téléchargement du zip, `http` / `https` ; **Support des adresses relatives** (résolution d'adresse relative à l'adresse propre `update.json`), et il est également possible d'utiliser des adresses absolues sur d'autres serveurs (comme CDN). |
| `sha256` | Oui | SHA-256 du fichier ZIP, hexadécimal 64 bits ; refus de mise à jour si manquant ou format incorrect |
| `size` | non | nombre de octets du zip ; vérification si présent, sinon interruption en cas de non-conformité |

Les autres champs non reconnus dans la liste sont ignorés par le client.

Mode de génération : choisir l'une des deux options

- Utiliser l'outil fourni par le dépôt de base (recommandé) : exécuter dans le répertoire racine du dépôt ayiyoyoyo-core

  ```
  python tools/make_update_json.py myapp-1.0.1.zip --version 1.0.1
  ```

Le script lit le fichier zip que vous avez sous la main, calculant `sha256` / `size`, et dans `update.json`, convertit `url` en nom de fichier zip (adresse relative, adaptée au fait que le zip et `update.json` se trouvent dans le même dossier). Lorsque le zip se trouve à une autre adresse, on ajoute `--url https://...`. Il effectue également un contrôle interne pour vérifier si la liste du paquet peut être analysée, si `version` au sein du paquet est égal à `--version`, et s'il contient `id`.
- **Auto-génération** : Remplissez le tableau ci-dessus ; pour `sha256`, calculez avec `sha256sum myapp-1.0.1.zip` (Linux) ou `certutil -hashfile myapp-1.0.1.zip SHA256` (Windows).

## 4. Hébergement

Toute hébergement statique accessible via http/https est acceptable : votre propre serveur, le stockage objet, les assets GitHub Release, etc. Veuillez noter ce qui suit :

- `update.json` doit avoir un **cache court** (`Cache-Control: no-cache` ou `max-age=60`), sinon le serveur ou le CDN conserve l'ancien manifeste et les utilisateurs ne verront jamais la nouvelle version ;
- Le nom du fichier ZIP inclut un numéro de version (par exemple `myapp-1.0.1.zip`), et le même URL ne doit pas être modifié pour contenir des informations différentes — si le contenu change, il faut changer le nom du fichier.
- La archive zip `url` dans la liste peut pointer vers d'autres hôtes (par exemple, placer l'archive sur un CDN ou un stockage objet), le client la décodera selon `update.json` ;
- Il est recommandé d'utiliser HTTPS sur l'ensemble du site : `sha256` ne protège que contre les pertes de transmission et les versions mixtes, il ne peut pas empêcher un intermédiaire qui pourrait simultanément altérer la liste et l'archive zip.

## 5. Utilisateur : installation et vérification des mises à jour

### Installation initiale (installation depuis le lien)

1. Ouvrez « Gestionnaire de mini-applications » → « + Ajouter » → « Installer une mini-application… » ;
2. Collez `update_url` (l'adresse de `update.json`) ou un lien direct vers l'archive zip dans le champ « Installer depuis le lien » ;
3. Cliquez sur « Installer ». Le pilote lit la liste, vérifie l'archive zip téléchargée selon `sha256` / `size` et installe ensuite la mini-application ; après l'installation, `update_url` est déjà présent dans la liste de la mini-application, puis vous pouvez vérifier les mises à jour.

### Mise à niveau (vérification des mises à jour)

1. Dans « Gestionnaire de mini-applications », faites un clic droit sur la mini-application → « Vérifier les mises à jour » ;
2. Lorsqu'une nouvelle version est disponible, une boîte de confirmation affichera le numéro de version et l'adresse du domaine d'origine. Après confirmation, téléchargez, vérifiez et remplacez les fichiers du programme ;
3. Ouvrez à nouveau la mini-application pour qu'elle prenne effet (les fenêtres ouvertes conservent le contenu ancien).

### Conventions d'action pour l'installation et la mise à niveau

- Les deux méthodes ne remplacent que le répertoire du programme ; les répertoires des données utilisateur `appdata/data/<id>/` et les répertoires des données navigateur `appdata/wvdata/<id>/` restent inchangés ;
- Si l'un des étapes — téléchargement, vérification de hash, décompression, vérification de la liste interne du paquet — échoue, aucun octet du répertoire du programme existant ne sera modifié ;
- Vérification des mises à jour : uniquement mise à niveau, pas de rétrogradation ; « Installation depuis le lien » est une action d’installation explicite, permettant de réinstaller ou de remettre à l’ancienne version ;
- En cas d’échec, une notification d’erreur est affichée, sans affecter les mini-applications déjà installées ;
- Les étiquettes modifiées par l’utilisateur dans le gestionnaire sont réécrites dans `appchip.json` ; la mise à niveau remplace le fichier de liste, en se basant sur `tags` du nouveau paquet. Pour les étiquettes distribuées à long terme, elles doivent être insérées dans `appchip.json` du code source de la mini-application.

## 6. Règles strictes du protocole

- Les numéros de version ne peuvent être que des chiffres et des points ; `1.1.0-beta`, `v1.1`, `1.1.0+2` sont tous illégaux ;
- Vérification des mises à jour : uniquement mise à niveau, pas de rétrogradation : si la version de liste est ≤ la version locale, on considère que « c’est la dernière version » ;
- `sha256` obligatoire (hexadécimal 64 bits), si `size` existe, il doit correspondre ;
- Le zip doit contenir obligatoirement `appchip.json` (dans le répertoire racine ou dans un sous-répertoire d’un niveau) : son `id` doit correspondre à l’identifiant de la mini-application réellement installée, son `version` doit correspondre à `version` déclaré par `update.json` ;
- Seuls les paquets zip sont acceptés, pas les répertoires ;
- Les identifiants commençant par `ayiyoyoyo` ou `_` sont réservés et ne peuvent pas être utilisés.

## 7. Questions fréquentes

**Après avoir modifié update.json, l’utilisateur vérifie-t-il encore une version ancienne ?**
Vérifier d’abord le cache du hébergeur : `update.json` nécessite un cache court ; le client demande à nouveau la liste à chaque fois, mais si le serveur ou le CDN stocke la liste ancienne, cela entraîne un « échec silencieux ».

**Peut-on d’abord envoyer le zip puis mettre à jour update.json ?**
Il est recommandé de téléverser d'abord un zip, puis de mettre à jour `update.json`, afin d'éviter que les utilisateurs obtiennent la liste avant que le zip ne soit prêt (404).

**Peut-on fournir directement le répertoire ou l'adresse web ?**
Non, le protocole accepte uniquement des fichiers zip.

**API associées**

- [`__A.appchip`](/fr/jsapi/JsapiAppchip) : `pack`, `checkUpdate`, `installUpdate`, `installFromUrl`

