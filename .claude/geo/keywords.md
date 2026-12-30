# Univers de mots-clés : Auto-Prospect

> Produit par `keyword-pipeline`. Un cluster = un hub potentiel (voir `internal-linking`).
> Priorité : intention d'achat et citabilité avant volume brut.
>
> Première liste écrite à l'onboarding (2026-09-26). Volumes mesurés le même jour via treg/Serpstat (base g_fr,
> 40 mots-clés interrogés, 14 trouvés, coût 0,007 $) et impressions Google Search Console sur 90 jours (2026-06-28 → 2026-09-25). Répartition avec
> le produit frère AlertDeals : AlertDeals couvre rentabilité / marge / rotation du stock ;
> Auto-Prospect couvre prospection / contact vendeur / CRM / pige.

## Clusters

| Cluster | Requêtes et prompts IA réels | Intention | Famille → skill | Priorité | Hub (page pilier) | Statut |
|---|---|---|---|---|---|---|
| Conformité prospection (loi du 11 août 2026) | « loi 11 août 2026 démarchage », « demarchage telephonique 2026 consentement », « prospection vendeur particulier legal », « puis-je appeler un particulier leboncoin », « bloctel supprimé », « dépôt vente automobile », « mandat vente véhicule particulier » | informationnel / commercial | foundational-article | **haute** (la loi rebat les cartes de l'écosystème, fenêtre d'opportunité) | `/solutions/pige-automobile` + `/solutions/mandataire-auto` | item-009 publié le 2026-11-10 (`/blog/depot-vente-automobile-achat-revente-loi-2026`, PR #54 fusionnée), en 200 et dans le sitemap, inconnu de Google à J+0. Au 2026-11-10, l'article loi est en position 5,3 avec 186 impressions et 4 clics sur 28 jours (0 la période d'avant) : cluster à doubler, aucun nouvel item tant qu'une requête précise ne se détache (impressions encore anonymisées). Historique : item-008 publié le 2026-10-10 (`/blog/loi-11-aout-2026-demarchage-prospection-vendeurs-particuliers`, PR #30 fusionnée) et indexé, inspection du 2026-10-12 « Submitted and indexed », dernier crawl le 2026-10-10, aucune impression encore ; item-009 à faire |
| Logiciel de pige automobile | « pige auto » (GSC : 1 077 impressions, position 7,5 ; aucun volume Serpstat retourné), « pige automobile » (77 impressions), « logiciel pige automobile », « quel est le meilleur logiciel de pige automobile pour un marchand VO ? » | commercial | comparison-page (listicle sans marque tant que pas de volume de marque) | **haute** | `/solutions/pige-automobile` + `/comparatif-outils-pige-automobile` | à faire (item-003, puis agent-2026-41-001 : comparatif nommé, proposé le 2026-10-05 car le prompt « meilleur logiciel de pige » reste à zéro citation depuis deux lundis ; « pige auto » : 232 impressions sur 28 jours au 2026-10-02, position 7,1). Au 2026-11-05 : agent-2026-41-001 fait (comparatif refondu en listicle le 2026-11-02, page « Discovered - currently not indexed », jamais explorée) ; « pige auto » monte à 320 impressions sur 28 jours (231 avant), position 5,8, 5 clics, 100 % sur `/solutions/pige-automobile`, page propriétaire ; item-003 à faire, angle méthode, sans « pige auto » dans le title ni le H1 Au 2026-11-16 : item-003 produit le 2026-11-15 (`/blog/pige-manuelle-ou-automatisee/`, PR #60 ouverte, non fusionnée) ; « pige auto » 373 impressions sur 28 jours (199 la période d'avant), position 5,0 à 5,5, toujours 100 % sur `/solutions/pige-automobile` (formes avec et sans `www.`) ; « pigeauto » 34 impressions, même propriétaire. Perplexity ne cite toujours pas Auto-Prospect sur le prompt « meilleur logiciel de pige » et répond par un outil d'analyse de véhicule : à remesurer quatre semaines après la fusion de la PR #60, avant tout nouvel item. Au 2026-11-30 (28 jours au 2026-11-27) : PR #60 fusionnée le 2026-11-28, `/blog/pige-manuelle-ou-automatisee/` encore inconnue de Google, normal à J+2 ; remesure du prompt « meilleur logiciel de pige » le 2026-12-28. « pige auto » 351 impressions (315 la période d'avant), 347 sur le hub en position 4,3 mais 2 clics seulement : à faire, retouche du title et de la meta description de `/solutions/pige-automobile` pour le taux de clic, après la retouche CRM (une seule retouche ouverte à la fois) |
| Rappel des vendeurs : appels entrants identifiés | « vendeur rappelle quelle annonce », « identifier appel vendeur leboncoin », « appel manqué vendeur particulier », « numéro dédié prospection automobile », « que dire quand un vendeur rappelle », prompt IA « Existe-t-il un outil qui me dit pour quelle annonce un vendeur me rappelle ? » (aucun volume mesuré, longue traîne ; cluster créé le 2026-10-12 sur le feature le plus différenciant du produit, à mesurer en Search Console) | commercial / how-to | foundational-article | **haute** (demande de Nassim, 2026-10-12) | `/fonctionnalites/appels-entrants-identifies` | page hub et article `/blog/rappel-vendeur-particulier-identifier-annonce` publiés le 2026-10-12 (PR #38 fusionnée), URL publique vérifiée en 200, inconnue de Google à J+0. Prompt IA « Existe-t-il un outil qui me dit pour quelle annonce un vendeur me rappelle ? » ajouté au suivi du lundi dans `.protocole/seo.json` le 2026-10-12, première mesure le 2026-10-19 |
| Contact automatique des vendeurs Leboncoin | « contacter vendeur leboncoin automatiquement », « message automatique leboncoin voiture », « prospection whatsapp automobile », « comment contacter automatiquement les vendeurs de voitures sur Leboncoin ? » | commercial / how-to | foundational-article | **haute** | `/fonctionnalites/contact-multicanal` + `/fonctionnalites/contact-vocal-automatique` | publié le 2026-11-08 (item-005 + agent-2026-42-001, `/blog/contacter-vendeurs-leboncoin-automatiquement`, PR #51 fusionnée), en 200 et dans le sitemap, inconnu de Google au 2026-11-10 ; l'article WhatsApp reste « Discovered - currently not indexed » au 2026-11-10, à zéro impression après quatre semaines, mais il reçoit désormais des liens des deux nouveaux articles ; `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture` publié le 2026-10-11 (PR #37 fusionnée), inconnu de Google au 2026-10-12, normal à J+1. Au 2026-10-12, Perplexity cite Auto-Prospect sur le prompt WhatsApp ou vocal mais plus sur le prompt Leboncoin, cité les deux lundis précédents : régression à confirmer au cycle du 2026-10-19 avant production, aucun concurrent n'a pris la place. Au 2026-11-05 : visibilité IA non mesurée (solde treg à 0 $), item-005 à faire sans attendre la confirmation ; l'article WhatsApp est toujours « Discovered - currently not indexed » et aucune page du site ne lui fait de lien hors de l'index du blog. Au 2026-11-30 : l'article Leboncoin monte à 449 impressions sur 28 jours (0 avant), position 6,2, 3 clics, et capte « leboncoin, envoyer un message » (18, nouvelle, position 6,2) ; l'article WhatsApp est toujours « Discovered - currently not indexed » à J+49, zéro impression, malgré les liens de six pages : à faire, retravailler sa différence avec l'article Leboncoin et demander l'indexation à la main dans Search Console, sans le retirer (le prompt WhatsApp ou vocal citait Auto-Prospect le 2026-11-23) |
| Prospection automobile (méthode) | « prospection automobile » (320/mois, difficulté 3, GSC 196 impressions position 19), « prospection automatique » (260/mois, GSC 347 impressions position 44), « prospection auto » (18 impressions position 7,8), « comment prospecter des vendeurs particuliers de voitures » | how-to | foundational-article | **haute** | `/fonctionnalites/recherche-annonces-automatisee` | publié le 2026-09-26 (PR #24). Au 2026-11-30 : à faire, retravailler l'article. Il reste « Crawled - currently not indexed » (dernière exploration le 2026-10-10) et tombe à 12 impressions sur 28 jours (52 avant), alors que « prospection automobile » monte à 109 impressions (59 avant), portées par la page d'accueil (64, position 6,9, 1 clic), page propriétaire. Angle à resserrer sur la méthode côté vendeurs particuliers, sans « prospection automobile » dans le title ni le H1, avec un lien depuis la page d'accueil ; à servir après la retouche CRM et celle du hub pige Au 2026-12-21 : à faire, item agent-2026-52-refresh-001 (lot `agent-2026-52-refresh`), servi après la retouche de l'article Leboncoin. L'article est désormais indexé (616 impressions, position 6,8, 4 clics), mais il partage les clics de « prospection automobile » avec la page d'accueil (1 contre 2) : title et H1 à recentrer sur la méthode, lien en texte vers la page d'accueil. |
| Sourcing VO auprès des particuliers | « sourcing auto » (140/mois), « sourcing vo » (GSC 27 impressions), « sourcing automobile » (25 impressions), « marchand automobile » (210/mois, difficulté 7), « devenir marchand automobile » (30/mois), « achat revente voiture » (590/mois, difficulté 10, déjà visé par AlertDeals) | commercial / how-to | foundational-article | moyenne | `/solutions/marchand-vehicules-occasion` | item-004 produit le 2026-11-29 (`/blog/sourcing-auto-vehicules-occasion-particuliers/`, branche `geo/blog-2026-11-29`, PR ouverte) : vise « sourcing auto » et la méthode, sans « sourcing VO » dans le title ni le H1, le hub reste propriétaire de « sourcing vo » ; item-006 « devenir marchand automobile » produit le 2026-11-22, PR #62 ouverte, non fusionnée). Au 2026-11-23 (28 jours au 2026-11-20) : « sourcing vo » 15 impressions (8 la période d'avant), position 11,3, sur `/solutions/marchand-vehicules-occasion/`, page propriétaire ; « sourcing automobile » 5, « sourcing véhicules société » 4 (flottes, hors cible) ; « marchand vo » 17 et « logiciel marchand vo » 12, sur l'article CRM |
| Mandataire auto : outils et sourcing | « outil mandataire auto », « logiciel mandataire automobile », « comment trouver des véhicules pour ses clients mandataire » | commercial | comparison-page / foundational-article | moyenne | `/solutions/mandataire-auto` | à faire, sans item tant qu'aucune requête précise ne se détache : au 2026-11-23, `/solutions/mandataire-auto` (forme `www.`) reçoit 100 impressions en position 10,5 sur 28 jours, mais ses requêtes visibles sont de la marque, des variantes de « pige auto » ou du hors cible (« call center automobile ») ; le reste est anonymisé par Google |
| CRM automobile | « crm automobile » (720/mois, difficulté 2, GSC 443 impressions position 51), « crm auto » (720/mois), « logiciel crm automobile » (10/mois), « quel CRM utiliser pour suivre ses achats de véhicules d'occasion ? » | commercial | comparison-page | moyenne | `/fonctionnalites/crm-pipeline-vente` | publié le 2026-09-28 (`/blog/crm-automobile-marchand-vo`, PR #25) ; « crm automobile » : 173 impressions sur 28 jours au 2026-09-25, avant publication ; 122 impressions au 2026-10-02 (position 47,8), l'indexation est obtenue : inspection du 2026-10-12 sur l'URL canonique (avec slash final) « Submitted and indexed », dernier crawl le 2026-10-10. Le « non indexé » du cycle vient d'une inspection sans slash final. 96 impressions sur 28 jours au 2026-10-09, portées par `/fonctionnalites/crm-pipeline-vente`, aucune encore par l'article : laisser mesurer jusqu'au 2026-10-26 (J+28) avant de retravailler. Au 2026-11-05 (28 jours au 2026-11-02) : l'article prend la requête, 181 impressions sur « crm automobile » en position 19,6 contre 97 pour `/fonctionnalites/crm-pipeline-vente` toutes formes d'URL confondues (positions 47 à 69). L'article devient la page propriétaire de « crm automobile », ce qui annule l'orientation du brief du 2026-10-12 (faire de la page fonctionnalité le hub). Article à retravailler pour passer en première page, pas de nouvel item. Au 2026-11-16 (28 jours au 2026-11-13) : « crm automobile » 282 impressions toutes pages confondues (128 la période d'avant), dont 224 sur l'article en position 16,5 ; l'article totalise 487 impressions, position 13,3. Retouche à faire : item agent-2026-47-refresh-001 (lot `agent-2026-47-refresh`), remesure le 2026-12-14. Le prompt « Quel CRM utiliser pour suivre ses achats de véhicules d'occasion ? », cité les 2026-11-09 et 2026-11-10, ne l'est plus le 2026-11-16 : la retouche y répond par une section CRM ou logiciel de stock VO |
| Statistiques marché VO particuliers (data first-party) | « prix moyen voiture occasion leboncoin 2026 », « délai de vente voiture occasion particulier », « taux de réponse vendeurs leboncoin », « quel canal pour joindre un vendeur particulier » | data | statistics-article | haute (accès lecture confirmé le 2026-09-26) | `/blog/statistiques-annonces-voitures-occasion-particuliers-2026` | publié le 2026-09-26 (PR #24), mise à jour trimestrielle à prévoir |
| Outil gratuit : simulateur | « calculateur temps de prospection auto », « simulateur coût pige manuelle vs automatisée » | outil | free-tool | basse | `/fonctionnalites/recherche-annonces-automatisee` | à faire |

## Rejetés (et pourquoi)

| Sujet | Raison (TOFU générique, hors cible, pas de data…) |
|---|---|
| « Qu'est-ce que la pige automobile » (définition seule) | Générique, toute IA le répond sans source ; à traiter seulement comme section d'un article de fond, pas comme page |
| « Comment acheter une voiture d'occasion » (particulier) | Hors cible : Auto-Prospect vise les professionnels de l'achat-revente |
| « voiture occasion », « leboncoin voiture » | Volumes massifs mais difficulté 74-88 mesurée côté AlertDeals, dominés par les marketplaces, intention grand public |
| « mandataire auto » (27 100/mois, difficulté 69) | Requête grand public (particuliers cherchant un mandataire pour acheter moins cher), pas la cible ; la page `/solutions/mandataire-auto` reste pour la longue traîne « outil mandataire » |
| Pages « Auto-Prospect vs <marque> » | Aucun volume de recherche mesuré sur les noms de marque de la niche (constat AlertDeals 2026-09-20) ; à reconsidérer si un volume apparaît |
| Marge / rentabilité / rotation VO | Couvert par AlertDeals (produit frère) : lien contextuel plutôt que doublon |
| « auto prospect », « autoprospect », « prospect autos » (416 impressions cumulées sur 28 jours, 2026-09-28) | Requêtes de marque : la page d'accueil y répond déjà, un article ferait doublon. Au 2026-10-09 : 342 impressions et 24 clics sur 28 jours pour les deux orthographes, le seul trafic cliqué du site. Reste écartée en contenu, mais c'est la preuve que la marque se cherche |
| « recherche auto activée », « recherche auto activé » (195 impressions sur 28 jours, 2026-09-28) | Intention floue, très probablement une notification ou un réglage d'application sans lien avec le métier ; zéro clic. Surveiller seulement. Au 2026-10-02 : 291 impressions cumulées sur 28 jours, toujours zéro clic, et 95 impressions sur les 7 derniers jours contre 121 la semaine d'avant : écartée, aucun article. Au 2026-10-09, 428 impressions cumulées sur 28 jours pour les deux orthographes, toujours zéro clic : l'écart impressions/clics confirme l'intention hors métier, reste écartée. Au 2026-11-05 : 370 impressions sur 28 jours pour les deux orthographes, position 5 à 7, zéro clic, toutes sur `/fonctionnalites/recherche-annonces-automatisee` : même verdict |
| « remarketing automobile » (40 impressions, 2026-09-28) | Hors cible : publicité de reciblage pour concessions, pas le sourcing auprès des particuliers |
| Prompt « Comment trouver des véhicules d'occasion sous-cotés à revendre ? » (zéro citation, 2026-09-28) | Territoire AlertDeals (détection et marge) : à couvrir côté AlertDeals, Auto-Prospect via l'item-010 seulement |
| « marchand vo » (7 impressions), « tracker annonce voiture occasion » (5 impressions), nouvelles sur 28 jours au 2026-10-02 | Dans la cible mais sous le seuil de 30 impressions : pas d'item dédié. « marchand vo » est couvert par les items 004 et 006 ; « tracker annonce » relève du hub `/fonctionnalites/recherche-annonces-automatisee`. À revoir si elles dépassent le seuil |
| « multidiffusion annonce auto », « call center automobile », « gestion lead automobile » (moins de 10 impressions chacune, 2026-10-02) | Hors cible : outils de vente et de relation client pour concessions, pas le sourcing auprès des particuliers |
| « crm concession automobile » (11 impressions), « crm concessionnaire automobile », « service client automobile », « prospection flotte auto » (17 impressions), « devis publiscopies automobile », « fournisseur publiscopies automobile » (28 jours au 2026-11-02) | Hors cible : concessions, flottes d'entreprise et publicité sur véhicule, pas l'achat aux particuliers. « crm concession automobile » atterrit déjà sur l'article CRM, qui suffit |
| « vente a marchand » (16 impressions, nouvelle au 2026-11-02) | Intention vendeur particulier (vendre sa voiture à un marchand), pas la cible acheteuse ; aucun article |
| « prospection automatique » (114 impressions, position 46, sur la page d'accueil, 28 jours au 2026-11-02) | Requête générique, majoritairement de la prospection B2B hors automobile ; déjà travaillée par item-001, pas de nouvel item |
| « centre appels automobile » (8), « centre d'appel secteur automobile » (3), « vendeur de voiture et client » (10), « multidiffusion automobile » (18, position 62), « crm leads pour concessionnaire automobile » (12), « concessionnaire crm » (10), nouvelles ou en hausse sur 28 jours au 2026-11-20 | Hors cible : relation client, centres d'appels et outils de vente pour concessions, pas l'achat auprès des particuliers. Les requêtes CRM de concession atterrissent sur l'article CRM, qui suffit ; la retouche CRM ne doit pas les viser |
| Prompt « Comment trouver des véhicules d'occasion sous-cotés à revendre ? » (zéro citation, revu le 2026-11-23) | Reste écarté comme sujet d'article Auto-Prospect : Perplexity y cite AlertDeals, le produit frère, ce qui est le partage voulu. L'item-010 (complémentarité des deux outils) est la seule réponse côté Auto-Prospect |
| Questions longues de type assistant IA, côté acheteur particulier (« les acheteurs peuvent-ils identifier des annonces volvo proposées à un prix juste… », « qui fournit des outils de prix aux propriétaires préparant la vente d'une chevrolet ? », une à cinq impressions chacune, 28 jours au 2026-11-06) | Hors cible : particuliers qui achètent ou vendent leur propre voiture. Elles atterrissent sur la page d'accueil et sur `/fonctionnalites/analyse-prix-marche` ; aucun article |
| « autozopyxpro.fr » (50 impressions, position 1,1 sur la page d'accueil, 4 la période d'avant, 28 jours au 2026-11-27) | Requête de navigation vers un autre site, hors métier ; aucun article. Les questions longues côté particulier sur la cote d'une voiture continuent de monter (`/fonctionnalites/analyse-prix-marche` passe de 59 à 255 impressions, zéro clic) : même verdict, hors cible |

## Sources d'expansion utilisées

- Google Search Console (90 jours) : 142 requêtes, dont « pige auto » 1 077 impressions, « crm automobile » 443, « prospection automatique » 347, « prospection automobile » 196
- Autocomplétion et « autres questions posées » : pas encore fait
- Outil de mots-clés (si connecté) : treg → Serpstat g_fr, appelé le 2026-09-26 (0,007 $) ; « pige auto », « logiciel pige automobile », « sourcing vo », « contacter vendeur leboncoin » n'ont retourné aucune ligne Serpstat malgré des impressions Search Console réelles : se fier à la Search Console pour ces requêtes
- Prompts trackés dans l'outil de visibilité IA (si connecté) : aucun outil connecté à l'onboarding ; depuis le 2026-09-28, les 5 prompts de `.protocole/seo.json` sont posés chaque lundi à Perplexity via treg (1 cité sur 5 le 2026-09-28, 2 sur 5 le 2026-10-05, 1 sur 5 le 2026-10-12 ; un sixième prompt, sur les appels entrants identifiés, est suivi à partir du 2026-10-19)
- Pages concurrentes analysées : aucune à ce stade ; pistoneo.com et inspectoo.fr analysés côté AlertDeals (2026-09-20/21)

## 2026-11-05 : cycle du lundi (Search Console 2026-10-06 → 2026-11-02)

- Site : 2 744 impressions et 129 clics sur 28 jours, contre 1 825 et 65 sur les 28 jours
  d'avant. Les cinq articles indexés totalisent 695 impressions, contre 12 avant.
- Requêtes qui montent sans article dédié : « pige auto », « recherche auto activé »,
  « recherche auto activée ». La première est couverte par le hub et l'item-003, les deux
  autres restent écartées (voir plus haut). Aucun nouvel item créé : la file tient sept
  articles, soit sept semaines à la cadence d'un article par semaine.
- Propriétaires désignés : « crm automobile » → `/blog/crm-automobile-marchand-vo` ;
  « pige auto » et « pige automobile » → `/solutions/pige-automobile` ;
  « prospection automobile » → page d'accueil de fait (position 4,1), l'article méthode
  n'y apparaît pas.
- Visibilité IA non mesurée cette semaine : solde treg à 0 $, aucun prompt posé. Dernier
  état connu : 1 prompt cité sur 5 le 2026-10-12.

## 2026-11-09 : cycle du lundi (Search Console 2026-10-10 → 2026-11-06)

- Site : les cinq articles indexés totalisent 785 impressions sur 28 jours, contre 55 la
  période d'avant. En tête : `/blog/crm-automobile-marchand-vo` (420 impressions, position
  14,4), l'article sur la loi du 11 août (181, position 5,2), l'article de statistiques (102,
  position 5,0), l'article sur le rappel des vendeurs (66, position 7,1).
- Requêtes qui montent sans article dédié : « pige auto » (349, contre 209), « recherche
  auto activé » et « recherche auto activée » (284 cumulées, zéro clic), « prospection
  automatique » (107, position 45,6). Toutes déjà arbitrées plus haut : hub pige
  propriétaire et item-003, écartées, ou écartée. Aucun item créé.
- Prompts IA (Perplexity, 6 posés) : 2 citent Auto-Prospect (contact Leboncoin, CRM d'achat
  VO). À zéro : pige (réponse orientée logiciel de gestion de stock, l'item-003 reçoit une
  section pour distinguer les deux), véhicules sous-cotés (territoire AlertDeals, écarté),
  WhatsApp ou vocal (cité le 2026-10-12, plus aujourd'hui ; l'article dédié n'est toujours
  pas connu de Google, c'est un problème d'indexation avant d'être un problème de contenu),
  rappel des vendeurs (le moteur répond pour l'immobilier : la formulation du prompt ne
  précise pas l'automobile).
- Le prompt Leboncoin est de nouveau cité : la régression du 2026-10-12 n'est pas
  confirmée. agent-2026-42-001 reste ouvert car il porte le livrable de item-005.
- Propriétaires désignés : « crm automobile » → `/blog/crm-automobile-marchand-vo`
  (la page fonctionnalité CRM, en position 64 à 69, doit retirer « CRM automobile » de son
  title et de son H1) ; « pige auto » et « pige automobile » → `/solutions/pige-automobile` ;
  « prospection automobile » → page d'accueil (position 3,4), l'article méthode est
  « Crawled - currently not indexed » sur son URL canonique et doit changer d'angle.
- File : 7 items ouverts, 6 sujets distincts, six semaines à la cadence d'un article par
  semaine. Prochain servi : agent-2026-42-001 (contact des vendeurs Leboncoin), puis
  item-009 (dépôt-vente, cluster conformité, celui qui répond le mieux).

## 2026-11-10 : cycle du lundi (Search Console 2026-10-11 → 2026-11-07)

- Site : 3 408 impressions et 125 clics sur 28 jours, contre 2 451 et 75 la période d'avant, toutes formes d'URL confondues. Les
  cinq articles indexés totalisent 799 impressions, contre 61 la période d'avant. En tête :
  `/blog/crm-automobile-marchand-vo` (429 impressions, position 14,2, 6 clics), l'article
  loi (186, position 5,3), l'article de statistiques (101, position 5,0), l'article rappel
  des vendeurs (69, position 7,1). L'article méthode tombe à 14 impressions (44 avant).
- Requêtes qui montent sans article dédié : « pige auto » (351, contre 217), « recherche
  auto activé » et « recherche auto activée » (259 cumulées, zéro clic), « prospection
  automatique » (111, position 46). Toutes déjà arbitrées plus haut. Nouvelles mais sous le
  seuil de 30 impressions : « négociant vo » (8) et « logiciel marchand vo » (7), versées à
  l'item-006 ; « message vocal automatique » (7, position 70, intention répondeur
  générique, écartée). Aucun item créé.
- Prompts IA (Perplexity, 6 posés) : 3 citent Auto-Prospect (contact Leboncoin, WhatsApp ou
  vocal, CRM d'achat VO), contre 2 le 2026-11-09. À zéro : pige (réponse orientée gestion de
  stock, traitée par l'item-003), véhicules sous-cotés (territoire AlertDeals, écarté),
  rappel des vendeurs (le moteur répond « call tracking » générique : l'article existe et
  est indexé, c'est un retravail de vocabulaire et de formulation du prompt, pas un nouvel
  item).
- Propriétaires désignés, inchangés : « crm automobile » → `/blog/crm-automobile-marchand-vo`
  (214 impressions, position 18, contre 80 en position 67 pour `/fonctionnalites/crm-pipeline-vente`) ;
  « pige auto » et « pige automobile » → `/solutions/pige-automobile` ; « prospection
  automobile » → page d'accueil (position 3, 2 clics), l'article méthode reste « Crawled -
  currently not indexed ».
- File : 4 items ouverts (item-003, item-006, item-004, item-010), quatre semaines à la
  cadence d'un article par semaine.

## 2026-11-16 : cycle du lundi (Search Console 2026-10-17 → 2026-11-13)

- Site : 3 510 impressions et 127 clics sur 28 jours, contre 2 630 et 90 la période d'avant,
  toutes formes d'URL confondues. Les sept articles en ligne totalisent 873 impressions,
  contre 197. En tête : `/blog/crm-automobile-marchand-vo` (487, position 13,3), l'article
  loi (161, position 5,4, 5 clics), l'article rappel des vendeurs (94, position 6,9),
  l'article de statistiques (88, position 5,1). L'article Leboncoin (19, position 6,0) et
  l'article dépôt-vente (8, position 9,4) sont indexés depuis le 2026-11-11.
- Requêtes qui montent sans article dédié : « pige auto » (373), « recherche auto activé »
  et « recherche auto activée » (169 cumulées, en baisse, zéro clic), « prospection
  automatique » (105, position 47, sur la page d'accueil), « pigeauto » (34). Toutes déjà
  arbitrées : hub pige propriétaire et item-003 produit en PR #60, écartées, écartée,
  variante de « pige auto » rattachée au hub. Aucun nouvel article créé depuis la Search Console.
- Nouvelles requêtes sous le seuil de 30 impressions : « logiciel marchand vo » (11),
  « marchand vo » (11), « négociant vo » (5), toutes sur l'article CRM : servies par la
  retouche agent-2026-47-refresh-001 et par l'item-006. « crm concession automobile » (23)
  et « crm concessionnaire automobile » (9) restent hors cible, sur l'article CRM qui suffit.
  « vente a marchand » (26) reste écartée (intention vendeur).
- Prompts IA (Perplexity, 6 posés) : 2 citent Auto-Prospect (contact Leboncoin, rappel des
  vendeurs, ce dernier cité alors qu'il ne l'était ni le 2026-11-09 ni le 2026-11-10, avec une description exacte de la
  fonction). À zéro : pige (item-003 en PR #60), véhicules sous-cotés (territoire AlertDeals,
  cité à sa place : écarté), WhatsApp ou vocal (cité le 2026-11-10, plus aujourd'hui ; l'article
  dédié est toujours « Discovered - currently not indexed » à J+36 : problème d'indexation,
  pas de nouvel item), CRM d'achat VO (cité les deux lundis précédents, plus aujourd'hui :
  retouche agent-2026-47-refresh-001).
- Propriétaires désignés, inchangés : « crm automobile » → `/blog/crm-automobile-marchand-vo`
  (224 impressions, position 16,5, contre 58 en position 64 à 69 pour
  `/fonctionnalites/crm-pipeline-vente/`, dont le title porte encore « CRM automobile ») ;
  « pige auto », « pigeauto » et « pige automobile » → `/solutions/pige-automobile` ;
  « prospection automobile » → page d'accueil (44 impressions en position 2,3), l'article
  méthode reste « Crawled - currently not indexed » sur son URL canonique.
- File : 4 items ouverts sur main (agent-2026-47-refresh-001, item-006, item-004, item-010)
  une fois la PR #60 fusionnée, soit quatre semaines à la cadence d'un article par semaine.
  Prochain servi : la retouche CRM.

## 2026-11-23 : cycle du lundi (Search Console 2026-10-24 → 2026-11-20)

- Site : 1 014 impressions et 91 clics sur la page d'accueil, portés par la marque
  (« auto prospect » 418 impressions et 38 clics, « autoprospect » 127 et 10). Les articles
  en ligne : `/blog/crm-automobile-marchand-vo` 529 impressions (163 la période d'avant),
  position 15,8, 3 clics ; l'article loi 149 (96), position 5,6 ; l'article Leboncoin 137
  (0), position 6,6 ; l'article rappel des vendeurs 130 (7), position 6,9 ; l'article
  dépôt-vente 83 (0), position 5,7 ; l'article de statistiques 72 (86), position 4,9, zéro
  clic contre 4 ; l'article méthode 14 (50).
- Requêtes qui montent sans article dédié : « pige auto » (345, contre 278), « prospection
  automatique » (120, position 44, page d'accueil), « pigeauto » (43, contre 7), « recherche
  auto activé » (35, contre 254). Toutes déjà arbitrées : hub pige propriétaire et item-003
  produit en PR #60, écartée, variante rattachée au hub, écartée. Aucun nouvel article créé
  depuis la Search Console.
- Prompts IA (Perplexity, 6 posés) : 4 citent Auto-Prospect (contact Leboncoin, WhatsApp ou
  vocal, CRM d'achat VO, rappel des vendeurs), le meilleur score depuis le début du suivi.
  Prospelia est cité à côté sur les deux prompts de contact. À zéro : pige (Perplexity
  recommande un logiciel de gestion de stock VO ; réponse attendue de l'item-003, à
  remesurer quatre semaines après la fusion de la PR #60), véhicules sous-cotés (AlertDeals
  cité, écarté). Aucun nouvel item créé depuis les prompts.
- Inspections du 2026-11-23 : `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture/`
  toujours « Discovered - currently not indexed », jamais explorée à J+43 ;
  `/blog/prospection-automobile-methode/` toujours « Crawled - currently not indexed »
  (dernière exploration le 2026-10-10) ; `/comparatif-outils-pige-automobile/` inconnue de
  Google, normal pour une URL redirigée.
- Propriétaires désignés, inchangés : « crm automobile » → `/blog/crm-automobile-marchand-vo`
  (213 impressions, position 18,4, contre 27 en position 57 pour
  `/fonctionnalites/crm-pipeline-vente/`) ; « pige auto », « pigeauto » et « pige
  automobile » → `/solutions/pige-automobile` ; « prospection automobile » → page d'accueil
  (52 impressions, position 8,7, 1 clic), l'article CRM y apparaît aussi (26, position 16,9,
  zéro clic), sans partage de clics : pas de cannibalisation active, la retouche CRM ne doit
  pas viser cette requête ; « sourcing vo » → `/solutions/marchand-vehicules-occasion/`.
- File : la retouche CRM reste agent-2026-47-refresh-001 (le cycle a proposé un doublon
  agent-2026-48-refresh-001 parce que la PR #61 n'est pas fusionnée : doublon supprimé).
  Une fois les PR #60 et #62 fusionnées, trois items ouverts : la retouche CRM, item-004,
  item-010, soit trois semaines à la cadence d'un article par semaine. Ordre conseillé :
  retouche CRM, item-004, item-010.

## 2026-11-30 : cycle du lundi (Search Console 2026-10-31 → 2026-11-27)

- Articles du blog : 1 544 impressions sur 28 jours (620 la période d'avant). L'article CRM
  515 (284), position 15,8, 3 clics ; l'article Leboncoin 449 (0), position 6,2, 3 clics ;
  l'article dépôt-vente 183 (0), position 5,8, 3 clics ; l'article rappel des vendeurs 154
  (38), position 7,0 ; l'article loi 145 (143), position 5,5 ; l'article de statistiques 86
  (103), position 4,7, zéro clic ; l'article méthode 12 (52). Les articles pige manuelle,
  devenir marchand et sourcing auto, fusionnés entre le 2026-11-28 et le 2026-11-29, sont
  encore inconnus de Google (inspections du 2026-11-30), normal à J+2.
- Requêtes qui montent sans article dédié : « pige auto » (351, contre 315), « prospection
  automatique » (121, position 40), « pigeauto » (57, contre 10), « autozopyxpro.fr » (50).
  Arbitrage : hub pige propriétaire (retouche du taux de clic à faire), écartée (générique),
  variante rattachée au hub, écartée (navigation vers un autre site). « prospection
  automobile » monte aussi (109, contre 59) sur la page d'accueil. Aucun nouvel article créé.
- Prompts IA : non mesurés cette semaine, le fournisseur a renvoyé une erreur 503 sur les
  six prompts, deux fois (aucun coût). Dernière mesure valable, le 2026-11-23 : 4 sur 6
  citent Auto-Prospect ; à zéro, pige (remesure le 2026-12-28) et véhicules sous-cotés
  (AlertDeals, écarté). Aucun item créé depuis les prompts.
- Propriétaires désignés : « crm automobile » → `/blog/crm-automobile-marchand-vo` (202,
  position 17,7, contre 14 en position 50 pour `/fonctionnalites/crm-pipeline-vente/`) ;
  « pige auto », « pigeauto », « pige automobile » → `/solutions/pige-automobile` ;
  « prospection automobile » → page d'accueil (64, position 6,9, 1 clic ; l'article CRM y
  apparaît avec 21 impressions en position 17,9, sans clic, donc pas de cannibalisation
  active) ; « sourcing vo » → `/solutions/marchand-vehicules-occasion/` (20, position
  10,4) ; « leboncoin, envoyer un message » → `/blog/contacter-vendeurs-leboncoin-automatiquement/`.
- File : deux items ouverts, la retouche CRM puis item-010, soit deux semaines à la cadence
  d'une livraison par semaine. La retouche CRM est la prochaine livraison : elle attend
  depuis le 2026-11-16. Retouches suivantes, à mettre en file une par une après elle : le
  hub pige (taux de clic), puis l'article méthode et l'article WhatsApp (indexation).

## 2026-12-07 : cycle du lundi (Search Console 2026-11-07 → 2026-12-04)

- Articles du blog : tous les articles fusionnés ont des impressions et les trois dont
  l'indexation posait problème sont désormais « Submitted and indexed » (inspections du
  2026-12-07, exploration du 2026-12-01) : `/blog/prospection-automobile-methode/`
  (79 impressions, position 5,8), `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture/`
  (19, position 7,4), `/blog/pige-manuelle-ou-automatisee/` (5, position 8). Les retouches
  d'indexation de l'article méthode et de l'article WhatsApp, prévues au cycle du 2026-11-30,
  ne sont donc plus nécessaires. Article Leboncoin 861 impressions (0 la période d'avant),
  position 6,3, 6 clics ; article CRM 473 (420), position 16,5, 1 clic ; dépôt-vente 254 (0),
  position 5,8, 5 clics ; rappel des vendeurs 197 (66), position 7,4, 3 clics ; devenir
  marchand 144 (0), position 7, 2 clics ; loi 143 (181), position 5,7, 2 clics ; statistiques
  115 (102), position 4,9, zéro clic contre 4 ; sourcing auto 109 (0), position 7,7, 1 clic.
- Requêtes qui montent sans article dédié : « prospection automatique » (108, position 37,7,
  page d'accueil), « autozopyxpro.fr » (60), « pigeauto » (51). Même arbitrage qu'au
  2026-11-30 : écartée (générique), écartée (navigation vers un autre site), variante
  rattachée au hub pige. « call center automobile » (23, contre 6) et ses variantes restent
  hors cible. Les longues questions de particuliers sur le prix de leur voiture continuent de
  monter sur `/fonctionnalites/analyse-prix-marche` (421 impressions, 1 clic) : hors cible.
  Aucun nouvel article créé depuis la Search Console.
- Prompts IA (Perplexity, 6 posés) : 6 sur 6 citent Auto-Prospect, pour la première fois.
  Le prompt pige est cité pour la première fois (à zéro depuis septembre). Prospelia est cité
  à côté sur le prompt WhatsApp ou vocal, AlertDeals sur les véhicules sous-cotés. Sur le
  prompt CRM, Perplexity recommande d'abord un logiciel de stock VO. Aucun item créé depuis
  les prompts.
- Propriétaires désignés : « pige auto », « pige automobile », « pigeauto » →
  `/solutions/pige-automobile` (413 impressions sur 417, position 3,9) ; « crm automobile » →
  `/blog/crm-automobile-marchand-vo` (165, position 18,7, contre 15 en position 48,7 pour
  `/fonctionnalites/crm-pipeline-vente/`) ; « prospection automobile » → page d'accueil (68,
  position 6,1, 2 clics ; l'article CRM 15 en position 25,3, sans clic, pas de cannibalisation
  active) ; « sourcing automobile », « sourcing auto » →
  `/blog/sourcing-auto-vehicules-occasion-particuliers/` ; « sourcing vo » →
  `/solutions/marchand-vehicules-occasion/` (27, position 9,9) ; « leboncoin, envoyer un
  message », « message automatique le bon coin » →
  `/blog/contacter-vendeurs-leboncoin-automatiquement/` ; « marchand automobile » →
  `/blog/devenir-marchand-automobile/` (18, position 5,5).
- Statut à faire : retouche du title et de la meta du hub pige pour le taux de clic sur
  « pige auto » (item agent-2026-50-refresh-001, lot `agent-2026-50-refresh`). La retouche
  CRM est livrée en PR #66, en attente de fusion, remesure quatre semaines après la fusion.
- Statut à faire, après la retouche du hub pige : retouche de l'article de statistiques
  (position 4,9, zéro clic sur 28 jours) avec la mise à jour trimestrielle de ses chiffres,
  si l'accès aux données internes est disponible ; puis title et meta de l'article Leboncoin
  (861 impressions, position 6,3, moins de 1 % de clics), une fois sa position stabilisée.
- File : une fois la PR #66 fusionnée, deux items ouverts, item-010 et la retouche du hub
  pige, soit deux semaines à la cadence d'une livraison par semaine. Ordre conseillé : la
  retouche du hub pige, puis item-010.

## 2026-12-14 : cycle du lundi (Search Console 2026-11-14 → 2026-12-11)

- Articles du blog : les 11 articles fusionnés ont des impressions et sont indexés. Article
  Leboncoin 1 217 impressions (19 la période d'avant), position 6,4, 8 clics ; article CRM 505
  (487), position 15,5, 2 clics, et « crm automobile » recule à 138 impressions en position
  19,5 sans clic (la retouche est en PR #66, pas encore fusionnée) ; dépôt-vente 314 (8),
  position 5,6, 6 clics ; méthode 287 (16), position 3,6, 1 clic ; rappel des vendeurs 247
  (94), position 7,6, 2 clics ; sourcing auto 168 (0), position 7,5, 3 clics ; devenir
  marchand 167 (0), position 7,2, 3 clics ; statistiques 138 (88), position 5,2, zéro clic ;
  loi 137 (161), position 6, 1 clic ; WhatsApp 26, position 7,3 ; pige manuelle ou
  automatisée 8, position 7,5.
- Requêtes qui montent sans article dédié : « prospection automatique » (103, position 31,5,
  page d'accueil), « autozopyxpro.fr » (76), « recherche auto activée » et ses variantes (113
  au total sur `/fonctionnalites/recherche-annonces-automatisee/`), « pigeauto » (54),
  « sourcing vo » (39). Arbitrage : écartée (générique, même décision depuis le 2026-11-30),
  écartée (navigation vers un autre site), écartée (libellé d'une alerte de particulier sur
  une marketplace, intention grand public), rattachée au hub pige, rattachée au hub marchand
  VO. Écartées aussi : les requêtes « 123automag.fr … » (requêtes de navigation vers un autre
  site), les longues questions de particuliers sur le prix de leur voiture (toujours sur
  `/fonctionnalites/analyse-prix-marche/`), « prospection flotte auto » (44, flottes
  d'entreprise), « call center automobile » (26), « remarketing automobile » (24). Aucun
  nouvel article créé depuis la Search Console.
- Requête dans la cible qui monte sur une page existante : « message automatique leboncoin »
  et ses variantes (29, position 9,4 à 14, zéro clic) sur l'article Leboncoin. « leboncoin,
  envoyer un message » (176, position 6,9, zéro clic) y monte aussi, mais c'est une
  intention de particulier : hors cible, à ne pas viser dans le title.
- Prompts IA (Perplexity, 6 posés) : 5 sur 6 citent Auto-Prospect. Le prompt pige repasse à
  zéro citation après une seule semaine citée : Perplexity y répond par un logiciel de
  gestion administrative et de stock VO, en lisant « pige » comme « gestion ». C'est le même
  glissement que sur le prompt CRM. Il appelle une phrase de définition sur le hub pige, pas
  un nouvel article : la consigne est à ajouter à la retouche du hub déjà en file
  (agent-2026-50-refresh-001, PR #67) au moment de la produire. Prospelia reste cité sur le
  prompt WhatsApp ou vocal, AlertDeals sur les véhicules sous-cotés.
- Propriétaires désignés (audit de cannibalisation du 2026-12-14 ; un conflit limite sur
  « prospection automobile » : page d'accueil 2 clics en position 6,8, article méthode 1 clic
  en position 16,2, dont le title et le H1 commencent par « Prospection automobile : » ; on ne
  touche à rien cette semaine vu les volumes, on revérifie le 2026-12-21 et, si les clics
  restent partagés, on met en file une retouche du title de l'article méthode) :
  « pige auto », « pige automobile », « pigeauto » → `/solutions/pige-automobile` (456 des
  466 impressions de « pige auto », position 3,5) ; « crm automobile » →
  `/blog/crm-automobile-marchand-vo` (138, position 19,5, contre 15 en position 48,7 pour
  `/fonctionnalites/crm-pipeline-vente/`) ; « prospection automobile » → page d'accueil (74,
  position 6,8, 2 clics ; l'article méthode 12 en position 16,2 et le hub pige 15 en
  position 69 : pas de clics partagés) ; « sourcing auto », « sourcing automobile » →
  `/blog/sourcing-auto-vehicules-occasion-particuliers/` ; « sourcing vo » →
  `/solutions/marchand-vehicules-occasion/` (39, position 9,4) ; « message automatique
  leboncoin », « comment contacter un vendeur sur le bon coin » →
  `/blog/contacter-vendeurs-leboncoin-automatiquement/` ; « marchand automobile » →
  `/blog/devenir-marchand-automobile/` (18, position 5,5).
- Statut à faire : retouche du title, de la meta et d'un H2 de l'article Leboncoin pour
  « message automatique Leboncoin » côté marchand (item agent-2026-51-refresh-001, lot
  `agent-2026-51-refresh`), après la retouche du hub pige.
- Statut à faire, sans date : retouche de l'article de statistiques (138 impressions,
  position 5,2, zéro clic sur 28 jours) avec la mise à jour trimestrielle de ses chiffres.
  Elle n'est pas mise en file tant que l'accès en lecture aux données internes n'est pas
  disponible pendant le run : sans lui, aucun chiffre ne peut être mis à jour.
- File : une fois les PR #65, #66, #67 et #68 fusionnées, deux items ouverts, la retouche du
  hub pige puis la retouche de l'article Leboncoin, soit deux semaines à la cadence d'une
  livraison par semaine.

## 2026-12-21 : cycle du lundi (Search Console 2026-11-21 → 2026-12-18)

- Articles du blog : les 11 articles mesurés ont des impressions et sont indexés. Article
  Leboncoin 1 497 impressions (137 la période d'avant), position 6,6, 8 clics ; méthode 618
  (14), position 7,5, 4 clics ; CRM 407 (529), position 12,8, 2 clics ; dépôt-vente 315 (83),
  position 5,9, 11 clics ; rappel des vendeurs 238 (130), position 7,7, 1 clic ; sourcing auto
  169, position 7,5, 3 clics ; devenir marchand 168, position 7,2, 3 clics ; loi 134 (149),
  position 5,8, 1 clic ; statistiques 125 (72), position 5,2, 2 clics ; WhatsApp 28, position
  7,2 ; pige manuelle ou automatisée 8, position 7,5. L'article AlertDeals (fusionné le
  2026-12-19) est inconnu de Google à l'inspection du jour : normal à J+2.
- Requêtes qui montent sans article dédié : « recherche auto activée » et ses variantes (187
  au total sur `/fonctionnalites/recherche-annonces-automatisee/`), « autozopyxpro.fr » (81),
  « prospection automatique » (77, position 22,5, page d'accueil, contre 120), « pigeauto »
  (53), « sourcing vo » (46). Arbitrage inchangé : écartée (libellé d'une alerte de
  particulier, intention grand public, toujours zéro clic), écartée (navigation vers un autre
  site), écartée (générique), rattachée au hub pige, rattachée au hub marchand VO. L'item
  proposé automatiquement sur « recherche auto activée » a été retiré de la file. Écartées
  aussi : les requêtes « 123automag.fr … » (navigation vers un autre site, environ 250
  impressions réparties sur plusieurs pages), « site .com automobile contact » (35),
  « prospection flotte auto » (67), « call center automobile », « call auto », « appel auto »,
  « remarketing automobile », « vente voiture marchand » et « vente a marchand » (intention
  vendeur), « où publier mes annonces auto quand je suis marchand ? » (multidiffusion), et les
  questions longues de particuliers sur la comparaison des prix, qui portent l'essentiel des
  impressions de l'article méthode et de `/fonctionnalites/analyse-prix-marche/`.
- Requêtes dans la cible qui montent sur une page existante : « sourcing automobile » (52,
  contre 5) et « sourcing auto » (38, contre 2) sur l'article sourcing, en position 7 à 8 ;
  « message automatique leboncoin » (16) et « message automatique le bon coin » (11) sur
  l'article Leboncoin, déjà visées par l'item agent-2026-51-refresh-001. « leboncoin, envoyer
  un message » passe à 288 impressions, zéro clic : toujours hors cible.
- Prompts IA (Perplexity, 6 posés) : 6 sur 6 citent Auto-Prospect, dont le prompt pige,
  revenu après la retouche du hub. Aucun prompt à zéro citation, donc aucun item tiré des
  réponses IA. Prospelia reste cité sur le prompt WhatsApp ou vocal, AlertDeals sur les
  véhicules sous-cotés.
- Propriétaires désignés (audit de cannibalisation du 2026-12-21) : « prospection
  automobile » → page d'accueil (66, position 2,3, 2 clics) ; conflit actif avec l'article
  méthode (18, position 15,6, 1 clic), à résoudre par l'item agent-2026-52-refresh-001 ;
  « pige auto », « pige automobile », « pigeauto » → `/solutions/pige-automobile` (446 des
  457 impressions de « pige auto », position 3,3) ; « crm automobile » →
  `/blog/crm-automobile-marchand-vo` (104, position 15,2) ; « sourcing auto », « sourcing
  automobile » → `/blog/sourcing-auto-vehicules-occasion-particuliers/` ; « sourcing vo » →
  `/solutions/marchand-vehicules-occasion/` (46, position 9,1) ; « message automatique
  leboncoin », « comment contacter un vendeur sur le bon coin » →
  `/blog/contacter-vendeurs-leboncoin-automatiquement/` ; « marchand automobile » →
  `/blog/devenir-marchand-automobile/` (18, position 5,5). Aucun autre conflit.
- Statut à faire : retouche du title, du H1 et de la meta de l'article méthode (item
  agent-2026-52-refresh-001, lot `agent-2026-52-refresh`), après la retouche de l'article
  Leboncoin.
- Statut à faire, sans item : `/fonctionnalites/contact-vocal-automatique/` reste
  « Discovered - currently not indexed » à l'inspection du 2026-12-21, zéro impression, alors
  qu'elle reçoit déjà des liens du pied de page et d'une douzaine de pages. Le maillage n'est
  donc pas la cause probable : à retravailler sur le fond (contenu propre, distinct de
  l'article WhatsApp et de la page contact multicanal) une fois la file actuelle passée.
- Statut à faire, sans date : retouche de l'article de statistiques (125 impressions,
  position 5,2, 2 clics) avec la mise à jour trimestrielle de ses chiffres, toujours
  suspendue tant que l'accès en lecture aux données internes n'est pas disponible pendant le
  run.
- Remesures à venir : retouche CRM (fusionnée le 2026-12-19) et retouche du hub pige
  (fusionnée le 2026-12-20) le 2027-01-18 ; « crm automobile » recule encore (113
  impressions contre 240, position 15,2, zéro clic), à lire à cette date et pas avant.
- File : deux items ouverts, la retouche de l'article Leboncoin puis celle de l'article
  méthode, soit deux semaines à la cadence d'une livraison par semaine. Aucune requête dans
  la cible ne justifie un nouvel article cette semaine : relancer keyword-pipeline avant le
  cycle du 2027-01-04 pour que la file reprenne des articles neufs.

## 2026-12-28 : cycle du lundi (Search Console 2026-11-28 → 2026-12-25)

- Articles du blog : les 12 articles mesurés ont des impressions et sont indexés. Article
  Leboncoin 1 590 impressions (449 la période d'avant), position 6,8, 8 clics ; méthode 915
  (12), position 7,5, 4 clics ; CRM 344 (515), position 12,7, 2 clics ; dépôt-vente 248
  (183), position 6,1, 9 clics ; rappel des vendeurs 197 (154), position 7,7, 1 clic ; devenir
  marchand 184, position 7,2, 3 clics ; sourcing auto 179, position 7,4, 3 clics ; loi 118
  (145), position 6,2, zéro clic ; statistiques 111 (86), position 5,4, 2 clics ; AlertDeals
  85 (première mesure après fusion), position 6,7 ; WhatsApp 29, position 7,3 ; pige manuelle
  ou automatisée 8, position 7,5.
- Requêtes qui montent sans article dédié : « recherche auto activée » et ses variantes (199
  au total), « prospection automatique » (66, position 17,5, page d'accueil, contre 121),
  « autozopyxpro.fr » (56), « site .com automobile contact » (52, contre 6), « pigeauto »
  (51). Arbitrage inchangé : écartée (libellé d'une alerte de particulier, zéro clic),
  écartée (générique), écartée (navigation vers un autre site), écartée (générique, aucune
  intention métier lisible, zéro clic), rattachée au hub pige. Écartées aussi : « prospection
  flotte auto » (99, contre 13 : flottes d'entreprise), les requêtes « 123automag.fr … »
  (environ 340 impressions sur plusieurs pages, navigation vers un autre site), « vente
  voiture marchand » (47, intention vendeur), « auto procurement consulting » (22),
  « marchand voiture professionnel » (20, position 72), « client mystere automobile »,
  « call center automobile », « call auto », « appel auto », « centre d'appel automobile »,
  « remarketing automobile », « carcontact », et les questions longues de particuliers sur
  la comparaison des prix (article méthode et `/fonctionnalites/analyse-prix-marche/`).
- Requêtes dans la cible qui montent sur une page existante : « sourcing automobile » (54,
  contre 3) et « sourcing auto » (39, contre 2, 2 clics) sur l'article sourcing ; « comment
  contacter un vendeur sur le bon coin » (32, contre 2) et « message automatique
  leboncoin » (17) sur l'article Leboncoin, déjà visées par la retouche en PR #73.
  « leboncoin, envoyer un message » passe à 396 impressions, zéro clic : toujours hors cible.
- Prompts IA (Perplexity, 6 posés) : 6 sur 6 citent Auto-Prospect, deuxième semaine de suite.
  Aucun prompt à zéro citation, donc aucun item tiré des réponses IA. Prospelia reste cité sur
  le prompt WhatsApp ou vocal, AlertDeals sur les véhicules sous-cotés. ChatGPT n'est pas
  mesuré.
- Propriétaires désignés (audit de cannibalisation du 2026-12-28) : « prospection
  automobile » → page d'accueil (63, position 2,4, 3 clics) ; conflit actif avec l'article
  méthode (24, position 15,3, 1 clic), à résoudre par l'item agent-2026-52-refresh-001 ;
  « pige auto », « pige automobile », « pigeauto » → `/solutions/pige-automobile` (421 des
  437 impressions de « pige auto », position 3,5 ; la page d'accueil y prend 1 clic en
  position 25,6, pas de conflit à ce volume) ; « crm automobile » →
  `/blog/crm-automobile-marchand-vo` (56, position 13,8, contre 6 en position 53,5 pour
  `/fonctionnalites/crm-pipeline-vente/`) ; « sourcing auto », « sourcing automobile » →
  `/blog/sourcing-auto-vehicules-occasion-particuliers/` ; « sourcing vo » →
  `/solutions/marchand-vehicules-occasion/` (44, position 9) ; « message automatique
  leboncoin », « comment contacter un vendeur sur le bon coin » →
  `/blog/contacter-vendeurs-leboncoin-automatiquement/` ; « marchand automobile » →
  `/blog/devenir-marchand-automobile/` (18, position 5,5). Aucun autre conflit.
- Recherche de volumes (Serpstat g_fr, 2026-12-28, 20 mots-clés interrogés, 7 trouvés,
  0,0035 $), sur les obligations et le métier du marchand VO : « livre de police
  automobile » 880 par mois, difficulté 3 ; « w garage » 1 600, difficulté 3 ; « achat
  revente voiture » 590, difficulté 21 (territoire AlertDeals) ; « certificat de cession
  professionnel » 50 ; « habilitation siv professionnel » 50 ; « acheter voiture pour
  revendre » 20. Aucune ligne pour « logiciel mandataire auto », « outil mandataire
  automobile », « déclaration d'achat véhicule », « négocier prix voiture occasion »,
  « logiciel marchand vo ».
- Statut à faire : article « livre de police automobile » (item agent-2026-53-001, lot
  `agent-2026-53`), après la retouche de l'article méthode. Cible marchand VO, aucune page
  du site ne s'y positionne ; `/blog/devenir-marchand-automobile/` ne le cite qu'en une
  phrase.
- Statut à faire, sans item : article « W garage » (1 600 par mois, difficulté 3), même
  famille d'obligations du marchand, lien plus faible avec la prospection : à mettre en file
  au prochain lundi si aucun signal plus proche du produit n'apparaît.
- Statut à faire, sans item : l'article `/blog/whatsapp-message-vocal-vendeurs-particuliers-voiture/`
  (29 impressions, position 7,3) garde « message vocal » dans son titre et son slug alors que
  le canal vocal est retiré du produit depuis le 2026-12-22. Les mentions restantes du vocal
  sur le blog sont génériques (le canal en tant que méthode), mais l'angle de cet article est
  à revoir avec Nassim avant toute retouche (garder le vocal comme méthode générale, ou
  recentrer sur WhatsApp sans changer l'URL).
- Statut écarté : la retouche de fond de `/fonctionnalites/contact-vocal-automatique/` notée
  le 2026-12-21 n'a plus d'objet, la page est supprimée et redirigée en 301 vers
  `/fonctionnalites/contact-multicanal` depuis le 2026-12-22.
- Statut à faire, sans date : retouche de l'article de statistiques (111 impressions,
  position 5,4, 2 clics) avec la mise à jour trimestrielle de ses chiffres, toujours
  suspendue tant que l'accès en lecture aux données internes n'est pas disponible pendant le
  run.
- Remesures à venir : retouche du hub pige (fusionnée le 2026-12-20) le 2027-01-18, avec la
  retouche CRM (fusionnée le 2026-12-19). « crm automobile » recule encore (62 impressions
  contre 216, position 13,8, zéro clic), à lire à cette date et pas avant.
- File : la retouche de l'article Leboncoin est livrée en PR #73 (ouverte, non fusionnée,
  elle coche l'item agent-2026-51-refresh-001). Une fois cette PR fusionnée, deux items
  ouverts : la retouche de l'article méthode puis l'article « livre de police automobile »,
  soit deux semaines à la cadence d'une livraison par semaine.
