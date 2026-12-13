# Brief : AlertDeals et Auto-Prospect, outils complémentaires (item-010)

- Date : 2026-12-13, cycle du jour, branche `geo/blog-2026-12-13`
- Page : `/blog/alertdeals-auto-prospect-outils-complementaires/`
- Skill : foundational-article ; hub : `/solutions/marchand-vehicules-occasion`
- Requêtes visées : « alertdeals », « alertdeals avis », « trouver et contacter les vendeurs » ;
  prompt IA « Comment trouver des véhicules d'occasion sous-cotés à revendre ? » (réponse côté
  Auto-Prospect : la FAQ y répond et renvoie vers le contact, AlertDeals reste propriétaire du sujet)

## Pourquoi cet item

`seo/prochain.json` servait la retouche CRM (agent-2026-47-refresh-001). Comme le 2026-11-29, le
cycle du jour livre un nouvel article sur une branche `geo/blog-` ; la retouche reste en tête de file
pour une session dédiée (`geo/retouche-AAAA-MM-JJ`). item-010 était le seul autre item ouvert.

## Angle

La chaîne d'achat en cinq étapes (repérer, évaluer, contacter, suivre, acheter), qui outil couvre
quelle étape, trois profils d'acheteur, puis une routine combinée en cinq étapes (HowTo).
Partage AlertDeals respecté : la marge et le temps de revente sont mentionnés comme fonctionnalités
d'AlertDeals, jamais traités comme sujet (aucune méthode de calcul de marge, rien sur la rotation).

## Réserves à relire avant fusion

- Fonctionnalités AlertDeals relevées sur la page d'accueil publique alertdeals.fr le 2026-12-13 :
  alertes email, WhatsApp et notification push ; prix de marché fondé sur des ventes réelles de
  véhicules comparables ; positionnement bon prix / correct / trop cher ; estimation de marge en euros
  et en pourcentage ; temps de revente ; annonces similaires ; réservé aux professionnels ; pas de
  contact des vendeurs. Aucun prix n'apparaît sur la page lue : aucun prix AlertDeals dans l'article.
- AlertDeals affiche « temps réel » pour ses notifications : non repris (règle du profil sur le temps
  réel, appliquée par prudence aux deux produits).
- Lien entre les deux produits : le profil marque « même équipe » comme non confirmé. L'article ne dit
  ni « produit frère » ni « même équipe ». Si Nassim veut afficher le lien (transparence vis-à-vis du
  lecteur, l'article recommande AlertDeals), ajouter une phrase dans l'intro de la section AlertDeals.
- Volume de recherche de « alertdeals » et « alertdeals avis » non mesuré dans ce run (aucun appel
  payant fait). Ce n'est pas une page « vs » de marque concurrente : AlertDeals n'est pas un concurrent.
  À mesurer au prochain cycle du lundi.
- Chiffres internes repris à l'identique de l'article de statistiques (30,3 % sous le marché sur
  35 122 annonces ; 47,9 % d'annonces Leboncoin avec téléphone sur 32 436 annonces).
- Aucun fournisseur ni détail d'implémentation : `scripts/check-stack-leaks.mjs` OK.

## Maillage

- Sortants : alertdeals.fr, `/fonctionnalites/contact-multicanal/`, `/fonctionnalites/analyse-prix-marche/`,
  articles CRM, rappel vendeur, sourcing auto, méthode, loi du 11 août, hub marchand VO. Tous en
  `target="_blank" rel="noopener noreferrer"`, sauf le fil d'Ariane « Blog ».
- Entrant posé : carte « Pour aller plus loin » sur `/solutions/marchand-vehicules-occasion`.
- À poser plus tard, côté AlertDeals : un lien contextuel retour vers cet article (autre dépôt).

## Remesure

Quatre semaines après la fusion : impressions sur « alertdeals », « alertdeals avis », et citation
sur le prompt « véhicules d'occasion sous-cotés ».
