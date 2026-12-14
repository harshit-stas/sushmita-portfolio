# Sushmita Bishwas — Editorial Fashion Portfolio

A static, editorial-style portfolio for Sushmita Bishwas, with a Vercel serverless contact endpoint. The project intentionally retains the original HTML, CSS and vanilla JavaScript stack; no build step is required.

## Included

- Editorial responsive homepage and navigation
- Selected work and the original 21-piece / five-category catalog
- Category and technique filtering
- Accessible project detail dialog with multi-image views
- Design capabilities index
- Professional summary, experience, brands, education and recognition
- Downloadable résumé at `assets/Sushmita_Bishwas_Modern_Resume.pdf`
- Server-side enquiry delivery through Resend
- SEO metadata, canonical URL, Open Graph metadata, JSON-LD, sitemap and robots.txt
- Vercel cache and security headers

## Run locally

The static site can be previewed with:

```bash
npx serve .
```

The contact form calls `/api/contact`, which is a Vercel serverless function. To test it locally, use the Vercel CLI (`vercel dev`) after configuring the environment variables below.

## Required Vercel environment variables

Set these in **Vercel → Project → Settings → Environment Variables** for Preview and Production:

| Variable | Required | Description |
|---|---|---|
| `RESEND_API_KEY` | Yes | Resend API key. Keep this secret; never expose it in browser JavaScript. |
| `CONTACT_FROM_EMAIL` | Yes | Verified sender, e.g. `Portfolio <hello@your-verified-domain.com>`. The sending domain must be verified in Resend. |
| `CONTACT_TO_EMAIL` | No | Destination inbox. Defaults to `sushmitabibhwas@gmail.com`. |

After setting variables, redeploy the project. The API intentionally returns a configuration message until the required sender and API key are present. The frontend displays a clear fallback email address if delivery is not configured or fails.

## Deploy to the existing Vercel project

1. Replace the repository contents with this project (keep the same GitHub repository connected to the Vercel project).
2. Confirm the Vercel Framework Preset is **Other**.
3. Leave Build Command and Output Directory empty; the project is static plus `/api/contact.js`.
4. Add the Resend environment variables listed above.
5. Deploy and test the contact form on the production domain.

## Content maintenance

- Portfolio pieces, image mappings, descriptions, categories and techniques: `js/main.js`, in the `L` array.
- Featured project IDs: `featured` array in `js/main.js`.
- About, experience, awards, contact and SEO: `index.html`.
- Visual system and responsive rules: `css/style.css`.
- Original garment photographs: `img/`.
- Résumé: `assets/Sushmita_Bishwas_Modern_Resume.pdf`.

## Contact form notes

The form submits JSON to `/api/contact.js`, validates fields server-side, uses a hidden honeypot field, and sends plain-text email through Resend. The visitor's email is set as `reply_to`, so the recipient can reply directly. For production traffic, enable Vercel Firewall / rate limiting for `POST /api/contact` as an additional abuse-control layer.

## Source-content note

Professional experience durations, qualification details, school result, contact email and phone were taken from the supplied résumé. The project portfolio's 21 garment entries, descriptions, category groupings, capability terms and competition awards were retained from the original site source. No dates were inferred for the previous roles where the résumé only provides durations.

## Pre-launch checklist

- [ ] Confirm the public contact email and phone number are correct.
- [ ] Verify the sender domain in Resend.
- [ ] Add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to Vercel.
- [ ] Redeploy after setting environment variables.
- [ ] Submit a real test enquiry and confirm it arrives in the destination inbox.
- [ ] Test the résumé PDF link on the production domain.
- [ ] Check the portfolio at mobile and desktop widths.
- [ ] Confirm the canonical URL and Open Graph image use the final production domain.
- [ ] Enable Vercel Firewall / rate limiting on `POST /api/contact`.


## Premium update (v2)
- Fixed a missing bracket in `css/style.css` that stopped the whole stylesheet from loading.
- All catalog photos re-shot digitally onto one warm studio backdrop with a soft floor shadow, framed 4:5.
- Motion: hero entrance, image reveals, scroll reveals, brand marquee, header that shrinks on scroll, reading-progress bar, animated project dialog. Everything switches off for visitors with "reduce motion" turned on.
- Capabilities shown as compact technique tags (click one to filter the catalog).
- Minimum text size raised to 12px. Muted text darkened to meet WCAG contrast.
- Contact form: if the email service isn't configured, visitors get one-tap "Send by email" and "Send on WhatsApp" buttons instead of an error.
- Lighthouse (mobile): Performance 99, Accessibility 100, Best Practices 100, SEO 100.
