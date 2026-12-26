---
layout: doc
---

# ayiyoyoyo.api.dialog <Badge type="tip" text="Since 25.5.1.1" />

Fournit un support pour les dialogues du système natif

Supporte les suivantes :
- Ouvrir un fichier
- Enregistrer un fichier
- Sélectionner un dossier
- Boîte de confirmation

Définition du nom de fichier dans les paramètres :

Type 1 (\*.ext11;\*.ext12;\*.ext13...) \| Type 2 (\*.ext21;\*.ext22;\*.ext23...) ...

Par exemple :
Fichiers de texte (\*.txt;\*.md) \| Code source de programme (\*.c;\*.py;\*.java;\*.cpp)

## confirm(message, title) <Badge type="tip" text="Since 25.5.1.1" /> {#confirm}

Boîte de dialogue d'approbation

| Paramètres | Type | Description |
|:---|:---|:---|
| message | string | (optionnel) Contenu de la boîte de dialogue, par défaut ''. |
| title | string | (optionnel) Titre de la boîte de dialogue, par défaut ''. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Choisissez Confirmer Retourner true, tous les autres retournent false. |

```javascript
await __A.dialog.confirm('真的确认下一步操作吗？', '请确认');
```

## openDir(directory, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openDir}

Boîte de dialogue de sélection de dossier (répertoire)

| Paramètres | Type | Description |
|:---|:---|:---|
| directory | string | (optionnel) Chemin du répertoire ouvert, par défaut null. |
| allow_multiple | boolean | (optionnel) Autorise-t-on plusieurs choix ? Par défaut false. |

| Retour de valeur | Description |
|:---|:---|
| array \| null | Liste des fichiers sélectionnés, annuler ou quitter pour sortir retourne null. |

```javascript
await __A.dialog.openDir();

await __A.dialog.openDir(null, true);

await __A.dialog.openDir('', false);
```

## ouvrirFichier(directory, file_types_in_str, allow_multiple) <Badge type="tip" text="Since 25.5.1.1" /> {#openFile}

Ouvrir la boîte de dialogue de fichier

| Paramètres | Type | Description |
|:---|:---|:---|
| directory | string | (optionnel) Chemin du répertoire ouvert, par défaut null. |
| file_types_in_str | string | (Optionnel) Extension du fichier, par défaut " (\*.\*)". Voir la documentation sur les définitions des extensions de fichiers de ce module. |
| allow_multiple | boolean | (optionnel) Autorise-t-on plusieurs choix ? Par défaut false. |

| Retour de valeur | Description |
|:---|:---|
| array \| null | Liste des fichiers sélectionnés, annuler ou quitter pour sortir retourne null. |

```javascript
await __A.dialog.openFile();

await __A.dialog.openFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)', true);
```

## enregistrerFichier(directory, file_types_in_str) <Badge type="tip" text="Since 25.5.1.1" /> {#saveFile}

Enregistrer sous la boîte de dialogue

| Paramètres | Type | Description |
|:---|:---|:---|
| directory | string | (optionnel) Chemin du répertoire ouvert, par défaut null. |
| file_types_in_str | string | (Optionnel) Extension du fichier, par défaut " (\*.\*)". Voir la documentation sur les définitions des extensions de fichiers de ce module. |

| Retour de valeur | Description |
|:---|:---|
| array \| null | Liste des fichiers sélectionnés, annuler ou quitter pour sortir retourne null. |

```javascript
await __A.dialog.saveFile();

await __A.dialog.saveFile(null, '所有文件 (*.*) | 文档文件 (*.doc;*.md;*.txt) | 程序源码 (*.c;*.cpp;*.py;*.java)');
```

