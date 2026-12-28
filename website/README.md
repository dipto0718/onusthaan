# onusthaan.com

Live 3D wedding-hall planner and the rest of the site. Plain HTML, CSS and JavaScript with three.js. No server or database.

## What to change

Everything a client sees about price is in `src/data.js`:

| What | Where |
|---|---|
| WhatsApp, phone, Instagram, email | `CONTACT` (WhatsApp as `9198XXXXXXXX`, no `+`) |
| Venues, areas, venue prices | `VENUES` |
| Chair and table rates, guest limits | `GUESTS` |
| Mandap, flowers, lights, menu per plate | `MANDAPS`, `FLOWERS`, `LIGHTS`, `MENUS` |
| Gate, sanai, DJ, car and other extras | `EXTRAS` |
| Your planning fee (0.08 = 8%) | `PLANNING` |
| The three ready packages | `PACKAGES` |
| Links to the invitation catalogue and demos | `LINKS` |

All prices and venue names in there now are placeholders.

Shared links store each choice by its position in these lists. Once links are out with clients, add new items at the end of a list and do not reorder or delete old ones.

## Commands

```
npm run dev       # work on it at http://localhost:5180
npm run pics      # retake package and gallery pictures (needs npm run dev running)
npm run build     # make the dist folder
```

Run `npm run pics` after changing `PACKAGES`, `COLORS` or `src/hall.js`, otherwise the pictures will not match the hall.

## Going live

Upload the contents of `dist` to the hosting for onusthaan.com. It works on any static host.
