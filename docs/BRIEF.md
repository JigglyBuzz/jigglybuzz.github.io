# JigglyBuzz : dossier de reprise

**Le site est déjà construit.** Tu n'as ni à le recréer, ni à refaire sa direction artistique (DA). Gabin, le propriétaire, va te demander des modifications précises : fais celles-là, et rien d'autre. Gabin n'est pas développeur : parle en français simple, avec des étapes courtes quand il faut agir de son côté.

## 1. Où on en est

- **Le code** : dépôt GitHub `JigglyBuzz/jigglybuzz.github.io`, branche `main`. Tout est dedans : tu n'as besoin d'aucun dossier de l'ordinateur de Gabin.
- **L'ancien site** (PartyBuzz) reste en ligne sur https://blindbuzz.github.io/, dans un autre dépôt (`BlindBuzz/blindbuzz.github.io`). N'y touche pas : les diaporamas Ouizz s'en servent encore.
- **Le nouveau site** est en ligne sur https://jigglybuzz.github.io/ depuis le 26/12/2026. **Chaque changement de la branche `main` se met en ligne tout seul en quelques minutes** : travaille sur une branche à toi et fais une « pull request », ou demande l'accord de Gabin avant d'envoyer sur `main`.
- **Fait** : toute la DA, sur tous les jeux et toutes les pages (accueil, réglages, parties, téléphones, fins de partie, banque, télécommande, écrans affichés dans Ouizz).
- **Pas fait** : Ouizz et la redirection de l'ancienne adresse (partie 8, pas pour toi).

Le site propose neuf jeux de soirée, avec un **grand écran** (PC ou télé) et un **téléphone par joueur** (QR code). Technique : Vite, React 19, TypeScript, Vitest. **Lis d'abord `CLAUDE.md`**, à la racine : c'est la référence du projet.

## 2. Voir le site

```
npm ci
npm run demo
npm run dev
```

Puis ouvre http://localhost:5230/#/host.

**Ce qui n'est pas sur GitHub, et c'est voulu** : les musiques, les images et les questions des jeux sont privées. `npm run demo` fabrique une petite banque de quelques mélodies, suffisante pour voir l'accueil, les téléphones et une partie de BlindBuzz. Les jeux qui ont besoin de questions privées ne se lancent complètement que sur l'ordinateur de Gabin. Ne demande pas ces fichiers et ne crée pas de copie publique.

Si tu ne peux pas lancer le site, modifie le code, puis dis à Gabin ce que tu n'as pas pu vérifier : la vérification se fera sur son ordinateur.

À quoi ça ressemble : `docs/accueil.png`, `docs/jeu.png`, `docs/telephone.png`.

## 3. Pour changer quelque chose

| Pour changer | Touche seulement à |
|---|---|
| Une couleur, partout | `src/styles.css`, bloc `:root` tout en haut |
| Les polices | `src/main.tsx` (les imports) et `--font`, `--title` dans `:root` |
| La mascotte | `src/components/Mascotte.tsx` : tout le dessin est là, et nulle part ailleurs |
| Les rideaux, la scène, le projecteur | `src/components/Cabaret.tsx` (contenu), `src/cabaret.css` (aspect) |
| L'affiche en haut de la page d'un jeu | `Affiche` dans `src/components/Cabaret.tsx` ; la phrase est dans la page du jeu (`src/jeux/`, `src/pages/Quizz.tsx`, `src/pages/Apero.tsx`) |
| L'humeur de la mascotte sur l'affiche d'un jeu | `HUMEURS` dans `src/components/Cabaret.tsx` |
| Les icônes des jeux, des mini-jeux d'ApéroBuzz et des épreuves de QuizzBuzz | `src/components/Cabaret.tsx`, liste `TRACES` (un nouveau jeu doit y avoir son icône) |
| Les teintes des cartes d'ApéroBuzz | `--t-rose`, `--t-bleu`, etc. dans `:root` |
| Les couleurs de la carte de GéoBuzz | `--mer`, `--terre`, `--frontiere` dans `:root` |
| Les couleurs des thèmes de musique | `colors` dans `src/themes.ts` (fondues dans le violet par `.theme-card`, `cabaret.css`) |
| Les noms et l'ordre des onglets | `src/components/AppSwitch.tsx`, liste `JEUX` |
| Les phrases de l'accueil | `src/pages/Library.tsx`, balise `<Scene titre=…>` |
| Le buzzer | `src/cabaret.css`, partie « le buzzer du téléphone » |
| L'écran quand quelqu'un buzze | `src/cabaret.css`, partie « le buzz sur le grand écran » |
| Le décor d'une partie, les cartons, le podium, les téléphones, les options | `src/cabaret.css` : une partie titrée pour chacun |
| L'icône de l'onglet du navigateur | `public/icon.svg` |
| Le nom du site | cherche `JigglyBuzz` et `Jiggly<b>Buzz</b>` dans `src/` et `index.html` |

`cabaret.css` est chargé après `styles.css` : en cas de conflit, c'est lui qui gagne.

### La mascotte dans le code

`<Mascotte humeur="chante" noeud className="…" />` : c'est la seule porte d'entrée. Garde le nom du composant, ses huit humeurs et le cadre `viewBox="0 0 325 300"`, et tous les écrans suivront sans autre changement. La taille se règle en CSS, sur la classe donnée.

| Humeur | Où elle apparaît |
|---|---|
| `chante` | Accueil, affiches des jeux, salle d'attente, sous le buzzer, page du code |
| `victoire` | Bonne réponse (grand écran et téléphone), podiums : elle saute de joie |
| `stress` | Les 5 dernières secondes d'un chrono, à côté de lui (`ChronoLoula`) et sous le buzzer |
| `decu` | Personne n'a trouvé, ou réponse ratée sur son téléphone |
| `surprise` | Quand quelqu'un buzze |
| `boude` | Joueur bloqué après une mauvaise réponse, page introuvable ou code faux |
| `dort` | Partie en pause, grand écran absent |
| `bulle` | Affiche de PopBuzz |

**Accessoires** : `objet="crayon"` remplace le micro (humeurs `chante` et `victoire` seulement). Quel jeu a quel objet : `OBJETS` dans `src/components/Cabaret.tsx` (TimeBuzz réveil, « Avant ou après » sablier, QuizzBuzz ampoule, BluffBuzz masque, DrawBuzz crayon, MimeBuzz béret et gants, GéoBuzz globe, ApéroBuzz verre). Le dessin des objets : `Accessoire` dans `Mascotte.tsx`, la main est au point 0, 0.

**Entrée en scène** : à l'accueil elle arrive des coulisses quand les rideaux s'ouvrent (`m-entree`), et au lancement d'une partie elle entre, salue et repart en 3 secondes (`Salut` dans `Cabaret.tsx`).

L'icône du navigateur (`public/icon.svg`) est un dessin à part : si la mascotte change, pense à la changer aussi.

Le dessin actuel a été fourni par Gabin le 26/12/2026 (l'ancienne mascotte, Loula, reste dans l'historique git). Ses animations sont à la fin de `src/cabaret.css`. Elle ne doit jamais cacher une réponse, un chrono ou un bouton. Sur les petits téléphones, elle disparaît pour laisser la place au buzzer.

## 4. La DA, à respecter

« Cabaret de minuit », rose et bleu clair : une scène la nuit, drôle mais pas enfantine, pour des adultes en soirée. **Version sombre uniquement.**

- Bleu clair `#a5e2fa` : logo, bouton principal, choix actif, avec du texte foncé `#2b1650` dessus. Jamais de texte blanc sur ce bleu.
- Rose : le buzzer, les rideaux, les filets. Fond violet nuit `#1d1440`, cartes `#2b1a56`.
- Un vert et un rouge nets pour « bonne » et « mauvaise réponse », bien distincts du rose.
- **Limelight** pour le logo et les grands titres (jamais sous 28 px environ), **Outfit** pour le reste. Les deux sont libres et installées dans le projet.
- Boutons en pilule, cartes à coins de 22 px, icônes au trait dans les onglets.
- Les textes se lisent de loin sur une télé. Le réglage « réduire les animations » (`prefers-reduced-motion`) est respecté.

## 5. Ta façon de travailler

- Une demande visuelle ne doit changer ni les règles, ni les points, ni la synchronisation des téléphones.
- Regarde le résultat sur grand écran et sur téléphone (375 px de large).
- Enregistre ton travail dans le dépôt (« pull request »), puis dis à Gabin en quelques lignes ce que tu as changé et ce que tu n'as pas pu vérifier.

## 6. À ne jamais casser

- **Les diaporamas Ouizz déjà faits.** Ouizz, l'autre site de Gabin, affiche ces jeux dans un cadre. Ne renomme pas `app: 'blindbuzz'` dans les messages, le type de diapo `blindbuzz`, ni les réglages lus par `src/integre/protocole.ts`.
- **Les noms internes « buzzik »** : clés `buzzik.*` du navigateur, espace de stockage, fonction `buzzik-bank`, canal temps réel.
- **Le contenu privé.** Musiques, pochettes, questions et textes des jeux (`public/bank`, `.tmp`) ne vont jamais dans le dépôt ni sur le site public. Le déploiement échoue exprès si `dist/bank` existe.
- **Les codes d'accès.** Ne les affiche pas, ne les écris nulle part, ne les demande pas dans une conversation. Gabin les tape lui-même.
- N'appelle aucun fichier `analyse.js` ou `analytics` : les bloqueurs de publicité les suppriment.

## 7. Tester

```
npm ci
npx tsc --noEmit
npm test
npm run build
npm run dev
```

Les tests ci-dessous jouent de vraies parties. Ils ont besoin de Microsoft Edge sous Windows, de la banque privée et du serveur sur le port 5230 : ils se lancent donc sur l'ordinateur de Gabin.

```
node tests/e2e.mjs --only=buzzer
node tests/e2e-soiree.mjs
node tests/e2e-quizz.mjs --partie=suite
node tests/e2e-jeux.mjs --only=pop
node tests/e2e-apero.mjs
```

Dans le projet `Ouizz` (dépôt à part), avec les deux serveurs lancés : `node tests/blindbuzz-e2e.mjs --only=blind`, puis `pop` et `apero`.

Certains robots cliquent sur des textes ou des classes CSS (`.app-tab`, `.stage-top .logo`, `.salle-bar`) : garde-les, ou adapte les tests. Regarde aussi chaque écran à l'œil, sur téléphone (375 px de large) et sur grand écran.

## 8. Mettre en ligne

**Cette partie ne te concerne pas** : elle se fait depuis l'ordinateur de Gabin. Fait le 26/12/2026 : adresse ajoutée à `ORIGINS` de `supabase/functions/buzzik-bank/index.ts`, actions GitHub et GitHub Pages activées. Reste à faire, avec l'accord de Gabin :

1. **Ouizz** : change l'adresse dans `bbUrl()` (`src/blindbuzz.ts` du projet Ouizz), publie, puis rouvre un ancien diaporama pour vérifier.
2. En dernier, remplace le site de l'ancienne adresse par une page de redirection. Le modèle est `tools/ancienne-adresse/index.html` : il emporte les blind tests et les réglages du navigateur, relus par `src/migrate.ts`. Mets aussi à jour celle du dépôt `Gab1point0/buzzik`.

**Ne supprime et ne renomme pas l'organisation BlindBuzz** : l'ancienne adresse s'arrêterait net.

Préviens Gabin : Ouizz redemandera sans doute le code une fois sur chaque ordinateur.

## 9. C'est fini quand

- ce que Gabin a demandé est fait, et rien d'autre n'a bougé ;
- `npx tsc --noEmit`, `npm test` et `npm run build` passent, et Gabin sait ce qui reste à vérifier sur son ordinateur ;
- si le site est mis en ligne : un ancien diaporama Ouizz se joue jusqu'au bout, `/bank/bank.json` répond 404 sur le site public, et `CLAUDE.md` donne la nouvelle adresse.
