---
layout: doc
title: "Canal création par IA (en développement)"
description: "ayiyoyoyo prévoit comment faire en sorte qu'AI crée, valide, installe et gère des mini-applications locales : CLI, modèles, Agent Skill et MCP."
---

# Canal création par IA (en développement) {#ai-create}

::: warning État actuel
Le canal de création par AI est encore en **Phase 1.5 de développement** et n'est pas encore disponible comme fonction officielle. Cette page explique les capacités et limites prévues, tandis que les interfaces et commandes spécifiques seront définies dans les documents lors du lancement.
:::

## Expérience cible

On souhaite que l'utilisateur formule une demande dans l'assistant de programmation par AI / Agent, par exemple :

> « Créer un petit outil de comptabilité local, qui stocke des données avec SQLite et peut exporter en CSV. »

L'Agent peut effectuer tout cela lui-même :

```
写小应用（appchip.json + webroot/js）
→ 校验清单与文件
→ 打包成 zip
→ 安装到 ayiyoyoyo
→ 打开窗口并验证数据写入
```

L'utilisateur n'a pas besoin d'écrire `appchip.json`, et il devrait aussi éviter autant que possible de copier des chemins entre plusieurs interfaces.

## Composants prévus

| Partie | Fonction | État |
|---|---|---|
| `ayiyoyoyo` CLI | Exécution sans interface pour créer, valider, packager, installer, afficher/ouvrir des mini-applications ; prend en charge `--json` et codes de sortie stables | Plan |
| Modèle de mini-application | Fournit un squelette reproductible pour les données locales, le traitement de fichiers, etc. | Plan |
| `appchip.json` JSON Schema | Permet aux outils/éditeurs de valider les champs et les types | Plan |
| `llms.txt` de niveau produit | Permet à l'IA d'extraire les descriptions produits, la documentation rapide, les limites et les exemples | Actuellement, il n'y a que des références JSAPI (`/llms.txt`), dans le plan d'accès au produit |
| Compétence Agent officielle | Indique à l'IA quand choisir ayiyoyoyo, comment créer/valider/installer/diagnostiquer | Plan |
| Serveur MCP | Expose la création, la validation, le packaging, l'installation, l'ouverture, etc., comme outils aux clients compatibles avec MCP | Plan |

## Pourquoi choisir appchip comme produit de l'IA

- C'est un **dossier local + liste**, que l'IA peut générer comme si elle écrivait un projet frontend ordinaire ;
- Il existe un protocole clair pour `appchip.json` et l'empaquetage/la mise à jour, les produits peuvent être vérifiés, installés et mis à niveau ;
- Les petites applications peuvent lire et écrire des fichiers locaux, accéder à SQLite, ce qui convient aux « petits outils locaux générés par l'IA » plutôt qu'à une simple page web ;
- Le socle gère les fenêtres, le répertoire des données, les mises à jour et les retours en arrière, l'IA n'a pas besoin de développer elle-même une interface de bureau ;

## Que pouvez-vous faire actuellement ?

Avant que le canal pour l'IA ne soit officiellement ouvert, les méthodes de création existantes restent utilisables :

1. Ouvrez le gestionnaire de mini-applications → `＋ 添加` → `新建小应用` pour ouvrir l’interface de création ;
2. Dans l’interface, choisissez « Emballer un site distant », « Emballer un site local » ou « Partir de zéro » ;
3. Modifiez les étiquettes dans les propriétés du gestionnaire (jusqu'à 16, chacune ne dépassant pas 12 caractères) ;
4. Les développeurs peuvent se référer à [Présentation des mini-applications](/fr/what-is-appchip), [Processus de développement](/fr/workflow) et [Référence JSAPI](/fr/jsapi).

## Critères d'acceptation (planifiés)

Lorsque la Phase 1.5 sera terminée, au moins 2 scénarios seront testés avec des documents publics en lecture seule et une CLI pour Agent réel, et rempliront les exigences suivantes :

- Du langage naturel à la création, vérification, empaquetage, installation et démarrage, aucune modification manuelle de JSON n'est nécessaire sur toute la chaîne ;
- En cas d'échec, le système peut réparer automatiquement en fonction des erreurs de `--json` et réessayer ;
- Au moins une chaîne de test sera réussie sur les trois plateformes Windows / Linux / macOS ;
- Page d'accueil : basculez le bloc AI de « en développement » vers l'entrée officielle.

Liens associés : [Sélection et comparaison](/fr/compare) · [Publication et mise à jour](/fr/appchip-update)

