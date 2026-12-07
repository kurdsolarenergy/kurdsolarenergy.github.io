# Kurd Solar Energy — کورد سۆلار ئینێرجی

Static website (no build step). Live at **https://kurdsolarenergy.github.io/** (GitHub Pages, from the
`main` branch of `kurdsolarenergy/kurdsolarenergy.github.io`).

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
| Share-image and page URL (only if the site moves to its own domain) | `index.html` → `og:image` and `og:url` |
| Phone / WhatsApp number | `index.html` (`tel:` links, `wa.me` links, JSON-LD) and `js/main.js` → `PHONE_INTL`, `phone_display`, `wa_display` |

All text in the three languages lives in `js/main.js` (`I18N`). The Kurdish text is also in `index.html`
so search engines and visitors without JavaScript see it; keep the two in step when editing Kurdish copy.

## Handy URLs

- `?lang=ar` or `?lang=en` opens the site in Arabic or English (the visitor's choice is remembered).

## Updating the live site

Commit and push to `main`; GitHub Pages republishes in about a minute.
When you change `css/style.css` or `js/main.js`, raise the `?v=` number on their links in `index.html`
so visitors' browsers fetch the new files instead of cached old ones.

A custom domain can be added later under the repository's Settings → Pages → Custom domain.
