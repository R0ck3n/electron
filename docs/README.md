# hello-admin : documentation

Petite application Electron écrite pour apprendre l'outil : une page de connexion
(`admin` / `admin`), puis une page « Bonjour admin vous êtes le meilleur ! ».
À terme, les identifiants sont vérifiés dans une base SQLite.

- [progression.md](progression.md) : ce qui est fait, où reprendre, ce qui reste.
- [exercices.md](exercices.md) : l'énoncé des exercices restants.
- [memo.md](memo.md) : les notions et conventions vues jusqu'ici.

## Installer sur un autre PC

Il faut Git et Node.js (version utilisée ici : 22.23).

```bash
git clone -c core.autocrlf=false https://github.com/R0ck3n/electron.git hello-admin
cd hello-admin
npm install
npm run dev
```

`core.autocrlf=false` garde les fins de ligne LF attendues par Prettier.

`node_modules` et `out` ne sont pas versionnés : `npm install` recrée le premier,
`npm run dev` ou `npm run build` le second.

## Commandes

| Commande            | Effet                                 |
| ------------------- | ------------------------------------- |
| `npm run dev`       | lance l'app avec rechargement à chaud |
| `npm run typecheck` | vérifie les types                     |
| `npm run lint`      | vérifie les règles ESLint et Prettier |
| `npm run format`    | remet le code en forme                |
| `npm run build:win` | fabrique l'installeur Windows         |

`console.log` dans `src/main` s'affiche dans le terminal. Dans `src/renderer`, il s'affiche
dans les DevTools de la fenêtre (F12).

## Reprendre avec Claude

Sur un autre PC, Claude n'a pas l'historique des échanges. Message à lui donner :

> Lis le dossier `docs/`. J'apprends Electron avec ce projet : c'est moi qui code, toi tu
> expliques, tu relis et tu vérifies. Tu ne modifies un fichier que si je le demande, sauf le
> CSS quand je te demande un style. Détaille mes erreurs. Regarde mon code et dis-moi où j'en
> suis dans `progression.md`.
