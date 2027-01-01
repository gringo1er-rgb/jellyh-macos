# JellyH pour macOS

Client Jellyfin indépendant pour **Mac Apple Silicon (M1 et suivants), macOS 13 ou ultérieur**, aligné sur les fonctionnalités de JellyH TV 0.5.0 : interface modernisée et fluide 60 fps, accueil à bandeau compact, fond anthracite en option, médiathèques et fiches, **distribution** sur les fiches (photo, nom, rôle), navigation **série → saisons → épisodes → fiche d’épisode**, et badge **lu / non lu interactif** qui lit et met à jour la valeur réelle du serveur. Le lecteur est celui de Jellyfin Web. Aucun serveur ni identifiant n’est préconfiguré. Pas de Chromecast.

## Aperçu de l’interface

![Accueil JellyH macOS](docs/screenshots/accueil.jpg)

| Fiche film & distribution cliquable | Fiche acteur & filmographie |
| :---: | :---: |
| ![Fiche film JellyH macOS](docs/screenshots/fiche-film.jpg) | ![Fiche acteur JellyH macOS](docs/screenshots/fiche-acteur.jpg) |

| Médiathèque paginée & filtres de tri | Autorisation Connexion rapide (Quick Connect) |
| :---: | :---: |
| ![Médiathèque JellyH macOS](docs/screenshots/mediatheque.jpg) | ![Connexion rapide JellyH macOS](docs/screenshots/connexion-rapide.jpg) |

## Nouveauté 0.3.6 — fiches acteurs cliquables avec filmographie

- Cliquer ou valider une vignette d’acteur dans la « Distribution » d’un film ou d’un épisode ouvre sa fiche complète : portrait, dates et lieu de naissance, biographie extensible, et grilles **Films** et **Séries** (y compris apparitions en invité) (bundle TV **0.5.6**).

## Nouveauté 0.3.5 — correction des épisodes orphelins (ex. dossier Temp)

- Ne plus interroger `/Items` ou `/Shows/.../Episodes` avec un `SeasonId`/`SeriesId` GUID zéro (`00000000…`) : plus d’épisodes de séries aléatoires sur les fichiers isolés dans un dossier temporaire (bundle TV **0.5.4**).

## Nouveauté 0.3.4 — correction effective des tuiles séries en doublon

- Intègre le bundle web régénéré (**0.5.3**) corrigeant définitivement les tuiles séries en doublon et la navigation sur l’accueil.

## Nouveauté 0.3.3 — correction des tuiles séries en doublon

- **Plus de tuiles série en double ni de blocage de navigation** dans « Ajouts récents » et les médiathèques (dédoublonnage par `item.Id` et retrait du doublon `Series`+`Episode` sur `/Items/Latest`, bundle TV **0.5.2**).

## Nouveauté 0.3.2 — résumé complet sur les fiches film et épisode

- **Résumé complet sur les fiches Film et Épisode** : aperçu élargi jusqu’à 5 lignes et, dès qu’un résumé dépasse, bouton **« Résumé complet »** (ou clic direct sur le texte) ouvrant une fenêtre de lecture défilable (molette, trackpad ou flèches Haut/Bas, fermeture via `Échap`).
- **Accueil et médiathèques inchangés** : le résumé compact reste intact sur l’accueil. Bundle JellyH TV **0.5.1**.

## Nouveauté 0.3.1 — autorisation d’un client par Connexion rapide (Quick Connect)

- **Bouton « Connexion rapide »** en bas du rail latéral (accessible sur l’accueil, les médiathèques, les fiches et la recherche) pour saisir le code à 6 chiffres d’un autre appareil (TV Samsung, téléphone, navigateur…) et l’autoriser en un clic (`POST /QuickConnect/Authorize`).
- Sélection du compte à autoriser si le compte connecté est administrateur, avertissement explicite si la connexion rapide est désactivée côté serveur (`GET /QuickConnect/Enabled`), fermeture à la touche Échap ou par clic extérieur.

## Nouveauté 0.3.0 — interface modernisée, navigation fluide et intégration macOS

- **Navigation fluide 60 fps (*smooth*)** : défilement animé `cubic ease-out` interruptible sur l’accueil (rangées horizontales et étagère verticale), les médiathèques, les fiches (épisodes et distribution), la recherche et le rail latéral.
- **Animations GPU & finitions visuelles** : zoom subtil et halo cyan lumineux au survol/focus, mise en valeur de la rangée active, crossfade cinématique des décors avec pré-décodage asynchrone (`img.decode()`), dégradés Hero adoucis, note et durée ajoutées au bandeau Hero, barres de progression et badges « Vu » affinés, badge de version **`v0.3.0`** pilule sous le logo.
- **Intégration macOS soignée** : barre de titre intégrée (`hiddenInset`) avec feux tricolores harmonisés au-dessus du logo dans le rail latéral, zone de déplacement fenêtre sur le haut du rail et du bandeau Hero, pilule « Tirer pour actualiser » en verre dépoli.
- **Bundle JellyH TV 0.5.0** (restauration du focus renforcée au retour de fiche, respect intégral de `prefers-reduced-motion`).

## Nouveauté 0.2.19 — infos média et suppression selon les droits

- **Bouton « Infos média »** sur les fiches film/épisode : conteneur, taille, débit, pistes vidéo/audio/sous-titres, chemin du fichier (si le serveur l'expose).
- **Bouton « Supprimer »** affiché seulement si le compte y est autorisé côté serveur ; avec le droit « supprimer de la stockage », option d'effacer aussi le fichier sur le disque.
- Bundle JellyH TV **0.4.22**.

## Nouveauté 0.2.18 — un clic ouvre la fiche, jamais la lecture

- Cliquer une affiche sur l'accueil (y compris « Reprendre la lecture ») ouvre **la fiche** du film ou de l'épisode au lieu de lancer la vidéo ; lecture via les boutons « Lire » / « Reprendre ». Bundle JellyH TV **0.4.21**.

## Nouveauté 0.2.17 — recherche au clavier physique

- La page **Rechercher** accepte le **clavier réel** : lettres, chiffres, ponctuation, espace et retour arrière tapent directement, les résultats se lancent après une courte pause. Le clavier virtuel reste affiché et utilisable à la souris.
- Bundle JellyH TV **0.4.19**.

## Nouveauté 0.2.16 — titres supprimés : plus d'écran vide

- **Clic sur un titre disparu** (effacé du serveur mais encore proposé par l'accueil) : au lieu d'une page blanche en apparence figée, la fiche affiche « **Titre indisponible** » avec un bouton Retour actif.
- Fiche robuste : saisons, épisodes et distribution ne peuvent plus faire échouer toute la page si le serveur les refuse.
- Bundle JellyH TV **0.4.18**.

## Nouveauté 0.2.15 — médiathèques paginées et lecture des séries corrigée

- **Les médiathèques chargent les titres par pages de 48** au lieu de tout charger d’un coup : ouverture plus rapide, mémoire maîtrisée, et accès à l’intégralité du catalogue via les boutons « Page précédente / suivante » (plus de plafond à 1 000 titres).
- **Une erreur réseau** affiche un message et un bouton **Réessayer** au lieu d’une médiathèque vide ; un catalogue qui rétrécit se recale sur la dernière page valide.
- **Bouton « Lecture » d’une fiche série** : la recherche du prochain épisode non vu utilisait un paramètre que le serveur ignore silencieusement — un contenu d’une autre médiathèque pouvait démarrer. Utilise désormais l’endpoint officiel `/Shows/NextUp`, avec repli sur le premier épisode.
- **Retour de fiche** : l’affiche ouverte retrouve exactement le focus, même si une page arrivait en retard ou que la navigation clavier globale tentait de le déplacer.
- Ces améliorations proviennent du **bundle TV 0.4.17** partagé par les clients JellyH.

## Nouveauté 0.2.14 — loupe souris et sortie de recherche

- **Loupe souris corrigée** : la loupe de recherche répond maintenant à chaque clic souris/trackpad (événement `pointerup`/`touchend` en plus du `click`, avec anti-rebond) — elle ne rate plus l'ouverture de la recherche.
- **Sortie de la recherche débloquée** : quitter la recherche (touche Échap, flèche Retour, clic sur la flèche « ← ») ne gèle plus la navigation : la page de recherche libère désormais l'événement d'affichage attendu par le routeur, et le retour utilise l'historique brut. La flèche gauche depuis le clavier virtuel ramène au rail de gauche.
- Ces deux correctifs proviennent du **bundle TV 0.4.15** partagé par les quatre clients JellyH.

## Nouveauté 0.2.13 — loupe de recherche

- Une petite **loupe** ronde apparaît en haut à droite de l'accueil, des médiathèques, des fiches et de la recherche : un clic ouvre directement la recherche.
- La recherche propose des filtres **Tout / Films / Séries / Épisodes**, et retient le choix (localStorage, il survit au rechargement de la vue).
- À la souris ou au pavé : cliquer la loupe ouvre la recherche ; le raccourci clavier des flèches suit le même parcours que sur TV.

## Nouveauté 0.2.12 — numéro de version

- Le numéro de version s'affiche en petit sous le logo, dans le rail de gauche (accueil, médiathèques, fiches, recherche).

## Nouveauté 0.2.11 — vraies affiches (captures d'épisodes exclues)

- Cause trouvée dans les données du serveur : l'image « Primary » d'un épisode est une capture de scène (paysage). Les cartes d'accueil affichent désormais l'affiche de la saison, sinon de la série — plus jamais une capture déguisée en affiche.

## Nouveauté 0.2.10 — affiche de la série en secours

- Épisodes en accueil : affiche de la saison, sinon affiche de la série (cas « Dexter : Resurrection »), jamais de fond d'écran. Chaîne d'images identique au client officiel.

## Nouveauté 0.2.9 — affiches réelles uniquement

- L'accueil n'affiche plus que de vraies affiches verticales (affiche propre ou affiche de la série pour un épisode). Les fonds d'écran ne sont jamais déguisés en affiches ; un contenu sans affiche obtient un placeholder soigné (dégradé + initiales).

## Nouveauté 0.2.8 — accueil tout en affiches

- Fini le mélange affiches / fonds d'écran sur l'accueil : toutes les vignettes sont des affiches verticales, les épisodes (« À suivre », « Reprendre ») affichent l'affiche de leur série.

## Nouveauté 0.2.7 — tri séries par date d'ajout du dernier épisode

- Nouvelle option « Date d'ajout du dernier épisode » pour les séries : c'est elle qui remonte une série quand un épisode vient d'arriver (la date du dossier Série, elle, ne bouge pas). L'ancien « Date d'ajout » devient « Date d'ajout de la série ».

## Nouveauté 0.2.6 — tris par type de médiathèque

- Films : nouvelle option « Date de sortie ». Séries : nouvelle option « Sortie du dernier épisode » (date du dernier épisode diffusé), comme le client web officiel.

## Nouveauté 0.2.5 — tri mémorisé

- Le tri choisi dans une médiathèque (ex. « Date d'ajout ») survit désormais au rechargement provoqué par le scan « tirer pour actualiser » : il était auparavant remis à « Titre ▲ » à chaque scan.

## Nouveauté 0.2.4 — flèche de retour

- Petite flèche « ← » discrète sur les fiches, dans les médiathèques et en tête de la recherche : retour à la page précédente (ou accueil si arrivée par lien direct).

## Nouveauté 0.2.3 — tirer pour actualiser

- Depuis le haut du contenu, tirez vers le bas **à deux doigts sur le trackpad** ou maintenez le **clic gauche et glissez vers le bas**, puis relâchez.
- Comme sur Android 0.1.10, JellyH demande un scan à Jellyfin puis recharge l’écran courant. Depuis l’accueil, le scan est global ; dans une médiathèque ou sur une fiche (film, épisode, série ou saison), il porte sur l’élément affiché. Le mode « Rechercher les fichiers nouveaux et modifiés » actualise les informations sans demander le remplacement forcé des métadonnées ni des images.
- Le scan exige les droits d’administration Jellyfin. Sans ces droits, l’écran est quand même rechargé. Un scan accepté peut continuer après le rechargement ; les nouveautés peuvent n’apparaître qu’une fois le scan terminé.

## Nouveauté 0.2.2

- Films et épisodes vues apparaissent désormais « Vu » : le client lit le champ `UserData.Played` exposé par ce serveur (comme le client officiel), et non plus seulement `IsPlayed`.

## Nouveauté 0.2.1

- Badge lu / non lu des **séries et saisons** corrigé : il se base sur le nombre d’épisodes restants à voir (vraie information du serveur), le drapeau `IsPlayed` de Jellyfin n’étant jamais positionné sur une série.

## Nouveautés 0.2.0

- Distribution sur les fiches de films, saisons, séries et épisodes (photo de l’acteur, initiales à défaut).
- Depuis une série : la saison choisie ouvre la liste de ses épisodes ; un épisode choisit ouvre sa fiche (résumé, état lu / non lu, bouton de lecture, crédits) au lieu de lancer la lecture.
- Badge lu / non lu cliquable sur la fiche : marquer comme vu ou non vu appelle le serveur, et le badge reflète la valeur réelle du compte.

## Installation et premier lancement

1. Téléchargez `JellyH-macOS-0.2.14-arm64.zip` depuis les [releases](https://github.com/gringo1er-rgb/jellyh-macos/releases/latest) ou **à la racine de ce dépôt** (fichier Git LFS). Décompressez l’archive et glissez `JellyH.app` dans **Applications**.
2. Ouvrez JellyH. Si macOS indique qu’Apple ne peut pas vérifier l’app, fermez l’alerte.
3. Allez dans ** → Réglages Système → Confidentialité et sécurité → Sécurité**. Cliquez sur **Ouvrir quand même** et confirmez. Si le bouton n’apparaît pas, essayez de lancer JellyH de nouveau : l’option reste disponible environ une heure après la tentative.
4. Ajoutez l’adresse de votre serveur Jellyfin dans l’application.

L’application n’est pas notariée par Apple. L’exception ne vaut que pour JellyH : **ne désactivez pas Gatekeeper**. Si macOS indique que l’app est endommagée ou contient un logiciel malveillant, ne forcez pas son ouverture. Voir [l’aide Apple](https://support.apple.com/fr-fr/102445). Le fichier `SHA256SUMS.txt` permet de vérifier l’intégrité du ZIP.

## Reproduction

1. Télécharger le WGT non signé de [JellyH TV 0.4.15](https://github.com/gringo1er-rgb/jellyh-tv/releases/tag/v0.4.15) et vérifier `SHA256SUMS.txt`. Ce dépôt macOS contient l’adaptateur Electron et ses outils de construction, pas le client Samsung.
2. `python3 prepare_web.py /chemin/JellyH-TV-0.4.3-unsigned.wgt` génère les assets de bureau dans `app/assets`. Cette étape n’ajoute ni le shell Samsung ni son API native. Le script accepte aussi un arbre de sources JellyH TV avec `www/` déjà compilé.
3. Télécharger `electron-v45.7.0-darwin-arm64.zip` depuis Electron, et `rcodesign` depuis apple-platform-rs (0.29.0 vérifié). Avec Pillow, `unzip` et `zip` disponibles : `python3 package_macos.py /chemin/electron-v45.7.0-darwin-arm64.zip /chemin/rcodesign`. Le script vérifie le ZIP amont, assemble le bundle, signe en ad hoc et vérifie les empreintes des pages Mach-O, du manifeste et du sceau des ressources du programme et des helpers.
4. Test headless Linux du même renderer : `ELECTRON=/chemin/electron PLAYWRIGHT_MODULE=/chemin/playwright-core node tests/smoke.cjs`. Le test utilise un serveur Jellyfin simulé sur le réseau local et vérifie les gestes (trackpad simulé), les requêtes d’analyse, l’accueil et les fiches. Il ne valide ni le geste sur un trackpad physique, ni Gatekeeper, ni la lecture d’un film.

## Licences des composants

Les textes d’origine de [Jellyfin Web](LICENSE-jellyfin-web) et de la [base JellyH TV / jellyfin-tizen](LICENSE-jellyfin-tizen) sont conservés ici et dans le paquet macOS. Le paquet inclut aussi les notices d’Electron et de Chromium.
