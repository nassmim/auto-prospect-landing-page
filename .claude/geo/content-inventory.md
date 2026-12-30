# Inventaire de contenu : Auto-Prospect

> Mis à jour par chaque skill de production à la fin de son travail, et par `internal-linking`.
> C'est la carte que `geo` lit pour décider quoi produire ensuite.

## Pages existantes

| URL | Famille | Cluster / hub | Langue | Publié le | Mis à jour le | Liens entrants | Liens sortants | Fact-check |
|---|---|---|---|---|---|---|---|---|
| `/` | produit (home) | — | fr | 2025-05 | 2026-09 | navbar, footer | fonctionnalités, solutions, tarifs | validé (copy du site) |
| `/tarifs` | produit | — | fr | 2025 | 2026-09 | navbar, footer, CTA | app | validé |
| `/fonctionnalites/recherche-annonces-automatisee` | produit (hub) | prospection / sourcing | fr | 2026 | 2026-09 | footer, home | tarifs | validé |
| `/fonctionnalites/contact-multicanal` | produit (hub) | contact automatique vendeurs | fr | 2026-09 | 2026-09 | footer | tarifs | validé |
| ~~`/fonctionnalites/contact-vocal-automatique`~~ (supprimée le 2026-12-22, redirigée vers `/fonctionnalites/contact-multicanal`) | produit | contact automatique vendeurs | fr | 2026 | 2026-10-12 (section et FAQ « quand le vendeur rappelle ») | footer | tarifs, appels-entrants | validé |
| `/fonctionnalites/appels-entrants-identifies` | produit (hub) | rappel des vendeurs : appels entrants identifiés | fr | 2026-10-12 (branche feat/incoming-calls) | 2026-10-12 | home (section, carte, FAQ), footer, contact-vocal, contact-multicanal, crm, comparatif, solutions/pige, article rappel | contact-vocal, crm, comparatif | brief `seo/briefs/2026-10-12-appels-entrants-identifies.md` (branche app non fusionnée, prix du numéro à trancher) |
| `/fonctionnalites/crm-pipeline-vente` | produit (hub) | CRM automobile | fr | 2026 | 2026-09 | footer | tarifs | validé |
| `/fonctionnalites/analyse-prix-marche` | produit | analyse prix (lien vers AlertDeals possible) | fr | 2026 | 2026-09 | footer | tarifs | validé |
| `/solutions/pige-automobile` | BOFU (hub) | logiciel de pige automobile | fr | 2026 | 2026-12-20 (retouche agent-2026-50-refresh-001, branche `geo/blog-2026-12-20` : title « Pige auto : annonces détectées, vendeurs contactés », meta réécrite avec prix et essai, réponse extractible sous le H1, lien en texte vers l'article pige manuelle ou automatisée, WebPage avec dateModified ; URL, H1 et corps inchangés) | footer | comparatif, tarifs, articles du blog | validé |
| `/solutions/mandataire-auto` | BOFU (hub) | mandataire auto | fr | 2026 | 2026-09 | footer | tarifs | validé |
| `/solutions/marchand-vehicules-occasion` | BOFU (hub) | sourcing VO | fr | 2026 | 2026-09 | footer | tarifs | validé |
| ~~`/comparatif-outils-pige-automobile`~~ **supprimée le 2026-11-05, redirigée en 301 vers `/solutions/pige-automobile`** | BOFU (listicle nommé « meilleurs logiciels de pige 2026 ») | logiciel de pige automobile → hub `/solutions/pige-automobile` | fr | 2026-09-01 | 2026-11-02 (refonte en listicle : Prospelia, AlertDeals, Pistoneo, Inspectoo) | footer, solutions/pige | tarifs, contact-multicanal, appels-entrants, crm, analyse-prix, article méthode | brief `seo/briefs/2026-11-02-meilleurs-logiciels-pige-automobile.md` (prix concurrents datés, Inspectoo non revérifiable le jour J) |
| `/blog` | index blog | — | fr | 2026-09-26 (PR) | 2026-09-26 | footer | articles | validé |
| `/blog/prospection-automobile-methode` | fond (MOFU) | prospection automobile (méthode) → hub `/fonctionnalites/recherche-annonces-automatisee` | fr | 2026-09-26 (PR, non fusionnée) | 2026-09-26 | `/blog`, footer | hub, analyse-prix, contact-multicanal, crm, solutions/pige | brief `seo/briefs/2026-09-26-prospection-automobile-methode.md` |
| `/blog/statistiques-annonces-voitures-occasion-particuliers-2026` | stats (link magnet, data first-party) | statistiques marché VO particuliers → hub `/fonctionnalites/analyse-prix-marche` | fr | 2026-09-26 (PR #24) | 2026-09-26 | `/blog`, article méthode | analyse-prix, article méthode | brief `seo/briefs/2026-09-26-statistiques-annonces-particuliers.md` |
| `/blog/crm-automobile-marchand-vo` | fond (MOFU) | CRM automobile (pipeline d'achat) → hub `/fonctionnalites/crm-pipeline-vente` | fr | 2026-09-27 (PR #25) | 2026-12-06 (retouche agent-2026-47-refresh-001, branche `geo/blog-2026-12-06` : réponse en tête, H2 CRM ou logiciel de stock VO, H2 marchand VO, négociant VO, mandataire, FAQ à 8 questions, liens en nouvel onglet) | `/blog`, article méthode | hub CRM, article méthode, article stats | brief `seo/briefs/2026-09-27-crm-automobile-marchand-vo.md` |
| `/blog/rappel-vendeur-particulier-identifier-annonce` | fond (MOFU) | rappel des vendeurs : appels entrants identifiés → hub `/fonctionnalites/appels-entrants-identifies` | fr | 2026-10-12 (branche feat/incoming-calls) | 2026-10-12 | `/blog`, article méthode (étape 4), `llms.txt` | hub appels-entrants, contact-vocal, crm, article méthode, article stats, article loi, article CRM | brief `seo/briefs/2026-10-12-appels-entrants-identifies.md` |
| `/blog/loi-11-aout-2026-demarchage-prospection-vendeurs-particuliers` | fond (MOFU) | conformité prospection (loi du 11 août 2026) → hub `/solutions/pige-automobile` | fr | 2026-10-04 (PR #30, non fusionnée) | 2026-10-04 | `/blog`, article méthode | hub pige, mandataire-auto, article méthode, article stats, article CRM | brief `seo/briefs/2026-10-04-loi-11-aout-2026-demarchage.md` (relecture juridique recommandée) |
| `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture` | fond (MOFU) | contact automatique vendeurs (canaux de premier contact) → hub `/fonctionnalites/contact-vocal-automatique` | fr | 2026-10-11 (PR, non fusionnée) | 2026-10-11 | `/blog` | contact-multicanal, contact-vocal-automatique, article loi 11 août, article méthode, article CRM, hub pige, tarifs | brief `seo/briefs/2026-10-11-whatsapp-message-vocal-vendeurs-particuliers-voiture.md` |
| `/blog/depot-vente-automobile-achat-revente-loi-2026` | fond (MOFU) | conformité prospection (dépôt-vente vs achat-revente) → hub `/solutions/mandataire-auto` | fr | 2026-11-10 (PR, non fusionnée) | 2026-11-10 | `/blog`, article loi 11 août (section dépôt-vente), `llms.txt` | article loi, article WhatsApp, analyse-prix, article stats, crm-pipeline-vente, article CRM, article méthode, solutions/mandataire-auto | brief `seo/briefs/2026-11-10-depot-vente-automobile-achat-revente-loi-2026.md` (lecture juridique prudente, relecture recommandée) |
| `/blog/contacter-vendeurs-leboncoin-automatiquement` | fond (MOFU) | contact automatique vendeurs Leboncoin (+ La Centrale, AutoScout24) → hub `/fonctionnalites/contact-multicanal` | fr | 2026-11-08 | 2026-12-27 (retouche agent-2026-51-refresh-001, branche `geo/blog-2026-12-27` : title « Message automatique Leboncoin pour marchands VO », meta, H2 « Message automatique Leboncoin », FAQ à 7 questions, liens en nouvel onglet ; H1 et réponse courte inchangés) | `/blog`, `llms.txt` | contact-multicanal, article WhatsApp, appels-entrants, crm (hub et article), article loi, article méthode, article stats, solutions/pige | brief `seo/briefs/2026-11-08-contacter-vendeurs-leboncoin-automatiquement.md` (canaux par marketplace à confirmer côté produit) |
| `/blog/pige-manuelle-ou-automatisee` | fond (MOFU) | logiciel de pige automobile (méthode : pige manuelle vs automatisée, outil de pige vs gestion de stock) → hub `/solutions/pige-automobile` | fr | 2026-11-15 (PR, non fusionnée) | 2026-11-15 | `/blog`, hub `/solutions/pige-automobile` (carte « Pour aller plus loin »), `llms.txt` | article stats, article méthode, article WhatsApp, article Leboncoin, article rappel, article CRM, article loi, contact-multicanal, analyse-prix, appels-entrants, crm-pipeline-vente, tarifs, solutions/pige | brief `seo/briefs/2026-11-15-pige-manuelle-ou-automatisee.md` |
| `/blog/devenir-marchand-automobile` | fond (MOFU) | sourcing VO (devenir marchand, démarches et outils d'achat) → hub `/solutions/marchand-vehicules-occasion` | fr | 2026-11-22 (PR, non fusionnée) | 2026-11-22 | `/blog`, `llms.txt` | mandataire-auto, article dépôt-vente, alertdeals.fr, article stats, article méthode, solutions/pige, article CRM, article WhatsApp, article loi | brief `seo/briefs/2026-11-22-devenir-marchand-automobile.md` (délai de déclaration d'achat et garantie à relire sur Légifrance) |
| `/blog/sourcing-auto-vehicules-occasion-particuliers` | fond (MOFU) | sourcing VO (cinq sources comparées, calcul du flux d'achats auprès des particuliers) → hub `/solutions/marchand-vehicules-occasion` | fr | 2026-11-29 (PR, non fusionnée) | 2026-11-29 | `/blog`, hub `/solutions/marchand-vehicules-occasion` (carte « Pour aller plus loin »), article devenir marchand, `llms.txt` | hub marchand VO, article devenir marchand, article CRM, article méthode, article WhatsApp, article pige, article dépôt-vente, article loi, article stats | brief `seo/briefs/2026-11-29-sourcing-auto-vehicules-occasion-particuliers.md` |
| `/blog/alertdeals-auto-prospect-outils-complementaires` | fond (MOFU, item-010) | sourcing VO (complémentarité AlertDeals / Auto-Prospect : repérer et évaluer, puis contacter et suivre) → hub `/solutions/marchand-vehicules-occasion` | fr | 2026-12-13 (PR, non fusionnée) | 2026-12-13 | `/blog`, `llms.txt`, hub marchand VO (carte « Pour aller plus loin ») | alertdeals.fr, contact-multicanal, analyse-prix, article CRM, article rappel, article sourcing auto, article méthode, article loi, hub marchand VO | brief `seo/briefs/2026-12-13-alertdeals-auto-prospect-outils-complementaires.md` (fonctionnalités AlertDeals relevées sur alertdeals.fr le 2026-12-13, lien entre les deux produits non qualifié dans l'article) |
| `/conditions-utilisation`, `/confidentialite`, `/cookies` | légal | — | fr | 2025 | 2026-09 | footer | — | — |

## Hubs

| Hub | Cluster | Spokes rattachés | Spokes manquants |
|---|---|---|---|
| `/solutions/pige-automobile` | logiciel de pige automobile + conformité prospection | `/comparatif-outils-pige-automobile` (listicle nommé depuis le 2026-11-02), `/blog/loi-11-aout-2026-demarchage-prospection-vendeurs-particuliers` (PR, lien retour du hub à poser) | aucun (item-003 produit le 2026-11-15 : `/blog/pige-manuelle-ou-automatisee`, lien retour du hub posé) |
| `/fonctionnalites/contact-multicanal` | contact automatique vendeurs | `/fonctionnalites/contact-vocal-automatique`, `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture` (lien retour du hub à poser), `/blog/contacter-vendeurs-leboncoin-automatiquement` (PR du 2026-11-08, lien retour du hub à poser) | liens retour du hub vers les deux articles, scripts de messages |
| `/fonctionnalites/appels-entrants-identifies` | rappel des vendeurs : appels entrants identifiés | `/blog/rappel-vendeur-particulier-identifier-annonce` (branche feat/incoming-calls, lien retour du hub posé) | prompt IA dédié au suivi du lundi (ligne « numéro dédié inclus » posée sur `/tarifs` le 2026-10-12) |
| `/fonctionnalites/recherche-annonces-automatisee` | prospection / sourcing | `/blog/prospection-automobile-methode` (PR) | lien retour du hub vers l'article, guide sourcing VO particuliers |
| `/fonctionnalites/crm-pipeline-vente` | CRM automobile | `/blog/crm-automobile-marchand-vo` (lien retour du hub posé le 2026-12-06, ancre « CRM automobile » ; title et H1 sans « CRM automobile » ; étapes alignées sur l'app : Nouveau, Contacté, Relance, Gagné, Perdu) | aucun |
| `/solutions/mandataire-auto` | mandataire auto | — | guide outils mandataire |
| `/solutions/marchand-vehicules-occasion` | sourcing VO | `/blog/devenir-marchand-automobile`, `/blog/sourcing-auto-vehicules-occasion-particuliers` (PR du 2026-11-29, liens retour du hub posés vers les deux articles) | aucun (item-010 produit le 2026-12-13 : `/blog/alertdeals-auto-prospect-outils-complementaires`, carte posée sur le hub) |

## Pages orphelines (0 lien entrant)

- Aucune : toutes les pages sont liées depuis le footer.

## Ressources gated (lead magnets)

| Ressource | Persona | Placement (pages) | Outil emailing / tag | Inscrits |
|---|---|---|---|---|
| (aucune) | | | | |

## Outils gratuits

| Outil | URL | Job résolu | Usage (période) | Conversion | Décision (garder / promouvoir / laisser vivre) |
|---|---|---|---|---|---|
| (aucun) | | | | | |

## Prérequis infra

- Rendu serveur vérifié le : 2026-09-26 — Astro SSG, HTML complet servi en production (H1 présent dans le HTML brut de `/solutions/pige-automobile`)
- Sitemap vérifié le : 2026-09-26 — `https://auto-prospect.fr/sitemap-index.xml` → `sitemap-0.xml`, 14 URLs, lastmod par commit git, déclaré dans `robots.txt`
- Bots IA autorisés vérifié le : 2026-09-26 — GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-Web, anthropic-ai, PerplexityBot, Google-Extended explicitement autorisés
- Canonical, title, description uniques : oui sur toutes les pages (Layout.astro)
- JSON-LD : `Organization` partout, `SoftwareApplication`/`FAQPage`/`HowTo` sur la home ; aucun `Article`/`BlogPosting` (pas d'article encore)
- Blocages ouverts : aucun bloquant. Fait le 2026-09-26 (dans la PR du premier article) : `src/pages/blog/` + index, règle sitemap `/blog/`, `llms.txt` corrigé (0,19 € HT) avec section blog. Reste : page auteur + schema `author` Person (E-E-A-T), en attente du choix d'auteur par Nassim.
