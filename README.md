# Gayatri Public School, Chhainsa

A Next.js App Router website for families exploring Nursery to Class VIII. It includes admissions, school information and disclosure, a Hindi leadership message, a gallery, and parent resources.

## Run locally

Use Node.js 24 LTS and pnpm. From the project folder:

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. Check and build the project with:

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

## Deploy after school approval

Import this repository as a Next.js project in Vercel. Use the default Next.js build settings and keep `pnpm-lock.yaml` in the repository. Set `SITE_URL` to the approved HTTPS origin in the production environment, then deploy. This enables canonical URLs, Open Graph image URLs, sitemap entries and crawler access. For private previews, leave `SITE_URL` unset and use the hosting provider’s deployment protection when access must be restricted. The local form works without API credentials.

## Edit school content

- Edit contact details, classes, navigation, working hours, location links, and verified school identifiers in `src/data/school.ts`. Confirm the pending board and recognition fields before changing their verification flags.
- Edit the full principal’s message in `src/data/principal.ts`. Keep message paragraphs in order.
- Add or replace images in `public/images` and update paths in `src/data/images.ts`. The supplied original logo is retained at `public/images/brand/school-logo.png`. The live crest is the transparent WebP version. Regenerate `src/app/icon.png` when replacing the logo.
- Replace the portrait in `public/images/leadership` and update `images.portrait` if the filename changes. Hero images are selected in `heroImages`. Add gallery records with titles, categories, descriptive alt text, and publication flags. Use the illustrative flag for any image whose subject has not been confirmed.
- For a new PDF, place the school-approved file in a subfolder under `public/documents`. Set the document path in `src/data/documents.ts`, mark it published, and enter applicable dates only when supplied. The public folder serves files directly, so keep confidential or unapproved PDFs outside it.
- Update notices, faculty and facilities in `src/data/documents.ts`. Enter confirmed details, then set the relevant published flag.
- The admission form builds a draft addressed to the school. If an approved secure backend is added later, use a server-side handler with input validation, rate limiting, secret environment variables and a school-approved data retention policy.

See [CONTENT_REQUIRED.md](CONTENT_REQUIRED.md) for the school’s outstanding content and verification items.
