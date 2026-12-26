---
layout: doc
---

# ayiyoyoyo.api.clipboard <Badge type="tip" text="Since 26.11.11.1" />

Fournir la capacité de lecture et d'écriture sur le clavier système, supportant texte et images.
Les images sont transmises au format PNG codé en base64.

## clear() <Badge type="tip" text="Since 26.11.11.1" /> {#clear}

Effacer le clavier.

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Cause de l'échec, vide lors d'une réussite |

```javascript
const r = await __A.clipboard.clear();
```

## getImage() <Badge type="tip" text="Since 26.11.11.1" /> {#getImage}

Lire une image depuis le presse-papiers et retourner un PNG codé en base64.

| Retour de valeur | Description |
|:---|:---|
| string | Données d'image PNG codées en base64 ; si aucune image n'est présente dans le presse-papiers ou la lecture échoue, retourner une chaîne vide |

```javascript
const b64 = await __A.clipboard.getImage();
if (b64) document.querySelector('#preview').src =
    `data:image/png;base64,${b64}`;
```

## getText() <Badge type="tip" text="Since 26.11.11.1" /> {#getText}

Obtenir le texte du presse-papiers.

| Retour de valeur | Description |
|:---|:---|
| string | Texte du presse-papiers ; si le presse-papiers est vide ou la lecture échoue, retourner une chaîne vide |

```javascript
text = await __A.clipboard.getText();
```

## setImage(base64_data) <Badge type="tip" text="Since 26.11.11.1" /> {#setImage}

Écrire l'image codée en base64 dans le presse-papiers.

::: info Remarque
Compatible avec la préfixe \`data:image/png;base64,...\` (sera automatiquement supprimé) ; la validation base64 se fait en mode strict,
les données invalides retournent ok=false. Les chaînes vides retournent ok=false (msg='Empty image data.').
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| base64_data | string | Données d'image codées en base64 (PNG/JPG, converties internes en pixels RGBA) |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Cause de l'échec, vide lors d'une réussite |

```javascript
const r = await __A.clipboard.setImage(base64String);
if (!r.ok) console.warn(r.msg);
```

## setText(text) <Badge type="tip" text="Since 26.11.11.1" /> {#setText}

Écrire du texte dans le presse-papiers.

| Paramètres | Type | Description |
|:---|:---|:---|
| text | string | Texte à copier, chaîne de caractères vide par défaut |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Réussite ? |
| msg | string | Cause de l'échec, vide lors d'une réussite |

```javascript
const r = await __A.clipboard.setText("this is a text");
if (!r.ok) console.warn(r.msg);
```

