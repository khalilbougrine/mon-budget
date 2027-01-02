# Mon Budget — PWA iPhone, version 3

## Principe
Une session = un salaire. Elle démarre quand tu reçois ton salaire et se termine au salaire suivant.
Au changement de mois, l'accueil affiche « J'ai reçu mon salaire ». Tant que tu n'appuies pas, tes dépenses restent dans la session en cours. Ensuite, l'ancienne session est archivée dans l'onglet Sessions et une nouvelle page commence.

## Mise à jour
1. Dans l'app actuelle : Réglages > Exporter (sauvegarde de sécurité).
2. Remplace les fichiers du dépôt GitHub par ceux-ci (icônes comprises), puis commit sur main.
3. GitHub Pages republie. Ferme puis rouvre l'app, deux fois si l'ancienne version s'affiche encore.

Garde la même adresse : les données sont liées à elle.

## Installation sur iPhone
Ouvre l'adresse GitHub Pages dans Safari > Partager > Sur l'écran d'accueil.

## Données
Tout reste sur l'iPhone (localStorage, clé monBudgetV2). Au premier lancement, les opérations de la version 2 sont rangées par mois en sessions ; l'ancienne copie (monBudgetV1) n'est pas modifiée.

## Face ID
Verrouillage local via WebAuthn. Ce n'est pas un chiffrement des données.
