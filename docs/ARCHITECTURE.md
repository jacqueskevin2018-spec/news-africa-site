# Architecture NEWS AFRICA

## Base technique

- Next.js App Router
- Dossier `src`
- Tailwind CSS
- Alias `@/*`

## Domaines

- `training` : centre de formation
- `building-services` : services batiment
- `moodle` : integration et acces Moodle

## Structure preparee

```text
src/
  app/
    page.js
    (public)/
      a-propos/
      contact/
      formations/
      moodle/
      services-batiment/
  components/
    layout/
    ui/
  config/
  content/
  features/
    building-services/
    moodle/
    training/
  lib/
```

Les fichiers de contenu exportent des tableaux vides. Les vraies donnees peuvent etre ajoutees ensuite sans changer l'organisation des routes.
