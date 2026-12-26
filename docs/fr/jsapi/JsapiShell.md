---
layout: doc
---

# ayiyoyoyo.api.shell <Badge type="tip" text="Since 26.11.11.1" />

Interaction Shell système.

## open(target) <Badge type="tip" text="Since 26.11.11.1" /> {#open}

Ouvrir le chemin ou l'URL selon la méthode par défaut du système.

Selon le type de cible, faire appel au traitement par défaut de l'OS :
- Dossier : Ouvrir dans l'explorateur de fichiers
- Fichier : Ouvrir avec le programme par défaut enregistré
- URL : Ouvrir avec le navigateur par défaut

| Paramètres | Type | Description |
|:---|:---|:---|
| target | string | Chemin local ou URL. |

| Retour de valeur | Description |
|:---|:---|
| boolean | Un retour true indique une ouverture réussie, un autre retour false. |

```javascript
await __A.shell.open('C:/myapp');              // 打开目录
await __A.shell.open('C:/doc.pdf');            // 打开文件
await __A.shell.open('https://example.com');   // 打开网页
```

