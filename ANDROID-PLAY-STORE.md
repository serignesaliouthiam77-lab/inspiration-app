# INSPIRATION — préparation Android

Cette configuration prépare une enveloppe Android Capacitor qui ouvre la version web publiée de INSPIRATION.

## Construire une première version de test

1. Ouvrir le dépôt GitHub.
2. Aller dans **Actions**.
3. Choisir **Build INSPIRATION for Android**.
4. Appuyer sur **Run workflow**.
5. Attendre la fin du workflow.
6. Télécharger l'artefact **inspiration-android-build**.

Le fichier APK debug sert aux essais sur téléphone. Le fichier AAB release produit par ce premier workflow n'est pas encore signé pour une publication publique sur Google Play.

## Avant la publication

- Générer et conserver une clé de signature privée en lieu sûr.
- Ajouter la signature de production au workflow via les secrets GitHub; ne jamais publier la clé ni son mot de passe dans le dépôt.
- Vérifier les règles Google Play, la fiche de confidentialité, les déclarations de données et les tests requis pour le compte développeur.
- Tester l'application sur plusieurs téléphones.
- Ajouter des fonctionnalités Android natives utiles. Le widget d'écran d'accueil et les notifications quotidiennes programmées ne sont pas inclus dans cette première enveloppe.

## Identité

- Nom : INSPIRATION
- Identifiant Android : com.inspiration.motivation
- URL chargée : https://serignesaliouthiam77-lab.github.io/inspiration-app/
- Version initiale : 1.0.0
