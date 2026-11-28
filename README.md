# ufaqkhan.github.io

Personal academic homepage of Ufaq Khan. Plain HTML/CSS/JS with no build step, served by GitHub Pages.

## Deploy (already done; for reference)

1. On GitHub (account `Ufaqkhan`), create a **public** repository named exactly `Ufaqkhan.github.io`. Leave it empty, with no README.
2. From this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Personal homepage"
   git remote add origin https://github.com/Ufaqkhan/Ufaqkhan.github.io.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set Source to **Deploy from a branch**, then choose `main` and `/ (root)`.
4. After about a minute the site is live at **https://ufaqkhan.github.io/**.

The existing project pages (`/MedCache-Website/`, `/DCRM-Website/`, `/MedObvious-Website/`, `/MVC-Demo/`) keep working under the same domain.

## Updating content

| What | Where |
|---|---|
| News items | `assets/js/data.js` → `NEWS` (newest first) |
| Papers, links, `featured` flag (large card vs. one line), summaries | `assets/js/data.js` → `PUBS` |
| Citation count / h-index, "last updated" | `assets/js/data.js` → `SITE` |
| Bio, research themes, experience, service, honors | `index.html` |
| CV PDF | replace `assets/docs/Ufaq_Khan_CV.pdf` |
| Paper thumbnails | add a 16:10 image to `assets/thumbs/` and set `thumb: "file.jpg"` |

Featured papers without a `thumb` get a generated title tile (`tile: "Short name"`).
BibTeX entries are generated from the data automatically.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
index.html            page content and structure
404.html              not-found page
assets/css/style.css  design tokens, light/dark themes, layout
assets/js/data.js     news + publications (edit this)
assets/js/main.js     rendering, BibTeX, theme toggle
assets/img/           photo, favicon, social-share card (og-card.jpg)
assets/thumbs/        paper thumbnails
assets/docs/          CV PDF
.nojekyll             tells GitHub Pages to serve files as-is
```
