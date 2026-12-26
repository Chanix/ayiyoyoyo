---
layout: doc
---

# Packaging et distribution {#packaging}

Après le développement de la mini-application, elle est packagée en fichier zip et distribuée aux utilisateurs.

## Emballage

Emballer avec la fonction « Emballer une petite application » du DevKit.

### Étapes de compression

1. Ouvrez le DevKit et sélectionnez « Packer une mini-application ».
2. Sélectionner la mini-application à packager dans la liste déroulante
3. Dossier d'exportation
4. Cliquez sur « Packager »

### Produit emballé

Le produit est un fichier zip dont le nom de fichier est fixé à `<appchip-id>.zip`.

Structure des dossiers au sein du zip :

```
<appchip-id>.zip
└─ <appchip-id>/
   ├─ appchip.json
   ├─ appchip.ico
   ├─ js/
   └─ webroot/
```

Lors du packaging, tous les fichiers situés dans le répertoire de la mini-application sont **comprimés**, sans aucune exclusion. Les développeurs doivent s'assurer que le répertoire est propre et ne contient pas de contenus non distribuables tels que `.git`, `node_modules` ou fichiers temporaires.

### Chemin d'écriture

Le répertoire d'écriture est choisi par l'utilisateur ; les fichiers finaux sont `<输出目录>/<appchip-id>.zip`. Si un fichier portant le même nom existe déjà, il sera simplement remplacé.

## Distribution

Il existe deux méthodes de distribution.

### Distribution depuis les fichiers

Envoyer directement `<appchip-id>.zip` à l'utilisateur. L'utilisateur sélectionne l'installation locale en format zip dans le « gestionnaire de mini-applications ».

Idéal pour :

- Partage interne
- Envoi par e-mail ou via des applications de messagerie instantanée
- Stockage sur un disque partagé ou dans un répertoire partagé

### Distribution depuis un lien

Placer `<appchip-id>.zip` sur un serveur ou dans un hébergement statique (GitHub Release, object storage, etc.) ; l'utilisateur colle le lien, et la base automatise la téléchargement et l'installation.

Si une liste de mises à jour `update.json` est également préparée, il est possible d'envoyer directement son adresse (`update_url`) à l'utilisateur : le même lien peut être utilisé pour l'installation initiale ainsi que pour les mises à jour ultérieures « vérifier les mises à jour ». Le format de la liste, les exigences d'hébergement et le processus complet sont décrits dans [Publication et mise à niveau](/fr/appchip-update).

Idéal pour :

- Publication publique
- L'utilisateur doit obtenir la dernière version

L'installation depuis un lien vérifie `sha256` / `size` selon la liste (si fournie), mais **ne vérifie pas la signature** (ne valide pas l'identité du publieur).

## Processus d'installation

L'utilisateur installe dans le « gestionnaire de mini-applications » (barre supérieure « + Ajouter » → « Installer une mini-application… ») :

**À partir de fichier** :

1. Cliquez sur le bouton « Sélectionner », choisissez un zip local
2. Cliquez sur « Installer »

**À partir d'un lien** :

1. Saisissez l'adresse `update.json` (ou lien direct vers zip) dans le champ « Installer depuis un lien »
2. Cliquez sur « Installer »

Une fois l'installation terminée, la mini-application apparaît dans la liste « Installées ».

## Installation par substitution

Si l'ID appchip cible existe déjà, l'installation **substitue** le répertoire du programme de la version ancienne.

Les répertoires de données (`appdata/data/<id>/`) et les répertoires de données webview (`appdata/wvdata/<id>/`) **restent inchangés**, afin que les données de l'utilisateur ne soient pas perdues.

Installation complète est également une méthode pour mettre à jour les mini-applications — re-packager la version nouvelle, permettant aux utilisateurs de réinstaller. Les mini-applications configurées avec `update_url` supportent également l'option « Vérifier les mises à jour » dans le gestionnaire via le bouton droit, pour comparer les versions et procéder à l'upgrade ; pour plus de détails, voir [Publication et mise à niveau](/fr/appchip-update).

## Désinstallation

Supprimer la mini-application dans le « Gestionnaire de mini-applications ». Il existe deux modes :

- **Seulement supprimer le programme** : conservez le dossier des données, pour pouvoir continuer à l'utiliser après réinstallation
- **Suppression complète** : supprimez tout, y compris le dossier des données et le dossier des données webview
