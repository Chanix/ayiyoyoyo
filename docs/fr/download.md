---
layout: doc
title: "Télécharger ayiyoyoyo"
description: "Télécharger la dernière version d'ayiyoyoyo : paquet compressé vert sur Windows, macOS et Linux, avec vérification SHA256 et exigences système."
---

# Télécharger ayiyoyoyo {#download}

Toutes les versions d'ayiyoyoyo sont publiées sur GitHub Releases ; actuellement disponible en paquet compressé vert (à décompresser immédiatement).

**Téléchargement de la dernière version :** <https://github.com/Chanix/ayiyoyoyo-release/releases/latest>

## Choisir votre plateforme

| Plateforme | Fichier à télécharger | Exigences système | État |
|---|---|---|---|
| Windows 10/11 x64 | `ayiyoyoyo-<版本>-win-amd64.zip` | Windows 10 et versions ultérieures + WebView2 | Vérifié (Windows 11) |
| macOS 12+ Intel | `ayiyoyoyo-<版本>-macos-amd64.tar.gz` | macOS 12 et versions ultérieures Intel | Vérifié (macOS 12.7) |
| Linux x86_64 | `ayiyoyoyo-<版本>-linux-amd64.tar.gz` | WebKit2GTK 2.22+ | Vérifié (deepin 23) |
| Windows / Linux / macOS ARM64 | — | — | Pas encore officiellement supporté |

> Actuellement publié sous forme de bundle d'essai non signé, aucun installateur Windows, macOS `.app` / DMG ou Linux `.deb` n'est encore disponible ; ceux-ci seront ajoutés dans les versions ultérieures.

## Après téléchargement

1. Téléchargez le bundle pour la plateforme correspondante et le fichier `.sha256` du même nom ;
2. Vérification SHA256 (facultative mais recommandée) :
   - Windows : `certutil -hashfile <文件名> SHA256`
   - Linux : `sha256sum <文件名>`
   - macOS : `shasum -a 256 <文件名>`
3. Décompression dans n'importe quel répertoire, par exemple `C:\ayiyoyoyo` ou `/home/user/ayiyoyoyo` ;
4. Lancement :
   - Windows : double-cliquez sur `ayiyoyoyo.exe` en premier niveau
   - Linux : double-cliquez sur `ayiyoyoyo.desktop` ou exécutez `bin/ayiyoyoyo`
   - macOS : exécutez `bin/ayiyoyoyo`

Les étapes détaillées et les exigences système se trouvent dans [Quick Start](/fr/getting-started).

## Mise à jour et rollback

- **Mise à jour de la mini-application** : dans le gestionnaire, faites un clic droit sur la mini-application → « Vérifier les mises à jour », remplacez uniquement les fichiers du programme, conservez les données utilisateur.
- **Mise à jour de la base** : dans le gestionnaire, ouvrez Paramètres → À propos → Vérifier les mises à jour, puis cliquez sur « Mise à jour de la base » (vérification d’un payload unique, version précédente conservée, rollback possible). Pour un remplacement manuel, fermez ayiyoyoyo, sauvegardez `appdata/`, remplacez uniquement les fichiers/dossiers du programme et ne supprimez jamais `appdata/`.
- **Retour arrière de la base** : exécutez `ayiyoyoyo.exe --rollback` (lanceur racine Windows) ou `bin/ayiyoyoyo --rollback` (Linux/macOS) pour revenir à la version notée dans `last-good-version.txt` ou à la version précédente disponible (y compris l'ancien `bin/`).
- Les mises à jour groupées se font dans le gestionnaire, Paramètres → Mini-applications ; pour une seule mini-application : clic droit → Plus... → Vérifier les mises à jour.

## Version et vérification

- La page de sortie GitHub affiche le paquet complet, les charges de mise à jour, `sha256` et les notes de sortie pour chaque plateforme.
- Vérifiez que le contenu du fichier correspond au SHA-256 (hexadécimal minuscule 64 bits) du fichier correspondant.
- Si la téléchargement est interrompu ou la vérification ne correspond pas, rétéléchargez et ne continuez pas à décompresser et exécuter.

## Version ancienne

Vous pouvez trouver les versions historiques dans la liste des tags de GitHub Releases :

<https://github.com/Chanix/ayiyoyoyo-release/releases>

## Liens associés

- [Démarrage rapide](/fr/getting-started)
- [Choix et comparaison](/fr/compare)
- [Frequently asked questions](/fr/faq)
- [Code source du projet (documents et site web)](https://github.com/Chanix/ayiyoyoyo)

