# Progression

Mise à jour : 22/12/2026. Cocher les cases au fil de l'eau et committer avec le code.

## Fait

- [x] Exercice 1 : créer le projet avec electron-vite et repérer main, preload et renderer
- [x] Exercice 2 : nettoyer le modèle de départ, afficher un premier composant
- [x] Exercice 3a : composants `Title`, `Card`, `TextField`, `PassField`, `SubmitButton`,
      CSS Modules, traductions fr/en avec i18next
- [x] Exercice 3b : champs contrôlés, `handleSubmit`, modale d'erreur `TextModal` avec variantes

## En cours : exercice 3c

L'énoncé est dans [exercices.md](exercices.md#exercice-3c--de-la-connexion-à-la-page-daccueil).

- [ ] Étape 1 : prop `onLogin` dans `LoginForm` (commencée)
- [ ] Étape 2 : `LoginPage`
- [ ] Étape 3 : `HomePage` et composant `Button`
- [ ] Étape 4 : `App` choisit la page

### Reprendre ici

L'étape 1 est à moitié écrite et `npm run typecheck` échoue. Dans
`src/renderer/src/components/LoginForm/LoginForm.tsx` :

1. le type `LoginFormProps` n'a pas son accolade ouvrante après le `=` ;
2. `onLogin({username})` envoie un objet, alors que la prop attend une chaîne ;
3. après une connexion réussie, la fonction continue jusqu'à `setError('error.badlogin')`.
   Il manque un `return` ou un `else`.

`App` n'envoie pas encore `onLogin` à `LoginForm`. TypeScript le signalera une fois ces trois
points corrigés, et les étapes 2 et 4 règlent cette erreur.

## À venir

- [ ] Exercice 4 : vérifier les identifiants dans le main, via IPC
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
- [ ] `package.json` : `"dev": "electron-vite dev --watch"`, pour relancer l'app quand le main
      ou le preload change (nécessaire à partir de l'exercice 4)
