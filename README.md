# Your House | Elite Real Estate Solutions

Demo website for **Your House** (Instagram: yourhouse_lb), built on the Serop Kizirian template:
same layout, pages, intro, animations and engine, with the Your House brand (black and gold), logo, photos and texts.
Static site, no build step: open `index.html` or deploy the folder as it is (Vercel: framework "Other", no build command).

Pages: Home, Properties, a page per property, About us, Contact us. English and Arabic.

## What is real and what is a placeholder

Real, taken from their Instagram profile:

- "Find your dream home today", "Apartments • Villas • Lands", "Buy • Sell", Beirut and Dubai, Hazmieh.
- The phone number +961 81 008 022 and the Instagram handle.
- The highlights Villa, Lands, Under construction, Dubai and Greece.
- All photos: covers of Your House reels, cropped from screenshots and upscaled.
- Two listings: the top-floor apartment in Hazmieh and the chalets in a compound in Faqra, Kfardebian.

Placeholders to replace or confirm with the client:

- **Seven listings carry a "Sample" chip.** The photo is theirs; the title and description only describe what the photo shows.
  No sizes, bedrooms or prices are invented. Price says "On request".
- The Faqra chalets have no clean photo, so the template's gold line drawing is shown ("Photos coming soon").
- Every listing is labelled "For sale". Confirm none are for rent.
- The photos are low resolution. Ask for the originals; each property page then gets a full gallery automatically (2 photos or more).
- The logo is redrawn by hand. Swap `assets/img/mark-gold.png` and `mark-dark.png` for their original file.
- The phone number is assumed to be the WhatsApp line too.
- "How it works", the three points in the Sell section and the About text are my wording.
- The map shows only Hazmieh and Faqra, and both pins are approximate.

## Files

- `index.html` the pages
- `assets/css/site.css` the template design, with the Your House colours and a short "brand fit" block at the end
- `assets/js/data.js` photos, listings and contact details (edit this to change content)
- `assets/js/i18n.js` the Arabic dictionary
- `assets/js/site.js` the engine
- `assets/media/` photos, `assets/fonts/` self-hosted fonts

## Adding a listing

Add the photo to `YH_MEDIA` and copy one entry in `YH_PROJECTS` in `assets/js/data.js`.
Remove "Sample" from `chips`, set `region` to Apartments, Duplexes or Chalets (it drives the filter),
add a `pin` if the location is known, and add the new English strings to `assets/js/i18n.js` with their Arabic.
