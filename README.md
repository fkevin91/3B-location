# 3B Location — [3blocation.fr](https://3blocation.fr)

Site vitrine évolutif pour **3B Location** (Serres-Castet / Pau, 64) : location de véhicules industriels par grandes familles, devis sans friction via Formspree, déploiement statique Netlify.

## Stack

- **Nuxt 4** + TypeScript + Tailwind CSS
- Export statique : `npx nuxi generate` → `dist/` (symlink vers `.output/public`)
- **Formspree** : `NUXT_PUBLIC_FORMSPREE_ENDPOINT`
- **Netlify** : voir `netlify.toml`

## Démarrage local

```bash
cp .env.example .env
npm install
npm run dev
```

Build production :

```bash
npm run generate
npm run preview
```

---

## (a) Brancher Formspree → mail 3B Location

1. Créer un compte / formulaire sur [formspree.io](https://formspree.io).
2. Dans les réglages du formulaire, **router les soumissions** vers l’adresse mail officielle de 3B Location.
3. Copier l’endpoint (`https://formspree.io/f/xxxxxxxx`).
4. Localement : dans `.env`

   ```env
   NUXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
   NUXT_PUBLIC_SITE_URL=https://3blocation.fr
   ```

5. Sur **Netlify** → Site settings → Environment variables : ajouter les mêmes clés.
6. Redeploy. Les demandes du tiroir devis partent alors par email.

Sans endpoint, le formulaire affiche une erreur et propose un **mailto de secours** (discret).

Coordonnées affichées (tél., email) : `data/siteConfig.ts` — voir aussi `ELEMENTS-A-FOURNIR.md`.

---

## (b) Remplacer les visuels par les photos de parc réelles

Tout est centralisé :

| Fichier | Rôle |
|---------|------|
| `public/images/*` | Fichiers physiques |
| `data/siteConfig.ts` | Logo, hero, équipement |
| `data/fleetFamilies.ts` | Images des 3 familles |

**Méthode simple :** remplacer le fichier en gardant le **même nom** (ex. `famille-porteur.jpg`).

**Méthode souple :** changer le `src` dans `data/` sans renommer le composant.

`famille-tracteur.jpg` est aujourd’hui une copie du hero — à remplacer en priorité par une photo dédiée.

Consignes : pas de gros marquage mono-marque ; JPG/WebP ; alt déjà définis dans les data.

---

## (c) Évolutions futures

### Rubrique occasion / vente

- Flag prêt : `siteConfig.features.occasionEnabled` (`false` pour l’instant).
- Ajouter `app/pages/occasion/index.vue` + entrée nav dans `SiteHeader` lorsque le flag passe à `true`.
- Réutiliser le même tiroir devis avec une pré-sélection dédiée si besoin.

### Backend `server/api`

Le site est 100 % statique aujourd’hui. Pour un stock, CRM ou auth :

1. Ajouter `server/api/...` (Nitro) — Nuxt le détecte automatiquement.
2. Passer de `nuxi generate` à un target hybride / SSR si des routes dynamiques sont nécessaires.
3. Adapter `netlify.toml` (plugin Nuxt ou functions) en conséquence.

Les types `types/fleet.ts` et `types/quote.ts` restent la base du contrat de données.

---

## Architecture utile

```
app/components/layout/     SiteHeader, SiteFooter
app/components/sections/   Hero, Fleet, Rental, Reassurance, Quote
app/components/quotes/     QuoteForm, QuoteDrawer
app/composables/           useQuoteDrawer, useFormspreeQuote
data/                      Contenu métier + chemins images
types/                     Contrats TypeScript
public/images/             Assets client
ELEMENTS-A-FOURNIR.md      Checklist éléments manquants côté client
```

## Indépendance marque

Ne jamais mentionner Volvo Trucks ni Sas Arrouze. Positionnement : **indépendant**, parc en transition **multimarque**, zone Pau / Serres-Castet.
