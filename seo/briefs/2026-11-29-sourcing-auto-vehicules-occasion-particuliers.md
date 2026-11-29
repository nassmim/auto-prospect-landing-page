# Brief de relecture : sourcing-auto-vehicules-occasion-particuliers (item-004)

- Date : 2026-11-29
- Livrable : `src/pages/blog/sourcing-auto-vehicules-occasion-particuliers.astro` → `/blog/sourcing-auto-vehicules-occasion-particuliers/`
- Branche : `geo/blog-2026-11-29`
- Skill : foundational-article
- Hub : `/solutions/marchand-vehicules-occasion` (lien retour posé dans la même PR)

## Cible

- « sourcing auto » (140/mois Serpstat), « sourcing automobile » (5 impressions sur 28 jours au 2026-11-20).
- « sourcing vo » (15 impressions, position 11,3) appartient au hub `/solutions/marchand-vehicules-occasion/` :
  absent du title et du H1 de l'article, présent seulement dans la FAQ et dans l'ancre vers le hub.
- Frontière AlertDeals : marge, rotation et rentabilité non traitées.

## Faits repris de pages déjà publiées

1. AAA Data : 5,4 millions de transactions VO en 2025, 55 % entre particuliers au-delà de cinq ans
   (même source que l'article méthode).
2. Leboncoin, communiqué du 2 janvier 2026 : plus de 700 000 véhicules dont plus de 400 000 de pros.
3. L'argus 2022 : 42 % des pros clients de Leboncoin cherchent auprès de particuliers.
4. Données internes (article de statistiques, 35 122 annonces, 1er juin au 25 septembre 2026) : 30,3 %
   sous le marché, 46,1 % avant 2007, 23,3 % pour 2022 et après, 9,9 % de baisses, 23,9 % pour 2022 et
   plus, 47,9 % d'annonces Leboncoin avec numéro (32 436 annonces Leboncoin).

## Réserves à lever par la relecture

1. Tableau des cinq sources : comparaison qualitative rédigée sans source chiffrée (accès, régularité,
   prix, travail). À relire par Nassim pour vérifier qu'elle colle à l'expérience des clients.
2. Enchères professionnelles : « frais acheteur » et « achat en général sur rapport d'expertise, sans
   essai » sont des pratiques courantes mais variables selon la maison de vente ; aucune maison nommée.
3. Import : la liste « transport, quitus fiscal pour un véhicule venu de l'UE, immatriculation
   française, malus éventuel » est générale ; non relue sur service-public.fr pendant ce run.
4. L'exemple de calcul (1/4, 1/3, 1/2, 48 vendeurs par semaine) est fictif et annoncé comme tel dans
   le texte et sous les sources. À remplacer par des taux réels agrégés si l'accès aux données internes
   le permet.
5. Le CTA mentionne « détecte chaque jour » et les « pépites » (vocabulaire autorisé, profil § 6).

## Confidentialité

- Aucun fournisseur, aucune infrastructure, aucun détail d'implémentation dans l'article, le JSON-LD,
  les meta, `llms.txt` ni la carte du hub. `pnpm check:leaks` : OK.
