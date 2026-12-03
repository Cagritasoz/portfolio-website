// Renders page 1 of the CV to a PNG for the preview on the site.
// Run `npm run cv` after replacing public/Cagri_Tasoz_CV.pdf.
import { writeFile } from 'node:fs/promises'
import { pdf } from 'pdf-to-img'

const pages = await pdf('public/Cagri_Tasoz_CV.pdf', { scale: 2 })
await writeFile('public/cv-preview.png', await pages.getPage(1))
console.log('Updated public/cv-preview.png')
