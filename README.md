# Ijaz — Backend Developer Portfolio

A responsive static portfolio for Laravel, Python, Odoo and integration work.

## Run locally

Open `index.html` in a browser, or serve the directory with:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`.

Alternatively, run `node tools/preview-server.js` and open `http://127.0.0.1:8765/`.

## Files

- `index.html` contains the portfolio content and expandable case studies.
- `style.css` defines the layout, themes and responsive styles.
- `script.js` handles the mobile menu and theme preference.

## Updating the portfolio

Edit the project articles in the selected work section of `index.html`. Add verified outcomes, screenshots and public demo links as they become available. Private client work can be described without sharing proprietary details.

The hero includes an original SVG robot and cube companion with CSS animations. Motion is disabled when the visitor requests reduced motion. The site uses no build step or JavaScript dependencies. Google Fonts is optional and system fonts are provided as fallbacks.

## Search and sharing

The homepage includes a descriptive title and description, canonical URL, social sharing metadata and ProfilePage JSON-LD. The root contains `robots.txt`, `sitemap.xml`, a favicon and a 1200 × 630 social preview image.

The canonical address is `https://ijaz-dev.vercel.app/`. If the production domain changes, update the URLs in `index.html`, `robots.txt` and `sitemap.xml`.

The visible FAQ answers common questions about experience, skills, projects and contact details. Keep these answers accurate as your portfolio changes. Google does not require special markup for its generative AI search features.

After deployment, verify the domain in Google Search Console, submit the sitemap and inspect the homepage URL. Search engines decide when to crawl and index the site.

To regenerate the social image on Windows, run `./tools/generate-social-preview.ps1` from this directory.

## Live websites

The Live websites section links to Ramchand City Developers, Rabbit Food Delivery and Rabbit Karaikal. The Ramchand City entry credits the freelance collaboration with V Kode Infotech, Trichy. Both Rabbit entries are identified as freelance projects.

## Public CV

The hero links to `Mohamed-Ijazudeen-CV.pdf`, a public version of the CV with professional contact links. Update the PDF when experience or contact information changes. Personal phone and location details are omitted.
