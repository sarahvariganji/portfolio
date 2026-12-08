# Sarah Variganji: Portfolio

A responsive dark-themed portfolio built with React, Vite, Tailwind CSS, and Lucide icons.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build
```

## Customise

Almost everything lives in **`src/data/content.js`**: name, tagline, email, links, about text, skills, projects, and achievements.

- **Email:** replace `your.email@example.com` (used by the contact link and form).
- **Resume:** replace `public/resume/Sarah_Variganji_Resume.pdf` with your PDF, keeping the same file name (or change `resumePath` in `content.js`).
- **Missing links:** project `github` / `demo` values set to `''` show a disabled "link needed" button. Add the URL to enable it.
- **Technologies for CivicConnect AI:** the `tech` list is empty until you add it.
- **Achievements:** replace the placeholder entries, or delete the ones you do not need.
- **Favicon:** edit `public/favicon.svg`. Page title and meta tags are in `index.html`.
- **Colours / fonts:** `tailwind.config.js`.

## Contact form

The form needs no backend. On submit it opens the visitor's email app with the message pre-filled, addressed to your email. For in-page delivery, connect a service such as Formspree or EmailJS later.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Go to vercel.com, choose **Add New → Project**, and import the repository.
3. Vercel detects Vite automatically (build command `npm run build`, output `dist`). Click **Deploy**.

## Deploy to GitHub Pages

1. Push to GitHub. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Add `.github/workflows/deploy.yml`:

```yaml
name: Deploy
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npm ci
      - run: npm run build
        env:
          VITE_BASE: /YOUR-REPO-NAME/
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment: { name: github-pages, url: "${{ steps.d.outputs.page_url }}" }
    steps:
      - id: d
        uses: actions/deploy-pages@v4
```

Replace `YOUR-REPO-NAME` with your repository name. (If the repo is `sarahvariganji.github.io`, use `/`.)
