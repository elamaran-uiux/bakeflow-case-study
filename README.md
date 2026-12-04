# BakeFlow · Product Design Case Study

A standalone website for the BakeFlow product design case study by **Elamaran N G, Product Designer**.

BakeFlow is a bakery business management platform: one shared order record connects the customer website and table QR, the owner and manager dashboard, the POS and the kitchen display. Names and figures shown in the product screens are fictional sample data.

## Project structure

```
bakeflow-case-study/
├── index.html          Case study content (all sections)
├── style.css           All styles
├── script.js           Scroll reveals, hero intro, system diagram, slider, screen crossfades, navigation
├── assets/
│   ├── favicon.svg
│   ├── fonts/          Plus Jakarta Sans, Manrope, Fraunces (woff2) + fonts.css
│   └── images/         Hero photograph, persona and problem photos, product screens
└── README.md
```

No build step or framework. All paths are relative, so the site works on GitHub Pages, on any static host, or when you open `index.html` directly.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish with GitHub Pages

1. Create a new GitHub repository and upload the contents of this folder, with `index.html` at the repository root.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository-name>/`.

## Notes

- Animations respect the visitor's "reduce motion" system setting.
- Fonts are bundled locally, so no third-party font requests are made. Fonts are licensed under the SIL Open Font License 1.1.
- External links point only to competitors' official product pages cited in the Research section.
