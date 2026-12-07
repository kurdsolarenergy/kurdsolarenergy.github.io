# Kurd Solar Energy — کورد سۆلار ئینێرجی

Static website (no build step). Upload the whole folder to any static host.

```
index.html          page content (Kurdish by default)
css/style.css       styles
js/main.js          languages (Kurdish / Arabic / English), amps calculator, product tabs,
                    menu, animations
js/vendor/lenis.min.js  smooth scrolling (Lenis, MIT licence)
assets/             favicon, app icon, social share image
```

## The amps calculator

Visitors enter the amps they take from the generator and the hours the national power is off; the site
suggests an inverter size, a battery size and a panel count, and sends those numbers to WhatsApp.
It is labelled on the page as a rough guide, not a quote. The assumptions are at the top of `js/main.js`
(1 A ≈ 0.22 kW, half the amps used on average, panels sized for January sun from PVGIS data, 600 W panels,
inverter sizes 3–30 kW). Ask the client to check them and adjust the numbers there if they size differently.

## Before or right after going live

| What | Where |
|---|---|
| Facebook page link (hidden until set) | `js/main.js` → `FACEBOOK_URL` |
| Exact shop location (map currently shows the Kareza Wshk neighbourhood) | `index.html` → the map `iframe src`, the "Open in Google Maps" link, and `geo` in the JSON-LD block |
| Share-image URL for Facebook/WhatsApp previews | `index.html` → `og:image` (make it a full `https://…` address) |
| Phone / WhatsApp number | `index.html` (`tel:` links, `wa.me` links, JSON-LD) and `js/main.js` → `PHONE_INTL`, `phone_display`, `wa_display` |

All text in the three languages lives in `js/main.js` (`I18N`). The Kurdish text is also in `index.html`
so search engines and visitors without JavaScript see it; keep the two in step when editing Kurdish copy.

## Handy URLs

- `?lang=ar` or `?lang=en` opens the site in Arabic or English (the visitor's choice is remembered).

## Hosting tonight

- **Netlify Drop**: sign in at app.netlify.com, open app.netlify.com/drop, drag this folder in. You get a `*.netlify.app` address; a custom domain can be added in Site settings.
- **Cloudflare Pages**: Workers & Pages → Create → Pages → Upload assets → drag this folder.
