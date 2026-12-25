# Ethiopian Family Search: frontend

A Next.js (App Router) site. The design follows sadorethiopiatours.com: warm cream pages, rounded photo cards, amber-gradient pill
buttons, navy panels taken from the client's logo, bold Newsreader headings and large Hanken Grotesk text. The homepage
hero is a full-screen opening film made from photos (`src/components/home/HeroSlideshow.tsx`). Every page is pre-rendered as static HTML.

## Run it

```bash
cd frontend
npm install
npm run dev     # http://localhost:3100
npm run build   # production build
npm run start   # serve the build on http://localhost:3100
npm run typecheck
```

## Structure

```
src/
  app/            routes only: app/[lang]/…, sitemap, robots, 404, and styles/
  components/
    home/         one file per homepage section, plus its slideshow, tabs and reviews
    layout/       header, footer, language menu, page openings, call to action
    article/      "On this page" list, FAQ filter
    forms/        search request and contact forms
    ui/           small shared pieces: Icon, Photo, Rich, Logo, Stats…
  lib/            site details, languages, content loading, photo sizes
  messages/       interface text, one file per language
content/          page and blog text (Markdown), one folder per language
public/           photos, logo and icons, served as they are
brand/            original logo artwork (not served)
```

`@/` in imports means `src/`.

## Pages

| Route | What it is |
|---|---|
| `/` | Homepage: opening film, three paths, welcome, questions about roots, services, process, every search is different, impact, testimonials, commitments, quote, call to action |
| `/<section>/` | Six section indexes (about, services, how-it-works, for-families, our-standards, partnerships) |
| `/<section>/<page>/` | 22 content pages from `content/pages/**.md`, with side menu, "On this page" list, previous/next links |
| `/how-it-works/start-a-search/#request` | Three-step search request form |
| `/contact/`, `/testimonials/`, `/blog/`, `/blog/<post>/` | Contact, testimonials, blog |
| `/sitemap.xml`, `/robots.txt` | Generated |

All pages exist in five languages: English without a prefix, the others under `/fr/`, `/de/`, `/it/` and `/es/`.

## Languages

- Buttons, headings, forms, homepage, testimonials and photo descriptions: `src/messages/<language>.json`. All files have the same keys.
  Markup: `*word*` = accent, `\n` = line break, `[text](key)` = link, `{name}` = filled in by the site.
- Page text: `content/pages/` (English) and `content/<language>/pages/`, with the same file names.
- **When English text changes, change the other four languages too.** Nothing is translated automatically.
- Blog posts: English in `content/blog/`, translations in `content/<language>/blog/` with the same file name (title, excerpt and text only). A post without a translation is shown in English.
- Search requests reach the office with English answers, plus the language the visitor was using.
- Routing: pages live in `src/app/[lang]/`; `next.config.ts` maps unprefixed addresses to English. Languages are listed in `src/lib/i18n.ts`.

## Where things live

| What | Where |
|---|---|
| Page text | `content/pages/<section>/<page>.md` (`content/blog/` for posts; copy `_template.md`) |
| Contact details and figures | `src/lib/site.ts` |
| Testimonials, promises, all interface text | `src/messages/<language>.json` |
| Page photos | `src/lib/photos.ts`; homepage photos in `src/components/home/` (`shots` in `Hero.tsx` is the opening film). Each photo has three sizes: `public/photos/sm/` (1000 px), `md/` (1600 px) and the full HD file (up to 2560 px). Add new photos to `src/lib/photo-sizes.json` |
| Logo | `public/brand/` (client artwork; `-light` versions for dark backgrounds) |
| Colours and fonts | the `:root` tokens in `src/app/styles/base.css` |
| Header, footer, page openings, call to action | `src/components/layout/`, styles in `src/app/styles/chrome.css` |
| Homepage styles | `src/app/styles/home.css` |
| Inner page styles and forms | `src/app/styles/pages.css`, `src/app/styles/forms.css` |

## Forms

Both forms send through [Web3Forms](https://web3forms.com). Copy `.env.example` to `.env`, set `NEXT_PUBLIC_WEB3FORMS_KEY`, then
rebuild. Without a key, the forms say they aren't connected yet and point people to email and WhatsApp.

## Deploy

Live at https://ethiopian-family-search.vercel.app (Vercel project `ethiopian-family-search`, linked from this folder). To redeploy, run `vercel deploy --prod` inside `frontend/`. Any Node host also works with `npm run build && npm run start`.

## Connect the domain (ethiopianfamilysearch.net)

The site already uses `https://ethiopianfamilysearch.net` for canonical links, the sitemap and robots.txt (`url` in
`src/lib/site.ts`), and old WordPress addresses redirect to their new pages (`next.config.ts`).

DNS as of 2026-12-25: nameservers `ns1`–`ns4.hosthabesha.com`; `@` and `www` point to the old WordPress host.

1. Set `NEXT_PUBLIC_WEB3FORMS_KEY` in the Vercel project (Production) and deploy. Without it, the forms don't send.
2. Back up the WordPress site if anything on it is still needed.
3. Add `ethiopianfamilysearch.net` and `www.ethiopianfamilysearch.net` to the Vercel project, with `www` redirecting to the
   main address. Vercel then shows the exact records to use.
4. In the HostHabesha DNS panel, change only the website records:

   | Name | Now | Change to |
   |---|---|---|
   | `@` A | `185.151.30.206` | the A value Vercel shows |
   | `@` AAAA | `2a07:7800::206` | **delete**, or some visitors keep reaching the old site |
   | `www` A | `185.151.30.206` | delete, then add the CNAME Vercel shows (also delete any `www` AAAA) |

5. **Leave the email records alone**, or info@ethiopianfamilysearch.net stops working: MX `mx.stackmail.com`, the TXT record
   starting `v=spf1`, and `mail`. Don't switch nameservers unless these are copied first. Keep the old hosting plan if the
   mailboxes belong to it.
6. Check with `vercel domains verify ethiopianfamilysearch.net --project ethiopian-family-search` (needs a recent CLI). The records are cached for
   about an hour. Vercel issues the HTTPS certificate by itself.
