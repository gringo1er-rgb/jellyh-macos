# JellyH pour macOS

Client Jellyfin indépendant pour **Mac Apple Silicon (M1 et suivants), macOS 13 ou ultérieur**, aligné sur les fonctionnalités de JellyH TV 0.4.3 : accueil à bandeau compact, fond anthracite en option, médiathèques et fiches, **distribution** sur les fiches (photo, nom, rôle), navigation **série → saisons → épisodes → fiche d’épisode**, et badge **lu / non lu interactif** qui lit et met à jour la valeur réelle du serveur. Le lecteur est celui de Jellyfin Web. Aucun serveur ni identifiant n’est préconfiguré. Pas de Chromecast.

## Nouveauté 0.2.2

- Films et épisodes vues apparaissent désormais « Vu » : le client lit le champ `UserData.Played` exposé par ce serveur (comme le client officiel), et non plus seulement `IsPlayed`.

## Nouveauté 0.2.1

- Badge lu / non lu des **séries et saisons** corrigé : il se base sur le nombre d’épisodes restants à voir (vraie information du serveur), le drapeau `IsPlayed` de Jellyfin n’étant jamais positionné sur une série.

## Nouveautés 0.2.0

- Distribution sur les fiches de films, saisons, séries et épisodes (photo de l’acteur, initiales à défaut).
- Depuis une série : la saison choisie ouvre la liste de ses épisodes ; un épisode choisit ouvre sa fiche (résumé, état lu / non lu, bouton de lecture, crédits) au lieu de lancer la lecture.
- Badge lu / non lu cliquable sur la fiche : marquer comme vu ou non vu appelle le serveur, et le badge reflète la valeur réelle du compte.

## Installation et premier lancement

1. Téléchargez `JellyH-macOS-0.2.2-arm64.zip` **à la racine de ce dépôt** (fichier Git LFS), décompressez l’archive et glissez `JellyH.app` dans **Applications**.
2. Ouvrez JellyH. Si macOS indique qu’Apple ne peut pas vérifier l’app, fermez l’alerte.
3. Allez dans ** → Réglages Système → Confidentialité et sécurité → Sécurité**. Cliquez sur **Ouvrir quand même** et confirmez. Si le bouton n’apparaît pas, essayez de lancer JellyH de nouveau : l’option reste disponible environ une heure après la tentative.
4. Ajoutez l’adresse de votre serveur Jellyfin dans l’application.

L’application n’est pas notariée par Apple. L’exception ne vaut que pour JellyH : **ne désactivez pas Gatekeeper**. Si macOS indique que l’app est endommagée ou contient un logiciel malveillant, ne forcez pas son ouverture. Voir [l’aide Apple](https://support.apple.com/fr-fr/102445). Le fichier `SHA256SUMS.txt` permet de vérifier l’intégrité du ZIP.

## Reproduction

1. Construire la [base Web de JellyH TV 0.3.9](https://github.com/gringo1er-rgb/jellyh-tv/tree/v0.3.9) selon son guide et conserver son `www/` compilé. Ce dépôt macOS contient l’adaptateur Electron et ses outils de construction, pas le client Samsung.
2. `python3 prepare_web.py /chemin/jellyh-tizen` génère les assets de bureau dans `app/assets`. Cette étape n’ajoute pas le shell Samsung ni son API native.
3. Télécharger `electron-v45.7.0-darwin-arm64.zip` depuis Electron, et `rcodesign` depuis apple-platform-rs (0.29.0 vérifié). Avec Pillow, `unzip` et `zip` disponibles : `python3 package_macos.py /chemin/electron-v45.7.0-darwin-arm64.zip /chemin/rcodesign`. Le script vérifie le ZIP amont, assemble le bundle, signe en ad hoc et vérifie les empreintes des pages Mach-O, du manifeste et du sceau des ressources du programme et des helpers.
4. Test headless Linux du même renderer : `ELECTRON=/chemin/electron PLAYWRIGHT_MODULE=/chemin/playwright-core node tests/smoke.cjs`. Le test utilise un serveur Jellyfin simulé, vérifie la connexion manuelle sur un vrai hôte HTTP LAN, le bandeau compact, le réglage de fond et l’ouverture d’une fiche. Il ne valide ni Gatekeeper, ni le lancement sur macOS, ni la lecture d’un film.

## Licences des composants

Les textes d’origine de [Jellyfin Web](LICENSE-jellyfin-web) et de la [base JellyH TV / jellyfin-tizen](LICENSE-jellyfin-tizen) sont conservés ici et dans le paquet macOS. Le paquet inclut aussi les notices d’Electron et de Chromium.
