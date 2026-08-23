# Déploiement Vercel — procédure exacte

## Méthode 1 — GitHub + Vercel
1. Décompresser le ZIP du projet.
2. Créer un nouveau dépôt GitHub.
3. Envoyer à la racine du dépôt tout le contenu du dossier `moise-mbiye-paris-v1`.
4. Ouvrir Vercel et choisir **Add New → Project**.
5. Importer le dépôt GitHub.
6. Dans **Framework Preset**, choisir **Other**.
7. Laisser **Build Command** vide.
8. Laisser **Output Directory** vide.
9. Cliquer **Deploy**.
10. À la fin, Vercel affiche l'URL de production sous la forme `https://nom-du-projet.vercel.app`.

## Méthode 2 — Vercel CLI
Dans un terminal :

```bash
npm install -g vercel
vercel login
cd moise-mbiye-paris-v1
vercel
vercel --prod
```

La dernière commande affiche l'URL publique de production.

## Connecter un domaine ensuite
Dans Vercel : **Project → Settings → Domains → Add Domain** puis saisir le domaine officiel. Vercel fournit les enregistrements DNS à ajouter chez le registrar.
