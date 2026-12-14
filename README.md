# ui-shadcn : exercice d'entraînement React

Exercice en React + TypeScript, créé avec Vite et stylé avec Tailwind CSS.

## Lancer l'exercice

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:5173

## Partie 1 : affichage en direct avec `useState`

Un champ texte dont le contenu s'affiche en direct à sa droite.

- `useState` garde la valeur saisie.
- `onChange` met à jour cette valeur à chaque frappe.
- Le composant se réaffiche et montre le nouveau texte.

Le code de cette partie est conservé en commentaire dans `src/App.tsx`.

## Partie 2 : lecture du champ avec `useRef`

Un champ texte et un bouton **Click**. Au clic, le texte saisi s'affiche dans la console du navigateur (`F12`).

- `useRef` donne un accès direct à l'élément `input`.
- `inputRef.current?.value` lit la valeur au moment du clic.
- La saisie ne provoque pas de réaffichage du composant.

C'est la partie actuellement active dans `src/App.tsx`.

## Ce que j'ai retenu

`useState` sert quand la valeur doit être affichée et mise à jour à l'écran. `useRef` suffit quand on veut seulement lire la valeur à un moment précis.
