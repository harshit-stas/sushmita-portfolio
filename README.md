# Sushmita Bishwas — Fashion Design Portfolio

Personal portfolio of **Sushmita Bishwas**, Senior Fashion Designer (Noida, India).
It's a fast, static website with no build step, ready to host free on Vercel.

## Features
- Animated intro loader and hero section
- "Signature pieces" swipeable carousel
- Lookbook catalog of 22 styles in 5 categories, with a multi-view lightbox
- Capabilities index linking each technique to the pieces that show it
- Scroll-reveal animations, parallax photos, custom cursor (desktop), reading progress bar
- Enquiry form that sends by email or WhatsApp
- Respects "reduced motion" settings and works on mobile

## Project structure
```
.
├── index.html          # Page markup and content
├── css/style.css       # All styles and animations
├── js/main.js          # Catalog data, filters, lightbox, effects
├── img/
│   ├── profile.jpg     # Profile photo
│   ├── og-image.jpg    # Link preview for LinkedIn / WhatsApp
│   └── w01–w28.jpg     # Catalog photos
├── favicon.svg         # Browser tab icon
├── site.webmanifest    # App/phone home-screen details
├── 404.html            # Page-not-found screen
├── vercel.json         # Vercel settings (clean URLs, caching)
├── robots.txt          # Lets search engines index the site
└── .gitignore
```

## Edit content
- **Catalog pieces:** edit the `L` list at the top of `js/main.js` (title, category, photos, description, techniques).
- **Signature carousel:** edit the `F` list in `js/main.js`.
- **About, experience, awards, contact:** edit `index.html`.
- **Colours:** change `--deep` (indigo) and `--acc` (marigold) at the top of `css/style.css`.

## Run locally
Open `index.html` in a browser, or run `npx serve .` in this folder.

## Deploy on Vercel (free)
1. Push this repository to GitHub.
2. Go to https://vercel.com/new and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Click **Deploy**. Every push to `main` redeploys automatically.
