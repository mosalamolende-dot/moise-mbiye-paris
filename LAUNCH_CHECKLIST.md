# Checklist avant lancement public

## Contenu officiel
- [ ] Remplacer `assets/images/hero-placeholder.svg` par la photo/affiche officielle optimisée AVIF/WebP.
- [ ] Remplacer `assets/images/artist-placeholder.svg` par un portrait officiel.
- [ ] Remplacer `assets/images/og-placeholder.svg` par une image Open Graph 1200×630.
- [ ] Ajouter la vidéo officielle et conserver `id="officialVideo"` si une balise `<video>` native est utilisée afin d'activer le tracking des quartiles.
- [ ] Remplacer les blocs de preuve sociale uniquement par des éléments vérifiés/officiels.

## Billetterie
- [x] `FNAC_TICKET_URL` centralisé dans `js/config.js`.
- [x] URL Fnac vérifiée pour Moïse Mbiye — Accor Arena — 21/11/2026 20:00.
- [ ] Revalider l'URL Fnac juste avant le lancement de campagne.

## Tracking
- [ ] Renseigner `GTM_ID` si GTM est utilisé.
- [ ] Renseigner `GA4_ID` seulement si GA4 est chargé directement sans GTM.
- [ ] Renseigner `META_PIXEL_ID` si Meta est utilisé.
- [ ] Renseigner `MICROSOFT_UET_ID` si Microsoft Ads est utilisé.
- [ ] Renseigner `TABOOLA_PIXEL_ID` si Taboola est utilisé.
- [ ] Tester les événements dans GTM Preview / Tag Assistant.
- [ ] Vérifier que `TICKET_CLICK` reste interprété comme clic sortant et non vente.
- [ ] Tester la persistance des UTM.

## Domaine et SEO
- [ ] Remplacer `CANONICAL_URL` dans `js/config.js`.
- [ ] Remplacer `https://example.com/` dans `index.html`, `robots.txt` et `sitemap.xml`.
- [ ] Vérifier l'aperçu Open Graph après mise en ligne.

## Juridique
- [ ] Compléter l'identité de l'éditeur dans `legal/privacy.html`.
- [ ] Faire valider la politique de confidentialité et le mécanisme de consentement pour les pays ciblés.

## QA appareils
- [ ] Safari sur iPhone 360–430 px.
- [ ] Chrome sur Android 360–430 px.
- [ ] Chrome desktop.
- [ ] Safari desktop.
- [ ] Tester tous les CTA vers Fnac.
- [ ] Tester le compte à rebours.
- [ ] Tester la vidéo officielle et ses quartiles.
- [ ] Vérifier la console sans erreur.
