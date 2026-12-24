# Progression

Mise à jour : 24/12/2026. Cocher les cases au fil de l'eau et committer avec le code.

## Fait

- [x] Exercice 1 : créer le projet avec electron-vite et repérer main, preload et renderer
- [x] Exercice 2 : nettoyer le modèle de départ, afficher un premier composant
- [x] Exercice 3a : composants `Title`, `Card`, `TextField`, `PassField`, `SubmitButton`,
      CSS Modules, traductions fr/en avec i18next
- [x] Exercice 3b : champs contrôlés, `handleSubmit`, modale d'erreur `TextModal` avec variantes
- [x] Exercice 3c : `LoginPage`, `HomePage`, composant `Button`, `App` choisit la page selon
      l'utilisateur connecté, déconnexion

## En cours : exercice 4

La vérification des identifiants passe dans le main, via IPC. L'énoncé est dans
[exercices.md](exercices.md#exercice-4--la-vérification-passe-dans-le-main-ipc).

- [x] Étape 1 : le contrat `src/shared/api.ts`
- [x] Étape 2 : le main répond (`src/main/auth.ts`)
- [x] Étape 3 : le preload expose l'API
- [ ] Étape 4 : le renderer appelle l'API

### Reprendre ici

Le main répond sur `auth:login`, `auth:current-user` et `auth:logout`, et `window.api` donne accès
à ces trois méthodes. Le formulaire ne s'en sert pas encore : `LoginForm` compare toujours les
champs à `admin` lui-même. C'est l'objet de l'étape 4.

Pour essayer l'API, lancer `npm run dev` et taper dans la console (F12) :
`await window.api.login('admin', 'admin')`.

## À venir

- [ ] Exercice 5 : stocker les utilisateurs dans SQLite
- [ ] Exercice 6 : finitions et installeur
- [ ] Bonus

## Petites finitions en attente

- [ ] `handleSubmit` : `React.ChangeEvent` à remplacer par `React.SubmitEvent<HTMLFormElement>`
- [ ] `TextModal` : renommer la prop `handleClick` en `onClose`, et `handlemodal` en
      `handleCloseModal` dans `LoginForm`
- [ ] `LoginForm` : `useState<string | null>(null)` pour `error`
- [ ] `LoginForm` : retirer les placeholders qui répètent les labels
- [ ] `en.json` : majuscules à « password », « login » et « submit »
- [ ] `i18n.ts` : ajouter `export default i18n`, utile pour changer de langue
- [ ] `Button` : ajouter `type="button"`, pour ne pas envoyer un formulaire qui le contiendrait
- [ ] `preload/index.ts` : importer `ipcRenderer` depuis `electron`, avec `contextBridge`
- [ ] `preload/index.d.ts` : importer `Api` depuis `../shared/api`, comme dans `index.ts`
- [ ] Pendant l'étape 4, `HomePage` : `onLogout: () => void`, et `onLogout={() => setUser('')}`
      dans `App`
