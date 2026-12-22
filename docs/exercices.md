# Exercices restants

Chaque exercice se termine par `npm run typecheck` et `npm run lint` sans erreur, puis un commit.

## Exercice 3c : de la connexion à la page d'accueil

Objectif : `admin` / `admin` remplace le formulaire par « Bonjour admin vous êtes le
meilleur ! ». Un bouton Déconnexion ramène au formulaire.

Un composant est une brique réutilisable sans décision. Une page est un écran complet qui
assemble des composants. Les pages vont dans `src/renderer/src/pages/`.

### Étape 1 : LoginForm prévient son parent

- Ajouter la prop `onLogin: (username: string) => void`.
- Dans `handleSubmit`, appeler `onLogin` avec le nom de l'utilisateur quand la connexion réussit.

### Étape 2 : LoginPage

- Créer `pages/LoginPage/LoginPage.tsx`.
- Y déplacer la `section`, la `Card`, le `Title` et le `LoginForm` qui sont dans `App`.
- `LoginPage` reçoit `onLogin` et le transmet à `LoginForm`.

### Étape 3 : HomePage et Button

- Créer `components/Button/Button.tsx` : props `text` et `onClick`, avec `type="button"`.
  Son CSS reprend celui de `SubmitButton`.
- Créer `pages/HomePage/HomePage.tsx` : props `username: string` et `onLogout: () => void`.
- Ajouter les textes dans `fr.json` et `en.json`. Une variable s'écrit entre doubles accolades :

```json
"home": {
  "welcome": "Bonjour {{name}} vous êtes le meilleur !",
  "logout": "Déconnexion"
}
```

- Afficher le message avec `t('home.welcome', { name: username })`.

### Étape 4 : App choisit la page

- Un state `user` de type `string | null`, à `null` au départ.
- `handleLogin(username: string)` le remplit, `handleLogout()` le remet à `null`.
- Dans le `<main>`, un ternaire affiche `HomePage` si `user` existe, sinon `LoginPage`.

### Vérifier

- Un mauvais mot de passe affiche la modale.
- `admin` / `admin` affiche la page d'accueil, sans modale.
- Déconnexion ramène à un formulaire vide. React supprime le state de `LoginForm` quand il
  disparaît de l'écran.

## Exercice 4 : la vérification passe dans le main (IPC)

Objectif : le renderer n'a plus le mot de passe dans son code. Il demande au main, qui répond
oui ou non.

```
LoginForm  ->  window.api.login()  ->  ipcRenderer.invoke  ->  ipcMain.handle
(renderer)     (exposé par le preload)                         (main)
```

`invoke` et `handle` vont ensemble : le renderer pose une question et reçoit la réponse sous
forme de promesse. C'est proche d'un appel `fetch` vers un script PHP.

### Étape 1 : le contrat

Créer `src/shared/api.ts` avec une interface `Api` :

- `login(username: string, password: string): Promise<string | null>` renvoie le nom de
  l'utilisateur, ou `null` si les identifiants sont faux ;
- `getCurrentUser(): Promise<string | null>` ;
- `logout(): Promise<void>`.

Ajouter `src/shared/**/*` aux `include` de `tsconfig.node.json` et de `tsconfig.web.json`.

### Étape 2 : le main répond

- Créer `src/main/auth.ts` avec une fonction `registerAuthHandlers()`.
- Y déclarer `ipcMain.handle('auth:login', ...)`, `'auth:current-user'` et `'auth:logout'`.
- Garder l'utilisateur connecté dans une variable du main.
- Appeler `registerAuthHandlers()` dans `app.whenReady()`, avant `createWindow()`.
- Vérifier que les valeurs reçues sont bien des chaînes : le main ne fait pas confiance au
  renderer, comme un serveur ne fait pas confiance au navigateur.

### Étape 3 : le preload expose l'API

- Remplir l'objet `api` : chaque méthode appelle `ipcRenderer.invoke` sur son canal.
- Dans `index.d.ts`, remplacer `api: unknown` par `api: Api`.
- Retirer `window.electron`, qui donne au renderer un accès à `ipcRenderer` sur tous les canaux.

### Étape 4 : le renderer appelle l'API

- `handleSubmit` devient `async` et attend `window.api.login(username, password)`.
- La comparaison avec `'admin'` disparaît de `LoginForm`.
- `handleLogout` dans `App` appelle aussi `window.api.logout()`.
- Au démarrage, `App` lit `getCurrentUser()` dans un `useEffect`.

### Vérifier

- Chercher `'admin'` dans `src/renderer` ne donne aucun résultat.
- Se connecter puis faire Ctrl+R : on reste connecté, parce que l'utilisateur est gardé dans le
  main.

## Exercice 5 : SQLite

Objectif : les utilisateurs sont dans une base, avec un mot de passe haché.

### Étape 1 : installer

```bash
npm install better-sqlite3
npm install -D @types/better-sqlite3
```

`better-sqlite3` contient du code natif, à compiler pour la version de Node embarquée dans
Electron. Le script `postinstall` s'en charge. En cas d'erreur de version de module
(`NODE_MODULE_VERSION`), lancer `npx electron-builder install-app-deps`.

### Étape 2 : ouvrir la base

- Créer `src/main/db.ts` avec une fonction `initDb()`.
- Placer le fichier dans `app.getPath('userData')`. Le dossier de l'application installée n'est
  pas prévu pour y écrire des données.
- Créer la table `users` si elle n'existe pas : `id`, `username` unique, `password_hash`, `salt`.

### Étape 3 : hacher le mot de passe

Avec le module `node:crypto` :

- `randomBytes(16)` pour le sel, différent pour chaque utilisateur ;
- `scryptSync(password, salt, 64)` pour le hash ;
- `timingSafeEqual` pour comparer deux hashs.

C'est ce que `password_hash` et `password_verify` font en PHP.

### Étape 4 : brancher

- `initDb()` crée l'utilisateur `admin` si la table est vide.
- `checkLogin(username, password)` cherche l'utilisateur avec une requête préparée
  (`WHERE username = ?`), puis compare les hashs.
- `auth:login` appelle `checkLogin`. Le preload et le renderer ne changent pas.

### Vérifier

- `admin` / `admin` fonctionne après un redémarrage complet de l'app.
- Le fichier de la base, ouvert avec DB Browser for SQLite, ne contient aucun mot de passe lisible.
- Saisir `' OR 1=1 --` comme identifiant affiche la modale.

## Exercice 6 : finitions

- Traiter la liste « Petites finitions en attente » de [progression.md](progression.md).
- Mettre un titre de fenêtre et une icône.
- Renseigner `appId` et `productName` dans `electron-builder.yml`, puis lancer
  `npm run build:win` et installer l'app obtenue dans `dist/`.

## Bonus

- Une page d'inscription.
- Le choix de la langue, enregistré dans une table `settings`.
- Fermer la modale avec Échap, ou la refaire avec l'élément HTML `<dialog>`.
