# Moïse Mbiye — Accor Arena Paris 2026

Landing page statique mobile-first orientée conversion vers Fnac Spectacles.

## Lancer en local

```bash
python3 -m http.server 8080
```
Puis ouvrir `http://localhost:8080`.

## Configuration

Modifier **uniquement** `js/config.js` pour les paramètres centraux :

- `FNAC_TICKET_URL` : déjà renseignée avec la billetterie Fnac officielle trouvée le 23/08/2026.
- `GTM_ID`
- `GA4_ID`
- `META_PIXEL_ID`
- `MICROSOFT_UET_ID`
- `TABOOLA_PIXEL_ID`
- `CANONICAL_URL` : remplacer `https://example.com/` par le domaine final.

Les identifiants vides ne chargent aucun script tiers.

## Médias à remplacer

1. `assets/images/hero-placeholder.svg` → photo/affiche officielle hero (idéalement AVIF/WebP).
2. `assets/images/artist-placeholder.svg` → portrait officiel.
3. `assets/images/og-placeholder.svg` → image Open Graph 1200×630.
4. Bloc vidéo dans `index.html` → remplacer par une vraie balise `<video>` optimisée ou un embed officiel léger.
5. Section preuve sociale → insérer uniquement des preuves/chiffres validés.

## Tracking

Événements poussés dans `dataLayer` :

- `page_view`
- `hero_ticket_click`
- `sticky_ticket_click`
- `event_ticket_click`
- `final_ticket_click`
- `outbound_fnac_click`
- `TICKET_CLICK`
- `video_play`
- `scroll_25`, `scroll_50`, `scroll_75`, `scroll_90`

Les événements `video_25`, `video_50`, `video_75`, `video_complete` sont à connecter au vrai lecteur vidéo lors du remplacement du placeholder.

UTM persistés en `sessionStorage`: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`.

### Consentement
Le site n'active pas les tags analytics/marketing avant le choix utilisateur. La bannière distingue audience et marketing. Cette V1 est une base technique et doit être validée juridiquement avant lancement.

## Déploiement Vercel

### Option A — interface web (la plus simple)
1. Créer un compte sur Vercel.
2. Créer un dépôt GitHub et y envoyer tous les fichiers de ce dossier.
3. Dans Vercel : **Add New → Project → Import Git Repository**.
4. Framework preset : **Other**.
5. Build Command : laisser vide.
6. Output Directory : laisser vide.
7. Cliquer **Deploy**.
8. Vercel fournit immédiatement une URL publique du type `https://nom-du-projet.vercel.app`.

### Option B — CLI
```bash
npm i -g vercel
vercel login
cd moise-mbiye-paris-v1
vercel
vercel --prod
```
La dernière commande retourne l’URL publique de production.

## Avant lancement

- Remplacer les médias placeholders.
- Renseigner le domaine final dans `CANONICAL_URL`, `robots.txt`, `sitemap.xml` et les URLs Open Graph.
- Renseigner uniquement les IDs de tracking réellement utilisés.
- Tester les tags en mode preview GTM / outils des plateformes.
- Compléter la page légale avec l’identité de l’éditeur.
- Faire valider le consentement/cookies selon les pays ciblés.
- Tester sur iPhone Safari et Android Chrome réels.
