# Instructions for AI tools: the Wrenfield Landscapes website template

You are helping the owner of a real business turn this demo into their own website. They may know no code, so you do the code and speak to them in plain words.

Wrenfield Landscapes does not exist. Its people, prices, reviews, rating, gardens, guarantees, insurance and opening hours are all invented. The HTML, the styles, the scripts and the SEO are real, and they are the part worth keeping.

## 1. Four rules that come before everything else

1. **Never invent a fact.** No review, rating, number of reviews, price, year, name, job, distance, time, opening hour, qualification, membership, guarantee, insurance figure or award may go on the site unless the owner gave it to you. Not as an example, not "for now", not to fill a gap.
2. **No demo fact may stay.** For each claim on a page, ask: did the owner tell me this is true of them? If yes, write theirs. If no, delete the whole sentence, row, card or section, along with its heading, and note what you took out. Never leave a placeholder such as "[your price]" on a page.
3. **Keep the SEO.** Section 7 lists what must survive every edit.
4. **Edit, do not rebuild.** Change the words, facts, photos and links inside the HTML that is there. Keep the class names, `data-` attributes, `id`s and file structure. Do not move the site to a framework or redesign it unless the owner asks.

Reviews matter most. Publishing reviews that no customer wrote is against consumer law in the UK, and against a federal rule in the US. Take the same care with guarantees, insurance and qualifications: customers rely on them.

**What you may write yourself:** headings, wording, the order of things, and general advice you are sure is true for any business in this trade. **What you may not:** anything that says what this business is, has, did, charges or promises. Small words count: "free first visit", "fixed price", "credited if we build it", "built by our own team" and "nothing to sign" are promises, and the demo has them in buttons, headings and the phone bar.

The demo says "we", because twelve people work there. If the owner works alone, "I" may be truer. Ask, and keep to one of them.

## 2. What is in this repository

```
landscaping-website-template/
  AGENTS.md       this file
  SEO-NOTES.md    why each part of each page is there
  README.md       for the owner
  index.html                            home page
  garden-design.html                    service page
  landscape-gardeners-amberwell.html    local area page
  about.html                            about page
  contact.html                          contact page
  how-much-does-a-new-garden-cost.html  cost guide
  assets/css/about.css                  about page only
  assets/css/area.css                   area page only
  assets/css/contact.css                contact page only
  assets/css/guide.css                  cost guide only
  assets/css/home.css                   home page only
  assets/css/service.css                service page only
  assets/css/site.css                   shared styles, with the settings at the top
  assets/js/guide.js                    cost guide only: the list of contents
  assets/js/site.js                     menu and phone bar
  assets/fonts/                         the fonts, their stylesheet fonts.css and their licences
  assets/img/                           the photos
```

There is no build step and nothing to install. Each page is one complete HTML file. `.nojekyll`, `.vercelignore` and `.assetsignore` tell hosts what is not part of the website: leave them. Every page loads `assets/css/site.css` first, then one small stylesheet of its own, which says where each card sits. The colours, fonts and spacing are settings at the top of `site.css`, under "1. Settings".

There are no shared templates. The header, menu, footer, phone bar and business details are written out in full in every page. **When you change one of them, change it in every page**, and put any new style for it in `site.css`, not in the stylesheet of one page.

## 3. How to do the job

**Is there a `facts.md` next to this file? Then the job has started.** Read it first, ask only about what is new or missing, and carry on with the pages that are left. This file describes the demo as it came, so some names and pages will have changed.

1. **Read** this file to the end, then the pages. `SEO-NOTES.md` explains why each part is there.
2. **Ask the owner everything in one message**, using section 4. Do not change a page until they answer. If they give you the address of their website or Google Business Profile and you can open it, collect the facts from it and show them what you found, so they can confirm it.
3. **Write a fact sheet** from their answers: one line for each fact. Save it as `facts.md` next to this file. Others may be able to read it, so leave out anything private, such as a home address. In a chat, show it in your reply. Every claim you put on the site must be on it. Add two short lists at the end: what is not known, and so not on the site, and general advice you wrote, for the owner to check.
4. **Say what you are about to do**, in a few plain lines: the pages you will finish, the sections that will go because there is no true fact for them, and the pages the menu links to that do not exist yet. Then carry on. Wait for an answer only if you would otherwise have to guess.
5. **Change the shared details in every page** with the list in section 5.
6. **Go page by page**, home page first, with section 6 and section 7 open. Read the whole page, not only the matches of a search. Change the words people see and the code in the same pass: title, description, structured data, `alt` text, map labels and `data-` values.
7. **Deal with the links** to pages that are not in the pack (section 8), then the photos, forms and fonts (section 10).
8. **Run the checks** in section 11. Fix what they find and run them again until they are clean.
9. **Report back** as section 12 says.

### If you finish only some of the pages

The owner may want two pages now and the rest later, or have nothing true to put on one. A page that still shows Wrenfield Landscapes must never go online. Some hosts publish everything in the repository, so delete each unfinished page, with the stylesheet and script that only it uses. Nothing is lost: it stays in the original at https://github.com/OmniFound/landscaping-website-template. Then treat it like any other missing page: no links to it, and not in the sitemap. Tell the owner which pages are left to do.

### Where to work

Work in the owner's own copy, made with "Use this template", never in https://github.com/OmniFound/landscaping-website-template itself. Make small commits that say plainly what changed. If you open a pull request, tell the owner what to press.

### If you can only read the files

A file's address is https://raw.githubusercontent.com/OmniFound/landscaping-website-template/main/ and its name. Work on one page at a time, and ask for any file you cannot open.

- Give back every finished file whole, from the first line to the last, under its own file name, ready to save over the old one. Offer it as a download if you can. Never write "the rest stays the same".
- If a page is too long for one reply, say so and send it in numbered parts that join up exactly.
- Keep the fact sheet in view and use the same header, menu, footer and business details on every page.
- Say which checks you could not run because you could not see a file.

## 4. What to ask the owner

Send these as one message. Say that short answers are fine, that they can skip any they like, and that whatever they skip is left off the site, not guessed.

1. What is the business called, and what do you do? Are you a sole trader or a limited company? Should the site say "I" or "we"?
2. What phone number should customers ring, and what email address should they use?
3. What is your address, and can customers visit? If you work from home, which town should the site say you are based in?
4. What are your opening hours, and how quickly do you reply to a message?
5. What web address will the site use, and where will it be hosted, if you know?
6. Do you have a website or a Google Business Profile now? Send me the link.
7. Which services do you sell? For each: what is included, your price or "from" price, whether that includes VAT, and how long it takes.
8. Which towns do you really work in, and how far is each from you? Which one would you like a full page for, and which gardens have you done there?
9. Who runs the business? Names, roles, training, and when each started. How many people work for you, and do you use subcontractors?
10. When did the business start, and how?
11. What do you guarantee on building work and on plants, for how long, and what is not covered?
12. What insurance do you hold, and for how much? Are you a member of a trade body, or do you hold certificates? Please give the numbers.
13. How does a job go, from the first call to the end? Is the first visit free? Do you charge for a design, and does the fee come off the build? Do you take a deposit?
14. Please paste three or more real reviews, word for word, with the name shown, the date and where each was posted. What is your rating there today, from how many reviews?
15. Which finished gardens can I show? For each: the town, the month, what you did, how long it took, and the price if you are happy to show it. Do you have before and after photos?
16. Which photos of your own gardens, people and yard can you send? Is there a logo?
17. What do customers ask you most, and what do you answer?
18. Where should messages from the form on the website go?

## 5. Find and replace: the demo firm's details

Search every `.html`, `.css` and `.js` file, **from the top of the list down**: longer names come before the shorter names inside them.

| Find | What it is | Put instead | How often, where |
|---|---|---|---|
| `hello@wrenfieldlandscapes.example` | email address | the owner's email | 26, every page |
| `https://wrenfieldlandscapes.example` | web address | the owner's web address, with no slash at the end | 128, every page |
| `+441632960789` | phone number in `tel:` links | their number, +44 form, no spaces | 34, every page |
| `+44 1632 960789` | phone number in the structured data | the same number with spaces | 5, every page but `garden-design.html`, `landscape-gardeners-amberwell.html` |
| `01632 960 789` | phone number as people read it | their number as they write it | 36, every page |
| `Wrenfield Landscapes` | business name | their business name | 88, every page, `css/site.css` |
| `wrenfield-landscapes-logo.png` | logo file in the structured data | their logo file, or delete `logo` | 4, every page but `garden-design.html`, `landscape-gardeners-amberwell.html` |
| `The Old Nursery, Mill Road` | street address | their address, or remove it if they have none to show | 23, every page |
| `The Old Nursery` | their yard, in text, captions and maps | their premises, or rewrite | 42, every page |
| `Mill Road` | their street, in directions and text | their street, or rewrite | 46, every page |
| `Wrenfield` | home town | their town | 186, every page, `css/site.css` |
| `Gloucestershire` | county | their county | 45, every page |
| `Cotswolds` | region, also in the title of the service page | their region, or remove | 10, every page but `landscape-gardeners-amberwell.html`, `contact.html` |
| `Amberwell` | town of the area page | a town they work in | 105, every page, `css/area.css` |
| `amberwell` | the same in file names and links | the same town. Rename the page | 49, every page |
| `Nadia Brooks` | founder, garden designer | a real person, or remove | 19, every page but `landscape-gardeners-amberwell.html`, `contact.html` |
| `Owen Pryce` | founder, landscaper | a real person, or remove | 19, every page but `landscape-gardeners-amberwell.html`, `contact.html` |
| `nadia-brooks` | id and links for Nadia | the same pattern with the real name | 4, `about.html`, `how-much-does-a-new-garden-cost.html` |
| `owen-pryce` | id and links for Owen | the same pattern with the real name | 4, `about.html`, `how-much-does-a-new-garden-cost.html` |
| `Nadia` | first name on its own | rewrite each sentence | 34, every page but `contact.html` |
| `Owen` | first name on its own | rewrite each sentence | 32, every page but `contact.html` |
| `2011` | year founded | their year, or remove | 45, every page |

- Gloucestershire and the Cotswolds are real places. The towns are not.
- Two page titles end with just "Wrenfield", meaning the business. Put the business name there, not the town.
- On the contact page the email address is split for narrow screens: `hello@<wbr>wrenfieldlandscapes.example`. Change both halves. On the about page some names are joined by `&nbsp;`, as in `Nadia&nbsp;Brooks`.
- The logo mark is `<symbol id="mark">`, drawn once near the top of the `<body>` on every page. Change it there and it changes all over that page.

This only gets you started. It leaves sentences that are now wrong, such as a true town next to a made-up distance. Section 6 is for those.

## 6. Made-up facts to replace or delete

Every line here needs a true fact from the owner or has to go.

| What | In the demo | Where | If there is no true one |
|---|---|---|---|
| Promises | free first visit, fixed price, design fee credited, reply within one working day | every page | Change the words on the buttons, headings and steps |
| Rating | 4.9 from 186 Google reviews | every page but `how-much-does-a-new-garden-cost.html` | Remove it from the first screen, the numbers, the reviews heading, and the links to `#reviews` |
| Reviews | Claire H., Martin D., Priya S. | `index.html`, `garden-design.html`, `landscape-gardeners-amberwell.html` | Remove the whole reviews section, and the single review on the service and area pages |
| Prices | designs from £850, patios from £3,500, full gardens £18,000 to £45,000, and every other figure | every page | Say how a quote works instead. Remove price lines and tables, and `priceSpecification` in the code |
| The cost guide | prices by size, nine prices by job, three gardens with what they cost | `how-much-does-a-new-garden-cost.html` | Leave the page out, with every link to it |
| Guarantee | 5 years on patios, paths, walls and fences, 12 months on plants | `index.html`, `about.html` | Remove each mention, and the guarantee section on the about page |
| Insurance | £5 million public liability | `index.html`, `about.html` | Remove |
| Team | 12 people, all employed; Hannah Ellis, Jess Carter, Rhys Morgan; two build teams | `index.html`, `about.html` | Remove the names, the numbers and the promise |
| History | founded 2011, five dated events, 400+ gardens | every page but `landscape-gardeners-amberwell.html`, `contact.html` | Keep only true dates. Two are enough for a timeline |
| Opening hours | 8am to 5.30pm on weekdays, 9am to 1pm on Saturday | every page | Remove from the page and from `openingHoursSpecification` |
| Times | design in four to six weeks, build in four to eight, first visit within a week or two | every page but `about.html` | Remove |
| Gardens | every garden: Netherstow, Ashby Vale, Kingsford St Mary, Marlcombe, Orchard Rise, Kiln Lane, Beech Avenue | every page | Remove the card or the whole section, and the before and after |
| Areas | seven towns within 20 miles, each with its distance, no charge for travel | every page | List only towns they work in |
| Facts about the town | 1930s semis, heavy clay over limestone, 38 gardens, 5 miles, 12 minutes | `garden-design.html`, `landscape-gardeners-amberwell.html`, `how-much-does-a-new-garden-cost.html` | Rewrite from what the owner knows about a real town, or leave the page out |
| Words from the founders | quotes from Nadia and Owen on the about page | `about.html` | Remove. Only the person's own words go in quotes |
| Dates | months in 2026 on gardens and reviews, "as they stand in December 2026", the dates on the guide | every page | Remove. For the guide, use the real day it goes live |

The advice on plants, clay, drainage, the best time to start and how to keep the cost down is general, but it was written for Gloucestershire and for this firm. Ask the owner to check every line.

## 7. The SEO that must survive every edit

On every page:

- **One `<h1>`**, which names the service and the place, such as "Landscape gardeners in Amberwell". Then `<h2>` and `<h3>` in order.
- **Its own `<title>`**, under about 60 characters, starting with the service and the place, then the business name. **Its own meta description**, about 150 characters, true facts only. No two pages share either.
- **The short answer under the `<h1>`**: two sentences saying who the business is, what it does, where, and since when. Search engines and AI assistants quote these lines. Rewrite them with true facts and keep them short.
- **The web address** in `canonical`, `og:url` and every `url`, `item` and `@id` in the structured data. See section 8.
- **The sharing tags**: `og:title`, `og:description`, `og:image` (a full address starting https://) and `og:image:alt`, changed with the page.
- **The `robots` line** stays `index, follow`. Never add `noindex`.
- **Facts as text in the HTML**: prices, areas, opening hours, phone number, rating. Not in a picture, and not added by a script. The page must read fully with scripts off.
- **Links as real `<a href>` links** whose words say where they go.
- **Every image** keeps `width`, `height` and an `alt` that says what is in this picture. The first large photo keeps `fetchpriority="high"` and its `preload` line in the head. Photos further down keep `loading="lazy"`.
- **The same name, address and phone number**, written the same way, in the header, the page, the footer, the structured data and the owner's Google Business Profile.
- **`<html lang="en-GB">`** must match the language you write in. The demo is in British English.

The contact and about pages are the exception: their `<h1>` and title name the business.

Structured data is the `<script type="application/ld+json">` block in the head:

- It must be valid JSON, and it may only say what the page also shows. No true value? Delete the property, not just its value.
- Keep the `@id` pattern (`https://wrenfieldlandscapes.example/#business` and so on) with the new address. The pages refer to each other through it, so the id of the business must be identical everywhere.
- **Questions**: the `FAQPage` block holds the same questions and answers as the page, word for word. Change both together. Delete a question from one and delete it from the other.
- **Breadcrumbs**: `BreadcrumbList` matches the trail shown at the top of the page.
- **The business type** is `["LocalBusiness", "HomeAndConstructionBusiness"]`. There is no type for gardeners at schema.org, so this is right for a landscaper, a gardener or a fencing firm.
- Add the postcode to `address`, `geo` if customers can visit, and `sameAs` with the links to the Google Business Profile and real social pages.
- `priceRange` is made up, and `logo` and `image` are demo files. Give true ones or delete them.
- **Someone who works from home:** say "Based in Stroud, Gloucestershire". Leave the street out of the page and delete `streetAddress`, but keep `addressLocality`, `addressRegion` and `addressCountry`. The directions and the yard section go too.
- **Never add `aggregateRating` or `review` for the business itself.** Google does not show stars for reviews of a business on its own site. Real reviews stay on the page as text.
- `areaServed`, `hasOfferCatalog`, `openingHoursSpecification`, `founder` and `numberOfEmployees` follow the same rule as everything else: true, and shown on the page, or deleted.
- On the guide, `author` and `reviewedBy` must be real people who wrote and checked it.

Comments that start `SEO:`, `Local:`, `Speed:` or `Images:` say why a part is there. Anyone can see them in the page source, so rewrite or delete any that mention the demo's facts.

## 8. Pages, web addresses and links

| File | What it is | Address in the code |
|---|---|---|
| `index.html` | Home page: what the firm does, services with prices, before and after, gardens, reviews, areas, questions | `/` |
| `garden-design.html` | Page for one service, garden design: what is included, prices, how it runs | `/garden-design` |
| `landscape-gardeners-amberwell.html` | Page for one town, Amberwell: gardens built there, its soil, a review from there | `/landscape-gardeners-amberwell` |
| `about.html` | About page: the founders, the story, the team, guarantee, yard | `/about` |
| `contact.html` | Contact page: phone, email, hours, booking form, directions | `/contact` |
| `how-much-does-a-new-garden-cost.html` | Guide: what a new garden costs, by size and by job, with three examples | `/how-much-does-a-new-garden-cost` |

**The address in the code must be the address the page opens at.** The demo leaves `.html` off. Pick one way and use it for `canonical`, `og:url`, the structured data and the sitemap:

- Cloudflare drops `.html` by itself: use `https://www.example.com/about`.
- Not sure where the site will live, or it is ordinary web hosting: use the file name, `https://www.example.com/about.html`.
- The home page is always `https://www.example.com/`.

Links between pages use file names, so the site also works from a folder. Keep them that way. If you rename a page, such as `landscape-gardeners-amberwell.html` to `landscape-gardeners-stroud.html`, change every link to it.

Add two small files next to `index.html` at the end: `sitemap.xml`, listing the full address of each page that exists, and `robots.txt`, with `User-agent: *`, `Allow: /` and a `Sitemap:` line.

### Links to pages that are not in the pack

The menu, footer and text link to these 19 pages, which do not exist yet. When the site goes online, **no link may lead to a missing page.** For each one, either build the page from true facts, or remove the link. Where the link is the name of a service or a town, keep the words as plain text: `<span>` in place of `<a>`. Only links are styled in those lists, so give the `<span>` the same look in `site.css` (`.towns a`, `.footer nav a`).

| Missing | Linked from | What to do |
|---|---|---|
| `patios-and-paving.html`, `planting.html`, `lawns-and-turf.html`, `fencing-and-decking.html`, `garden-maintenance.html` | every page | Service pages. Build one for each service the owner sells, from a copy of `garden-design.html` |
| `landscape-gardeners-netherstow.html`, `landscape-gardeners-coldbrook-green.html`, `landscape-gardeners-hayes-tilney.html`, `landscape-gardeners-marlcombe.html`, `landscape-gardeners-ashby-vale.html`, `landscape-gardeners-kingsford-st-mary.html` | every page | Town pages. Build one only where the owner has real gardens to show. Otherwise the town name as plain text |
| `our-gardens.html` | every page | Point to `index.html#gardens` (on the home page itself, `#gardens`), or build it when there are more gardens. Single gardens are linked as `our-gardens.html#name` |
| `reviews.html` | `index.html`, `garden-design.html`, `landscape-gardeners-amberwell.html`, `about.html` | Point to `index.html#reviews` (or `#reviews`), or to their reviews on Google |
| `guides.html`, `sandstone-or-porcelain-patio.html`, `when-to-start-a-new-garden.html` | every page | With one guide, link straight to it and remove the "More guides" section. Change the breadcrumb on the guide too |
| `areas.html` | `landscape-gardeners-amberwell.html` | Point to `index.html#areas`, in the breadcrumb and its data |
| `privacy.html` | every page | Needed if there is a form. Draft it, and the owner checks it |
| `terms.html` | every page | Remove, unless the owner has terms |

To build a page, copy the closest one, then write it fresh. A service page needs its own contents, prices, steps and questions. A town page needs facts that are only true of that town. Pages that differ only in the name of the town do not help anyone, and search engines leave them out.

## 9. Parts that are tied together

If you remove or change one, change the other.

- **The card grids.** Most sections are a grid of twelve columns, with the place of each card set by name in that page's stylesheet, such as `.service--lawns` in `home.css`. There are separate places for wide, medium and phone screens.
- **The maps** on the home, area and contact pages are drawings of made-up towns. Remove each `<svg class="map">` with its caption and card. A link to the place on Google Maps does the same job.
- **Before and after** on the home page needs two true photos of the same garden from the same spot. Without them, remove the section.
- **The list of services** appears on the home page, at the foot of the service and area pages, in the footer, in the structured data and in the `<select>` of every form. Keep them the same.
- **The budget list** in the forms goes from under £5,000 to over £45,000. Set it to what the owner takes on.
- **The footer.** A limited company in the UK must show its registered name, number and registered office on its website, and other businesses may have to show an address. Tell the owner to check. Never show a home address without their say-so.
- **The phone bar** at the foot of small screens links to `#visit` and the phone number. If a page has no form, change or remove that button.
- A link to a section, such as `href="#reviews"`, stops working when that section goes. Search for links to every `id` you remove.

## 10. Photos, forms and fonts

**Photos.** The pictures were made for this demo. They do not show the owner's work, people or premises, so a caption or `alt` text that says they do is false. Swap them for the owner's own photos where you can. If there are none yet, a demo picture may stay for now as decoration, with no caption, an `alt` that only says what is in it, and only if it fits the business. Never use a demo garden as an example of finished work: not in the gardens section, not as before and after, not on a town page. `service-design`, `materials-samples` and `planting-tall` make the best stand-ins. Give a photo a new file name only when no page uses the old one.

Each photo is in `assets/img/` in two sizes and two formats, such as `hero-garden-768.avif` and `.webp`. To swap one:
1. Save the new photo in `assets/img/`, cropped to the same shape, about 1536 pixels wide and under 300 KB, with a plain file name that says what it shows.
2. In its `<picture>`, point the `<img src>` at it, correct `width` and `height`, and write a new `alt`. If you have only one file, delete the `<source>` lines above the `<img>`.
3. If it is the first photo on a page, change the `preload` line in the head too (or delete it), and `og:image` with its size and `alt`.

Some photos are on several pages, so search for the file name before you change one.

**Forms.** There is a booking form at the foot of every page but the about page. Its `action` is `#`, so it goes nowhere. Until a form is connected, nothing a customer types will reach the owner. A web page cannot send an email by itself, so "just send it to my email" needs one of these:
- **A form service**, such as Formspree: the owner opens an account and gets a web address. Put it in the form's `action` and keep `method="post"`.
- **Netlify**, if the site is hosted there: add `netlify` and a `name` to the `<form>`, remove `action="#"`, and turn on form detection in the site's settings.
- **The host's own form script**, if it has one.
- **No form for now**: the right choice until the owner has picked one of the others. Take out the `<form>`, keep the section and its `id`, so the buttons that lead to it still work, and fill the space with the phone number, an email link and what to put in the message. Offer to add the form later.

The guide has a shorter form than the other pages. Keep every `<label>`, `name` and `autocomplete`, and send a test message before the site goes live. A form collects personal details, so the site needs a true privacy notice. You can draft one, and the owner must check it.

**Fonts.** Bricolage Grotesque (headings, 500 to 800) and Figtree (text, 400 to 700) are files in `assets/fonts/`, so the pages ask no other server for anything. For other fonts, add their WOFF2 files there and to `fonts.css`, then change the names in `site.css` and the font `preload` lines in every page. Keep the `OFL` licence of each font you keep. When a page is opened from a folder, Chrome logs that a font preload was blocked: that is harmless.

## 11. Checks before you say it is finished

Run these on every page. If you can run code, write a script for checks 2 to 6 and do not commit it.

1. **Nothing left of the demo.** Both searches should find nothing, in text, code or comments. Look at the file names too:

```
grep -rnE --include='*.html' --include='*.css' --include='*.js' '[Ww]renfield|[Aa]mberwell|Gloucestershire|Cotswolds|Netherstow|Coldbrook Green|Hayes Tilney|Marlcombe|Ashby Vale|Kingsford|netherstow|coldbrook|hayes-tilney|marlcombe|ashby-vale|kingsford|Nadia|nadia|Brooks|Owen|owen-pryce|Pryce|Hannah|Jess Carter|Rhys|Claire|Martin D|Priya S|1632|Old Nursery|old-nursery|Mill Road|Orchard Rise|orchard-rise|Kiln Lane|Beech Avenue|High Street|Market Square|\.example' .
grep -rnE --include='*.html' --include='*.js' '2011|\b186\b|4\.9|£5 million|\b400(\+|th| gardens)|\b38\b|team of 12|12 (designers|of us|people)|20 miles|(January|February|March|April|May|June|July|August|September|October|November|December) 202[0-9]' .
```

   No search tool? Read each page and look for those names and figures. A match that is true of the real business is fine, but look at each one. If the owner does not design and build gardens, search for the demo's own words too: `garden|patio|paving|plant|lawn|turf|border|soil|fenc`.
2. **Every link works.** Each `href`, `src`, `srcset` and `action` points at a file that exists, and each `#` link at an `id` on that page. Delete photos, styles and scripts that no page uses.
3. **The structured data parses** as JSON, uses only the new web address, and matches the page. Each question and answer is the same in both places.
4. **One `<h1>` per page.** Titles and descriptions are all different and the right length.
5. **Each `canonical` and `og:url`** is the address the page will open at.
6. **Every image** has `width`, `height` and an `alt` that is true of that picture.
7. **Every fact is on the fact sheet.** Read each page from top to bottom, including the head, as a stranger would. Stop at each name, number, date, price, place and promise and find it on the sheet. If it is not there, delete it.
8. **Look at it** in a browser if you can, on a wide screen and on a phone 360 pixels wide. No gap where a section was, no empty heading, no broken photo. The business name and the menu button fit on one line on the phone. Rows of cards still fill the width: cards have fixed places in each page's stylesheet (`grid-column` and `grid-row`), so when a card goes, move the others to close the gap.

## 12. What to tell the owner at the end

In plain words, and short:
- the pages that are ready, and what you changed
- what you took out because there was no true fact for it, so they can send one later
- what they must still do: photos, the form, the privacy notice, pages not built yet
- anything you were unsure of, and any general advice they should check
- how to put it online: "Put it online" in `README.md`
