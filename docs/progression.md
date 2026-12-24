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
- [x] Exercice 4 : contrat `Api` partagé, vérification des identifiants dans le main, preload
      limité à trois méthodes, connexion conservée après un rechargement de la page

## En cours : exercice 5

Les utilisateurs passent dans une base SQLite, avec un mot de passe haché. L'énoncé est dans
[exercices.md](exercices.md#exercice-5--sqlite).

- [ ] Étape 1 : installer `better-sqlite3`
- [ ] Étape 2 : ouvrir la base (`src/main/db.ts`)
- [ ] Étape 3 : hacher le mot de passe
- [ ] Étape 4 : brancher `checkLogin` sur `auth:login`

### Reprendre ici

Le formulaire appelle `window.api.login`, et c'est `src/main/auth.ts` qui compare les
identifiants à `admin` / `admin`, écrits en clair. La connexion survit à Ctrl+R, mais pas à la
fermeture de l'app. Le typecheck et le lint passent.

Commencer par l'étape 1 de l'exercice 5.

## À venir

- [ ] Exercice 6 : finitions et installeur
- [ ] Bonus

## Petites finitions en attente

- [ ] `TextModal` : renommer la prop `handleClick` en `onClose`, et `handlemodal` en
      `handleCloseModal` dans `LoginForm`
- [ ] `LoginForm` : `useState<string | null>(null)` pour `error`
- [ ] `LoginForm` : retirer les placeholders qui répètent les labels
- [ ] `en.json` : majuscules à « password », « login » et « submit »
- [ ] `i18n.ts` : ajouter `export default i18n`, utile pour changer de langue
- [ ] `Button` : ajouter `type="button"`, pour ne pas envoyer un formulaire qui le contiendrait
- [ ] `preload/index.ts` : importer `ipcRenderer` depuis `electron`, avec `contextBridge`
- [ ] `preload/index.d.ts` : importer `Api` depuis `../shared/api`, comme dans `index.ts`
