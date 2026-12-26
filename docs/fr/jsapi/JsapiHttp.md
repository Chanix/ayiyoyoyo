---
layout: doc
---

# ayiyoyoyo.api.http <Badge type="tip" text="Since 26.12.12.1" />

Demande HTTP générique, retournant une réponse structurée.

Points clés de conception :
- request bloque en synchronie jusqu'à obtention de la réponse, renvoyant {ok, status, headers, text, json, error}.
- ok=True indique que la demande est terminée et qu'une réponse a été obtenue (ce qui ne signifie pas que status soit 2xx).
- ok=False indique des situations où la connexion échoue, le timeout se produit, ou il y a des erreurs DNS/SSL, etc., entraînant l'absence de réponse.
- Envoyer une demande côté Python, contournant les restrictions CORS/Origin du fetch côté frontend en mode HTML inline.
- Aucune nouvelle dépendance, basée sur urllib.
- Pas de support pour progression ni annulation ; pour la transmission de gros fichiers, utiliser JsapiDownload.

## request(method, url, headers, body, timeout) <Badge type="tip" text="Since 26.12.12.1" /> {#request}

Lancer une demande HTTP, bloquant jusqu'à obtention de la réponse.

::: info Remarque
- method prend en charge GET/POST/PUT/DELETE/PATCH/HEAD, etc., sans tenir compte de la casse.
- Quand body est une chaîne de caractères, il est envoyé en codage UTF-8 ; si Content-Type n'est pas spécifié, text/plain est utilisé par défaut.
- Redirection sera suivie, mais uniquement http/https ; https ne doit pas être dégradé vers http ; la destination de redirection effectuera également la vérification des adresses ci-dessous.
- Accès uniquement aux adresses publiques : l'URL sera résolue vers les adresses réseau local/intranet/local link non publiques (anti SSRF).
- Les proxies TUN comme Clash/mihomo, en mode fake-ip, résoudront le domaine vers 198.18.0.0/15 (par défaut 198.18.0.1/16) ;
Ce segment n'est autorisé que lors de la résolution par domaine, afin d'éviter que les requêtes soient interceptées à tort après l'activation du proxy ; l'utilisation directe de l'IP sera toujours refusée.
- Limite du corps de réponse : 8 MiB ; au-delà, on renvoie ok=false et l'lecture est interrompue.
- timeout est la limite totale de durée pour toute requête (connexion + attente + lecture).
- Les noms de clés des en-têtes de réponse sont uniformément convertis en minuscules.
- Lorsque le Content-Type de la réponse contient application/json, on tentera de résoudre vers le champ json.
:::

| Paramètres | Type | Description |
|:---|:---|:---|
| method | string | Méthode HTTP, comme 'GET', 'POST'. |
| url | string | Adresse de requête, uniquement http/https autorisés. |
| headers | object | (Optionnel) En-têtes de requête. Les valeurs clé-valeur seront converties en chaînes de caractères. |
| body | string | (facultatif) Texte du corps de la requête. Si null, aucun body n'est envoyé. |
| timeout | number | (mini-application) Tempo d'échec total de la requête (secondes), par défaut 30. |

Retour de valeur : `object`

| Champ | Type | Description |
|:---|:---|:---|
| ok | boolean | Vérifier si la demande est terminée et obtenir la réponse |
| status | number \| null | Code de statut HTTP, null en cas d'échec |
| headers | object | En-tête de réponse, noms des clés en minuscules |
| text | string \| null | Texte du corps de réponse, null en cas d'échec |
| json | any \| null | Résultat lorsque le corps de réponse est au format JSON et qu'il est correctement décodé |
| error | string | Erreur d'information, vide lors du succès |

```javascript
const res = await __A.http.request('GET', 'https://api.example.com/users');
if (res.ok && res.status === 200) console.log(res.json);

const res2 = await __A.http.request('POST', 'https://api.example.com/users',
    { 'Content-Type': 'application/json' },
    JSON.stringify({ name: 'Alice' }));
```

