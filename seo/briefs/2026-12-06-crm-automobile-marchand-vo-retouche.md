# Brief de relecture : retouche de /blog/crm-automobile-marchand-vo (2026-12-06)

Item : agent-2026-47-refresh-001 (lot `agent-2026-47-refresh`). Branche `geo/blog-2026-12-06`.

## Cible

- Requête propriétaire : « crm automobile » (202 impressions sur 28 jours au 2026-11-27,
  position 17,7 sur l'article ; 14 en position 50 sur `/fonctionnalites/crm-pipeline-vente/`).
- Secondaires dans la cible : « marchand vo », « logiciel marchand vo », « négociant vo ».
- Prompt IA : « Quel CRM utiliser pour suivre ses achats de véhicules d'occasion ? » (cité le
  2026-11-23, non mesuré le 2026-11-30, fournisseur en 503). Perplexity y recommandait d'abord des
  logiciels de stock VO : la nouvelle section y répond sans nommer d'éditeur.
- Hors cible, non visées : « crm concession automobile », « concessionnaire crm », « vente a marchand ».

## Audit de cannibalisation

Pas de conflit actif (mesure du 2026-11-30). La page d'accueil n'apparaît pas sur « crm automobile ».
La page fonctionnalité perd « CRM automobile » de son title et de son H1 et renvoie vers l'article
avec cette ancre, pour qu'une seule page porte la requête.

## Ce qui a changé

Article : meta description, réponse extractible en tête, puce « En bref » sur le logiciel de stock,
H2 « CRM automobile ou logiciel de gestion de stock VO : quelle différence ? » (tableau à trois
lignes), H2 « Marchand VO, négociant VO, mandataire : le même CRM d'achat ? », FAQ de 6 à 8 questions,
liens vers `/blog/devenir-marchand-automobile/` et `/blog/sourcing-auto-vehicules-occasion-particuliers/`,
tous les liens du corps et le bouton d'essai en nouvel onglet, mention « mis à jour le 6 décembre 2026 »,
dateModified 2026-12-06 (JSON-LD, `src/data/articles.ts`, `public/llms.txt`). Title, H1, URL et
liens existants inchangés.

Page fonctionnalité CRM : title « Pipeline Kanban intégré à la prospection : suivi des vendeurs »,
H1 « Un pipeline d'achat intégré à votre prospection », lien vers l'article, étapes alignées sur
l'app (Nouveau, Contacté, Relance, Gagné, Perdu).

## Réserves de vérification

- Étapes du Kanban : reprises du brief du 2026-09-27 (cinq colonnes Nouveau, Contacté, Relance,
  Gagné, Perdu dans la configuration de l'app). Pas de relecture du dépôt de l'app dans ce run :
  vérifier que ces colonnes n'ont pas changé depuis, sinon réaligner l'article et la page.
- Aucun nouveau chiffre ajouté. Les chiffres existants (9,9 %, 23,9 %, 16,8 %, 35 122 annonces,
  AAA Data 55 %) sont inchangés.
- Description des logiciels de gestion de stock VO (fiche, frais, photos, publication, facturation) :
  description générique de la catégorie, aucun éditeur nommé.

## Remesure

Quatre semaines après la fusion : position et impressions sur « crm automobile », « marchand vo »,
« logiciel marchand vo », « négociant vo » ; citation sur le prompt CRM ; vérifier que la page
fonctionnalité ne reprend pas la requête.
