---
layout: doc
title: "Questions fréquentes"
description: "Questions fréquentes sur le produit ayiyoyoyo : différences avec Pake, support système, tags, emplacement des données, canal IA ainsi que dépannage technique."
---

# Questions fréquentes {#faq}

## Produit

### ayiyoyoyo et Pake / Nativefier, quelle est la différence ?

Pake et Nativefier servent principalement à compiler des pages web en environnement de bureau ; en plus d'envelopper des pages web, ayiyoyoyo permet également aux petites applications de lire et d'écrire des fichiers locaux, de se connecter à SQLite, et de gérer les installations, mises à jour et rollbacks du système. Pour un environnement web minimal, Pake / PakePlus sont plus adaptés ; pour des capacités locales et une gestion à long terme, optez pour ayiyoyoyo. Une comparaison complète est disponible dans [choix et comparaison](/fr/compare).

### Faut-il savoir écrire du code ?

Pas nécessairement. DevKit peut créer une mini-application depuis un URL, et le gestionnaire peut installer, mettre à jour, modifier les propriétés ; pour utiliser des capacités avancées telles que des fichiers locaux ou une base de données, ou permettre à l’IA de rédiger du code, il faudra écrire un code supplémentaire.

### Est-ce gratuit ?

La base et le gestionnaire d’ayiyoyoyo utilisent le protocole MIT, la plateforme est gratuite et open source. Il n’y a pas de frais par création, ni de quota Pro, ni de barrière payante ; le dépôt accueille des issues, des retours et des sponsors.

### Quels systèmes sont pris en charge ?

Actuellement, Windows 10/11 x64, macOS Intel (testé avec 12.7), Linux x86_64 (testé avec deepin 23) sont pris en charge. ARM64 n’est pas encore officiellement supporté ; les installateurs pour Windows, macOS `.app`/DMG et la signature de code feront partie des versions futures.

### Où sont stockés les données des mini-applications ?

Elles sont stockées dans `appdata/data/<appchip-id>/` dans le répertoire d’ayiyoyoyo ; le cache du navigateur et l’état de connexion se trouvent dans `appdata/wvdata/<appchip-id>/`. Les données restent intactes après fermeture puis redémarrage ; les données sont conservées lors de l’upgrade d’une mini-application ; pour une migration ou un backup, il suffit de copier tout le répertoire principal.

### Comment utiliser les tags ?

- Les mini-applications peuvent écrire `tags` dans `appchip.json` (tableau de chaînes, jusqu’à 8 éléments, chacun ne dépassant pas 12 caractères) ;
- On peut aussi modifier les tags via le menu contextuel du gestionnaire → « Attributs », et après sauvegarde, ils seront réinscrits dans `appchip.json` de cette mini-application ;
- Les barres de catégories filtrent par « Tous / Fixe / Chaque tag » et affichent le nombre, la recherche fonctionne au sein de la catégorie actuelle ;
- Mini-application intégrée n'a pas de fichier liste indépendant ; les étiquettes ne peuvent pas être modifiées ;
- Lors de l'upgrade de la mini-application, c'est le `appchip.json` du nouveau paquet qui s'applique ; si vous souhaitez conserver les étiquettes initiales à long terme, inscrivez-le dans le `appchip.json` du code source de la mini-application.

### Quand pourra-t-on utiliser l'IA création ?

Il est en développement Phase 1.5 ; il est prévu de proposer une ligne de commande, des modèles, des Agent Skill et un MCP ; une fois terminé, la page d'accueil passera de « en développement » à l'entrée officielle avec une démonstration réelle. Pour plus de détails, voir [Canal IA création](/fr/ai-create).

## Développement et dépannage

### localStorage IndexedDB Cookie

ayiyoyoyo utilise par défaut un port aléatoire lors du lancement du serveur local ; le noyau navigateur (comme WebView2 ou WebKit) considère cela comme une source entièrement nouvelle (Origin).

En raison des politiques de sécurité du navigateur, localStorage, IndexedDB et Cookie sont isolés sur la base de « protocole + domaine + port », ce qui fait que les données persistantes locales deviennent invalides à chaque redémarrage.

Comment résoudre le problème :

- Spécifier le port via le champ `port` dans `appchip.json` ;
- Abandonner l'utilisation de localStorage, IndexedDB et Cookie ;
- Utiliser la solution de stockage de données intégrée d'ayiyoyoyo (`__A.storage`, `__A.fs`, `__A.sqlite3`, etc.).

### Vue

Vue Router propose principalement trois modes de routage : Hash, HTML5 / History et Memory / Abstract. Veuillez noter que dans le champ `url` de `appchip.json`, entrez la valeur correcte, par exemple `"/"`.

### Position, taille et titre de la fenêtre : les informations écrites ne sont pas appliquées.

Il est très probable que le **préfixe du nom de champ soit incorrect**. Le socle ne reconnaît que les nouveaux noms de champ commençant par `win_` / `wv_` ; le préfixe `main_win_*` des versions anciennes **a été ignoré**, et les clés inconnues dans `appchip.json` ne provoquent pas d'erreur, elles s'exécutent simplement en silence avec les valeurs par défaut.

Symptôme typique : dans la liste, il est indiqué `"main_win_width": 1024`, mais la fenêtre réelle affiche 800×600.

Veuillez modifier la table de champs de [Introduction à la mini-application - appchip.json](/fr/what-is-appchip#appchip-json) pour corriger cela.

### Ouverture du site distant est très lente, on a toujours un écran blanc.

Le socle intègre déjà une page d'attente et une protection contre les temps d'attente dans le mode distant (erreurs de résolution de domaine, temps d'attente de connexion donnent la raison et un bouton « Réessayer »), sans rester bloqué indéfiniment. Si la lenteur persiste, c'est un problème de vitesse de réponse du site lui-même.

Détails concernant le champ `win_url_timeout` se trouvent dans [Mode d'exécution - Mode serveur distant](/fr/run-modes#remote-mode).

### `__A` dans la page est undefined.

`__A` (`window.ayiyoyoyo.api`) est injecté uniquement après que le chargement de la page soit terminé. Les deux cas peuvent se chevaucher :

- Le script s'exécute avant l'injection — en écoutant les événements `ayiyoyoyoReady` ou en faisant une requête périodique sur `window.__A` ;
- La page se trouve dans un **framework sous-jacent** (par exemple `iframe srcdoc`) — `__A` n'est injecté que dans le framework principal, et il n'y en a donc naturellement pas dans le framework sous-jacent.

```javascript
// 稳妥的等待方式：事件 + 轮询兜底
function whenReady(fn) {
  if (window.__A) return fn();
  window.addEventListener('ayiyoyoyoReady', fn, { once: true });
  const t = setInterval(() => {
    if (window.__A) { clearInterval(t); fn(); }
  }, 100);
}
```

### Le numéro de version de la mini-application doit-il être aligné avec celui du socle ?

**Non, cela n'est pas nécessaire, les deux sont complètement indépendants.** `version` dans `appchip.json` est la version propre de la mini-application, elle peut être définie librement (par exemple `1.0.0`) ; la version du socle (comme `26.12.27`) n'a aucun rapport avec celle-ci. Dans le « gestionnaire de mini-applications » intégré, c'est la version du socle qui s'affiche, pas celle de la mini-application.

### Pourquoi il n'y a pas « Mettre à jour tout » ?

Version actuelle a supprimé le bouton de mise à jour en masse pour éviter de bloquer l’interface pendant une longue période lors d’une connexion Internet lente ; veuillez, dans le gestionnaire, cliquer droit sur une mini-application individuelle → « Vérifier les mises à jour » pour mettre à jour une par une. Une échec de mise à jour n’affectera pas les autres mini-applications.

