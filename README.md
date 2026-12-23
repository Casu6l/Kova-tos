# Site officiel de KOVA

Site statique (HTML, CSS, JavaScript), sans build ni serveur.

## Publier avec GitHub Pages
1. Créez un dépôt GitHub (public avec un compte gratuit), par exemple `Kova-tos`.
2. **Add file → Upload files** : déposez le **contenu** de ce dossier, pour que `index.html` soit à la racine. Gardez les dossiers `css`, `js` et `assets`. Validez avec **Commit changes**.
3. **Settings → Pages** : *Source* = **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
4. Après une à deux minutes, le site est disponible sur `https://VOTRE-PSEUDO.github.io/kova/`.

Le fichier `.nojekyll` est facultatif ; il peut être masqué par votre explorateur de fichiers.

Dans le portail développeur Discord (General Information), renseignez :
- Terms of Service URL : `.../terms.html`
- Privacy Policy URL : `.../privacy.html`

## Tester en local
Ouvrez `index.html`, ou lancez `python3 -m http.server` dans le dossier.

## Modifier
- Textes : directement dans les fichiers `.html`. L'en-tête et le pied de page sont répétés dans les trois pages.
- Après une modification juridique, mettez à jour la date en tête du document (`<time>`).
- Couleurs : variables en haut de `css/style.css`.
- Logo : `assets/logo.webp` est le fichier fourni, inchangé. Le CSS masque seulement ses marges noires.

## Structure
    index.html  terms.html  privacy.html
    css/style.css   js/main.js
    assets/         logo, icônes, polices (Inter, licence OFL)
