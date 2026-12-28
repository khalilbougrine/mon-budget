# Mon Budget — PWA iPhone, version 3

Fonctions : solde bancaire manuel distinct du solde calculé, revenus/dépenses, primes, historique, analyses, export/import et verrouillage biométrique WebAuthn.

## Déploiement de la mise à jour
Remplace les fichiers de ton dépôt GitHub par ceux de cette archive, puis commit/push sur main. GitHub Pages republiera automatiquement. Le Service Worker interroge le réseau d'abord et n'utilise le cache que hors ligne ou si le réseau tarde : une nouvelle version apparaît à l'ouverture suivante. Seul le passage depuis la version 2 peut demander de fermer puis rouvrir l'app plusieurs fois. Si tu ajoutes un fichier à l'app, ajoute-le à ASSETS dans sw.js et incrémente CACHE.

## Face ID / sécurité
L'authentification WebAuthn utilise l'authentificateur de plateforme d'iOS. Selon la configuration de l'iPhone, iOS peut demander Face ID ou le code de l'appareil en secours. Cette version réalise un verrouillage local côté client, sans serveur de vérification : ce n'est pas un chiffrement des données ni une protection contre une personne ayant accès aux outils développeur ou au stockage du navigateur. Les données restent locales ; exporte régulièrement une sauvegarde.

## Données
La mise à jour conserve les transactions déjà stockées dans monBudgetV1. Le solde bancaire réel est saisi manuellement dans Réglages et n'est pas automatiquement modifié par les transactions.

L'export JSON ne contient pas l'identifiant biométrique, propre à chaque appareil. Un import contenant une opération invalide est refusé en entier, sans toucher aux données existantes. Si des données illisibles sont détectées au démarrage, elles sont copiées dans monBudgetV1_recuperation et exportables depuis Réglages.
