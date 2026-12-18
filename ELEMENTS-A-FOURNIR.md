# Éléments à fournir plus tard (client / Kevin)

Liste de tout ce qui manque ou est encore en placeholder.  
Dès que tu as un élément, indique-le : on le branche dans `data/siteConfig.ts`, `.env` ou `public/images/`.

---

## Contact & légal (prioritaire)

| Élément | Où ça va | Statut actuel |
|--------|----------|---------------|
| **Numéro de téléphone réel** (affichage + lien `tel:`) | `data/siteConfig.ts` → `contact.phoneDisplay` / `phoneHref` | Placeholder `05 XX XX XX XX` |
| **Email officiel** (devis + mailto de secours) | `siteConfig.contact.email` | Placeholder `contact@3blocation.fr` |
| **Adresse postale complète** (SIRET / mentions légales) | Footer + éventuelle page légale | Ligne courte Serres-Castet (64) |
| **Raison sociale / forme juridique** (SARL, etc.) | Footer légal | `3B Location` générique |
| **SIRET / RCS / capital** | Mentions légales | Non renseigné |
| **Horaires d’ouverture** (optionnel) | Header / contact | Non prévu pour l’instant |

---

## Formspree & Netlify

| Élément | Où ça va | Statut actuel |
|--------|----------|---------------|
| **Endpoint Formspree** (`https://formspree.io/f/xxxx`) | `.env` + Netlify → `NUXT_PUBLIC_FORMSPREE_ENDPOINT` | Vide (voir `.env.example`) |
| **Adresse mail de réception** des devis (dans le dashboard Formspree) | Config Formspree (pas le code) | À brancher vers le mail 3B Location |
| **Compte Netlify** + domaine `3blocation.fr` | Déploiement | Non configuré ici |

---

## Visuels parc (remplacement des images actuelles)

Les fichiers dans `public/images/` sont des visuels métiers fournis.  
Pour coller au parc réel, remplacer **fichier du même nom** (ou mettre à jour le chemin dans `data/`) :

| Fichier | Usage | Note |
|---------|--------|------|
| `logo-3b-location.svg` / `.png` | Header, footer, OG | Logo actuel OK ; SVG vectoriel + PNG client |
| `hero-tracteur.jpg` | Hero plein écran | Remplacer par photo parc / route réelle si besoin |
| `famille-tracteur.jpg` | Carte « Tracteurs » | Aujourd’hui = copie du hero — **photo dédiée souhaitable** |
| `famille-porteur.jpg` | Carte « Porteurs » | Remplacer par porteur du parc |
| `famille-semi.jpg` | Carte « Semi-remorques » | Remplacer par semi du parc |
| `equipement-hayon.jpg` | Hayon / hydraulique | Remplacer si photo atelier/parc dispo |

**Consignes photos :** pas de gros marquage mono-marque ; fond / cadrage professionnels ; formats JPG ou WebP recommandés.

---

## Contenu métier (optionnel / plus tard)

| Élément | Usage |
|--------|--------|
| Phrases d’accroche validées (ton commercial) | Hero + sections |
| Liste d’équipements complémentaires | Formulaire devis |
| Témoignages clients / logos partenaires | Bloc confiance |
| CGV / conditions de location (PDF ou page) | Lien footer |
| Politique de confidentialité (RGPD) | Obligatoire si formulaire en prod |
| Photos « coulisses » / équipe (réassurance familiale) | Section réassurance |

---

## Évolutions futures (architecture déjà prévue)

| Élément | Quand |
|--------|--------|
| Rubrique **occasion / vente** | Activer `features.occasionEnabled` + pages |
| Backend `server/api` (stock, CRM…) | Après le vitrine statique |
| Compteur exact du parc si ≠ 111 | `siteConfig.fleet.vehicleCount` |

---

*Fichier de suivi projet — à cocher / mettre à jour au fur et à mesure.*
