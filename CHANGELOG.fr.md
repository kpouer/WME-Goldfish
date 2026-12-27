# Historique des versions

## Depuis la 0.31.0 (version 0.33.0)

### Nouveautés
- Bouton **Pattes d’oie** en lecture seule : analyse les traces GPS des routes arrivant sur un rond-point sélectionné et détecte les fourches claires avec leurs deux contacts, en refusant les routes voisines ou les intersections ambiguës. Le nombre de candidats est affiché puis l’écriture est refusée, car le SDK public ne permet pas de modifier la topologie d’un rond-point ; les big junction sont spécifiquement refusées pour les coupures et la suppression de jonction.
- Nouveau bouton **Routes des traces GPS** : dans la zone visible, crée un segment (Rue, rue et ville « Aucune », non connecté, non enregistré) en sens unique ou en double sens selon le sens des traces sur chaque route de traces GPS de plus de 200 m qui n'est pas à moins de 15 m d'un segment existant (au plus 20 par clic), puis les sélectionne. Les bugs GPS (suite de flèches parfaitement alignées) sont ignorés.
- Nouveau bouton **Virages** : autorise tous les virages aux deux extrémités des segments sélectionnés (nœuds modifiables seulement).
- Nouveau bouton **Jonctions** : là où deux segments sélectionnés se croisent sans jonction, il crée la jonction, puis recommence avec les morceaux créés jusqu'à ce qu'il ne reste aucun croisement. Aucun segment n'est supprimé ; jamais entre deux niveaux différents, avec une voie ferrée ou une piste, ni sur un rond-point.
- Une fenêtre « Nouveautés » s'affiche une seule fois après une mise à jour, avec les changements de toutes les versions depuis la dernière vue, regroupés par version. Rien ne s'affiche à la première installation.
- Les jonctions de deux segments dont le virage est autorisé par les sens mais désactivé dans les données de virage (flèche rouge de WME) sont entourées en orange.
- Le panneau des demandes de mise à jour a un bouton qui crée des segments suivant le trajet, en sautant les parties déjà couvertes par un segment.
- Le bouton de rechargement affiche toujours le nombre de segments et de nœuds chargés.
- **Intégration de WME RA Util et de WME Segment Shift Utility** (0.31.1) : leur fenêtre reste accrochée à la barre d'outils, toujours dépliée, et ne s'affiche que pour son type de sélection (rond-point ou autres segments). Options dans l'onglet Scripts : intégration (activée par défaut) et affichage seulement au survol du poisson.

### Changements
- Le rond violet signalant une extrémité de segment trop proche du point de forme suivant devient un halo violet qui recouvre le début du segment.
- Koifish : les segments ajoutés depuis des suggestions gardent leur nom, leur sens, leur type de route et leur drapeau « non revêtu ». Les actions « Aucune » rue/ville et attributs sont supprimées.
- Koifish : un segment ajouté depuis une suggestion sans nom de rue passe en rue « Aucune » et ville « Aucune » (sans ville ni nom de rue).
- Onglet Scripts : le titre n'affiche plus que le nom du script, sans le numéro de version.

### Supprimé
- Le panneau de décalage et de rond-point de Goldfish (décalage, rotation, diamètre, déplacement de nœud) : WME Segment Shift Utility et WME RA Util font ce travail.

## Depuis la 0.29.2 (version 0.31.0)

### Nouveautés

**Koifish**
- Quand des suggestions de segments sont sélectionnées, le poisson devient deux koïs. Il rejette les suggestions de longueur nulle (« Ressemble à un bug »), y compris celles déjà ajoutées à la carte mais non sauvegardées, et ajoute les autres à la carte avec le bouton de WME.
- Les segments ajoutés depuis des suggestions reçoivent la rue et la ville « Aucune », le type Rue, sans l'attribut *non revêtu*, en double sens, puis les nœuds inutiles entre eux sont fusionnés et leur géométrie simplifiée. Les morceaux d'un segment existant coupé par une suggestion gardent leur nom et leur type de route.
- Avant d'ajouter des suggestions à la carte, leurs extrémités communes reçoivent les mêmes coordonnées : sinon WME ne parvenait pas à les connecter et annulait toute l'approbation (« Could not find connecting node »).
- Les segments ajoutés depuis des suggestions sont simplifiés sur toute leur longueur (pas de dogleg à conserver).
- Deux boutons apparaissent à côté du poisson quand des suggestions sont sélectionnées : l'un les rejette toutes (« Il n'y a rien ici »), l'autre ajoute à la sélection les suggestions ouvertes qui leur sont connectées (zone visible, de proche en proche).
- Les suggestions ouvertes de longueur nulle sont entourées d'un cercle rouge en pointillés.

**Analyse du sens de circulation**
- Un nouveau bouton liste les segments (la sélection, sinon ceux visibles) dont le sens ne correspond pas aux traces GPS, avec un bouton de correction pour chacun. La liste n'est pas modale et reste ouverte après une sauvegarde, sans les lignes corrigées.

**Résumé**
- Survoler une ligne entoure son segment en rouge, un clic centre la carte dessus (zoom 17, ou assez pour montrer tout le segment) et le sélectionne.
- Une croix retire un segment du plan. Les nœuds supprimés par les fusions sont listés sous le tableau (le survol entoure le nœud, un clic centre la carte dessus), et une croix conserve un nœud (sa fusion est abandonnée). Les points de géométrie supprimés par une simplification sont listés par segment.
- La carte peut être déplacée et zoomée pendant que le résumé est ouvert.

**Détection**
- Les extrémités de segment à moins de 1 m du point de géométrie suivant sont entourées en violet (ronds-points exclus).

**Interface**
- Onglet Scripts : actions lancées par le poisson, boutons affichés dans la barre d'outils, orientation de la barre (horizontale ou verticale), bouton pour ramener la barre à l'écran.
- Le panneau de déplacement s'ouvre au-dessus de la barre d'outils quand celle-ci est dans la moitié basse de la fenêtre.
- Le bouton de clonage est toujours affiché ; les boutons qui demandent une sélection (redresser, aligner, traces GPS, cloner) sont désactivés tant que rien n'est sélectionné.
- Le poisson est l'icône du script. Son info-bulle et le libellé de son raccourci disent ce qu'il fait.
- L'onglet Scripts indique si le script est à jour, avec un bouton de mise à jour quand une version plus récente est sur Greasy Fork.

### Changements
- La simplification est plus douce : tolérance de Douglas-Peucker passée de 1 m à 0,5 m, les doglegs ne sont jamais simplifiés (avant, ceux à moins de 5 m d'un nœud étaient supprimés).
- La fusion ne dépend plus de l'angle au nœud (limite de 120° supprimée).
- Un segment de plus de 50 m n'est simplifié que s'il perd au moins 10 points de géométrie.
- Pendant des modifications en cours, seuls les nouveaux segments sont simplifiés. Sans sélection ni modifications en cours, les segments visibles sont limités à 20 objets modifiés, les plus proches du centre de la carte d'abord.
- Les nœuds fantômes (virtuels) ne sont jamais supprimés par une fusion ni déplacés.
- Alignement sur les traces GPS : les écarts mesurés sont lissés, le bruit ne crée plus de vagues ; quand un simple décalage ou une rotation suffit, le segment garde sa forme.
- Un segment compte comme visible dès qu'une partie de sa ligne traverse l'écran, même si aucun de ses points n'y est.
- La détection des impasses ne concerne que les segments routables : les chemins non routables en impasse sont ignorés et un segment non routable proche n'est pas une cible de connexion.
- Le bouton d'annulation n'annule que les actions de Goldfish, pas celles de l'éditeur.
- Plafond horaire : un segment créé par le script compte avec celui dont il provient, un rond-point entier compte une seule fois, et les modifications annulées libèrent leur réservation (reprise en cas de rétablissement).
- Le décalage et les modifications de rond-point n'exigent plus que les segments sauvegardés soient visibles à l'écran.
- Les changements rue et ville « Aucune », type Rue, non revêtu et double sens ne sont plus faits que par les koïs (plus de bouton ni de case à cocher).
- Les options du poisson passent de la barre d'outils à l'onglet Scripts ; le résumé n'a plus de cases à cocher par action (utiliser les croix).
- Les segments sans nom (sans rue) sont eux aussi mis sur la rue et la ville « Aucune ».

### Supprimé
- L'action de suppression des segments courts (les segments courts non sauvegardés viennent des suggestions, que les koïs rejettent ; ils sont toujours entourés et comptés).

## Depuis la 0.22 (version 0.29.2)

### Nouveautés

**Alignement des segments**
- **Aligner** (raccourci `3`) : la chaîne de segments sélectionnée est rendue droite sur la ligne joignant ses deux extrémités. Les nœuds intermédiaires sont projetés sur cette ligne. L'action est refusée si elle écrasait un segment ou changeait l'ordre des nœuds.
- **Aligner sur les traces GPS** (raccourci `4`) : le script lit la couche GPS de WME et ajuste segments et courbes aux traces réelles.
  - Les flèches des traces sont filtrées selon leur cap, pour ne compter que les traces dans le bon sens.
  - Les courbes sont mieux suivies : la fenêtre de mesure s'adapte à la courbure et la mesure est répétée le long de la ligne corrigée.
  - Les segments en tunnel, les segments souterrains et ceux dont les traces sont incohérentes (par exemple des bretelles superposées) sont ignorés.
  - Une barre de progression s'affiche pendant la lecture des traces.

**Cloner**
- Les segments sélectionnés (ronds-points exclus) sont copiés avec un décalage de 5 m, vers la droite si la sélection est plutôt verticale, vers le bas sinon. Pratique pour les chaussées séparées.
- Les copies sont connectées entre elles (chaînes coupées aux nœuds, intersections aux carrefours), mais jamais aux segments existants.
- Les copies gardent le type de route, le sens, l'élévation, les limitations de vitesse et le nom de rue.

**Décalage et ronds-points**
- Un panneau s'ouvre au survol du poisson, avec 4 flèches et une distance mémorisée (1 m par défaut), pour décaler les segments sélectionnés. Un rond-point touché est décalé en entier.
- Avec un rond-point sélectionné, le panneau propose une **rotation** (angle mémorisé, 1° par défaut) et un **changement de diamètre**.
- Avec un seul segment de rond-point sélectionné, le nœud A ou B peut être rapproché ou éloigné d'un point de géométrie, sans changer la géométrie du rond-point.
- Ces manipulations ne comptent jamais dans le compteur d'éditions scriptées.

**Raccourcis et interface**
- Les raccourcis clavier sont configurables dans l'onglet « Scripts » : `1` poisson, `2` redresser, `3` aligner, `4` traces GPS.
- Un bouton **Redresser** (deuxième bouton après le poisson) ne garde que les deux extrémités des segments sélectionnés.
- Le halo de version (vert à jour, rouge obsolète avec un bouton de mise à jour, orange version plus récente) est dessiné autour du bord de la barre d'outils. La vérification de version démarre dès le chargement du script.

### Règles et sécurité
- La simplification (points de géométrie et fusion des nœuds inutiles) ne touche plus jamais un segment de rond-point.
- Aucune géométrie recalculée (simplification, traces GPS) ne garde un angle plus aigu que 20°.
- Les règles d'éligibilité (droits de géométrie, rang, zone, fusion, déplacement de nœuds) sont écrites une seule fois. Le plan, la sortie de débogage et les vérifications au moment de l'écriture s'appuient toutes sur les mêmes règles.

### Corrections
- Raccourcis : les appels asynchrones du SDK sont maintenant attendus. Auparavant `deleteShortcut` était rejeté et les raccourcis n'étaient jamais enregistrés.

### Interne
- Les actions sur les attributs (type Rue, non revêtu, double sens) sont déclarées une seule fois dans `ATTRIBUTE_ACTIONS` et parcourues par le plan, la sortie de débogage, le résumé et l'application, si bien qu'en ajouter une est simple.
