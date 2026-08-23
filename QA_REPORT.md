# QA report — V1

Date : 23 août 2026

## Contrôles passés
- Syntaxe `js/config.js` : OK avec `node --check`.
- Syntaxe `js/main.js` : OK avec `node --check`.
- Parsing HTML : OK.
- Références locales CSS/JS/images/pages légales : aucune référence manquante.
- CTA centralisé via `FNAC_TICKET_URL` : OK.
- URL Fnac vérifiée le 23/08/2026 pour Moïse Mbiye — Accor Arena — 21/11/2026 20:00.
- Persistance UTM en session : implémentée pour `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`.
- Compte à rebours + état post-événement : implémenté.
- Événements `dataLayer` demandés : implémentés, y compris les quartiles vidéo dès qu'un lecteur `officialVideo` est présent.
- `TICKET_CLICK` : implémenté comme clic sortant uniquement, jamais comme vente confirmée.
- Consentement avant activation des scripts analytics/marketing : implémenté.
- Responsive CSS mobile-first + breakpoints desktop : implémenté.
- `vercel.json` : JSON valide et prêt pour déploiement statique.
- Serveur statique local : `/` et `/legal/privacy.html` répondent en HTTP 200.
- Fichiers essentiels présents : index, CSS, JS, légal, robots, sitemap, README et config Vercel.

## Limite du runtime de test navigateur
Le Chromium headless installé est soumis à une politique d'administration qui bloque la navigation vers `localhost` / `127.0.0.1` (`ERR_BLOCKED_BY_ADMINISTRATOR`). Les tests visuels automatisés 390×844 et 1440×1000 n'ont donc pas pu être exécutés dans ce runtime.

Cette limitation ne vient pas du projet : le même serveur local répond correctement via HTTP/cURL.

## À valider sur appareils réels avant campagne
- Safari iPhone 360–430 px.
- Chrome Android 360–430 px.
- Chrome et Safari desktop.
- GTM Preview / Tag Assistant après ajout des IDs.
- Meta Pixel Helper, Microsoft UET Tag Helper et Taboola après consentement.
- Lecture et quartiles de la vidéo après remplacement du placeholder.
