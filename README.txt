# Mon Budget — PWA iPhone, version 2

Fonctions : solde bancaire manuel distinct du solde calculé, revenus/dépenses, primes, historique, analyses, export/import et verrouillage biométrique WebAuthn.

## Déploiement de la mise à jour
Remplace les fichiers de ton dépôt GitHub par ceux de cette archive, puis commit/push sur main. GitHub Pages republiera automatiquement. Si l'ancienne version reste en cache, ferme l'app et rouvre-la après quelques instants, ou recharge le site dans Safari.

## Face ID / sécurité
L'authentification WebAuthn utilise l'authentificateur de plateforme d'iOS. Selon la configuration de l'iPhone, iOS peut demander Face ID ou le code de l'appareil en secours. Cette version réalise un verrouillage local côté client, sans serveur de vérification : ce n'est pas un chiffrement des données ni une protection contre une personne ayant accès aux outils développeur ou au stockage du navigateur. Les données restent locales ; exporte régulièrement une sauvegarde.

## Données
La mise à jour conserve les transactions déjà stockées dans monBudgetV1. Le solde bancaire réel est saisi manuellement dans Réglages et n'est pas automatiquement modifié par les transactions.
