# Mémo

## Les trois parties d'une app Electron

| Dossier        | Tourne dans    | Rôle                                                 |
| -------------- | -------------- | ---------------------------------------------------- |
| `src/main`     | Node.js        | ouvre les fenêtres, accède aux fichiers et à la base |
| `src/preload`  | entre les deux | expose au renderer une liste choisie de fonctions    |
| `src/renderer` | Chromium       | l'interface React                                    |

Un import `node:...`, `fs` ou `path` n'a pas sa place dans le renderer. L'éditeur en ajoute
parfois tout seul.

Les valeurs d'un `.env` sont copiées dans le code au moment du build. On n'y met pas de secret,
et ce n'est pas l'endroit pour des réglages modifiables par l'utilisateur.

## React

- Un hook (`useState`, `useTranslation`) s'appelle en haut d'un composant, jamais en dehors ni
  dans un `if`.
- `setX(...)` prépare le rendu suivant. Juste après l'appel, `x` a encore son ancienne valeur.
- Le state vit dans le composant qui en a besoin. Les enfants reçoivent la valeur et une
  fonction pour prévenir le parent.
- On donne une fonction sans l'appeler : `onSubmit={handleSubmit}`. S'il faut lui passer une
  valeur : `onClose={() => setError('')}`.
- Un attribut qui vaut `undefined` n'est pas écrit dans le HTML, donc pas besoin de condition.
- `a && b` renvoie `b` si `a` est vrai, sinon `a`. Avec un nombre, écrire `count > 0 && ...`,
  sinon React affiche `0`.
- En JSX : `className` pour `class`, `htmlFor` pour `for`.

## Conventions du projet

- Code en anglais, textes affichés dans `langs/fr.json` et `langs/en.json`.
- Un dossier par composant, avec son `.tsx` et son `.module.css`.
- Classes CSS en camelCase, pour écrire `styles.buttonSubmit`.
- Un composant porte le nom de ce qu'il est (`Card`), sans référence à l'endroit où il sert.
- Une prop qui reçoit une fonction s'appelle `on...`, la fonction du parent `handle...`.
- Pour une liste fermée de valeurs, une union : `'error' | 'warning' | 'info'`.
- Les couleurs et arrondis communs sont des variables dans `style/main.css`.

## Quand ça ne marche pas

- Corriger d'abord les erreurs de syntaxe : TypeScript n'affiche les erreurs de types qu'ensuite.
- `Unexpected token` dans du JSX : chercher une balise non fermée juste avant.
- Style ignoré alors que le fichier est bon : Ctrl+R, puis réenregistrer le fichier, puis
  relancer `npm run dev`.
