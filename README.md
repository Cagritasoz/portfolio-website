# portfolio-website
My portfolio website showing off my great achievements that all of humanity should witness and cherish (not really)

## Running it

```
npm install
npm run dev      # local site with live reload, http://localhost:5173
npm run build    # production build into dist/
```

## Where things are

- `src/data/content.ts`: all text (intro, projects, education, links)
- `src/data/stack.ts`: the tech stack and its logos
- `src/index.css`: colours for both themes (top of the file) and animations
- `src/sections/`: one file per section of the page

To update the CV, replace `public/Cagri_Tasoz_CV.pdf` and run `npm run cv` to
refresh the preview image.
