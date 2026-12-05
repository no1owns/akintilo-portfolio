# MongoDB Brand System — handoff note (2026-12-05)

Internal note, not linked from the site. It records what the `/mongodb-the-next-generation-database` rebuild replaced, so the old material can be reused later (for example, in a future web/UX feature). Nothing listed here was deleted.

## What changed on the route

- The route and project ID stay `mongodb-the-next-generation-database`. Category (Brand Systems), order (16), collection (`mongodb`), company, role and `featured: false` are unchanged.
- The title changed from "MongoDB Design Systems and Web Experience" to "MongoDB Brand System", with the new summary and "The work" copy from the brief.
- The old collage cover and the 21-image justified gallery were replaced with seven short sections: the hero, then The identity, Drawing a database, Illustrating technical ideas, Designing for developers, MongoDB Atlas and Company values.
- Related work is now MongoDB Stitch and Atlas (kept), Dream Big and MongoDB Events. `/dream-big`, `/mongodb-events` and `/mongodb-web` were not edited. `/mongodb-web` and the `/mongodb` collection show the updated card automatically.
- The date range in the brief ("2015–2019") is not shown, because the project header only supports Company and Role.

## Former copy (removed from the page, kept here)

- **Title:** MongoDB Design Systems and Web Experience
- **Summary:** Design systems, user research, and accessibility improvements across MongoDB's web, product, and print experiences.
- The old `overview` and five-part `projectBrief` covered co-managing the web development team, user research, accessibility and the outcome "30% reduction in site drop-off and a 20% reduction in project cycle time." The outcome now appears in a text block under Designing for developers, worded as the brief specifies. The full former text is in Git history (`git show 7bed79e:site/content/projects/mongodb-the-next-generation-database.json`).

## Former gallery, in its original order

All files remain in `site/public/media/mongodb/mongodb-the-next-generation-database/`. The old cover was `74461a78a3c15abf.webp` (1920×1501, a project collage). Every old image shared the alt text "Modern UX for a Leading Developer Platform project work".

| # | File | Size | Contents | Status |
|---|------|------|----------|--------|
| 1 | `7c6b01881ec8dae9.webp` | 1790×1120 | Web Styleguide: desktop and mobile grid specs | Unused. Web/UX candidate |
| 2 | `1cc4be57c148074f.webp` | 1790×1080 | Web Styleguide: color specs (MongoDB Green, Charcoal, grays, accent palette with values) | Unused. Web/UX candidate |
| 3 | `3e1cee678e96cd7c.webp` | 1790×1642 | Web Styleguide: heading type scale | Unused. Web/UX candidate |
| 4 | `b2e5b6c4f5a57f32.webp` | 1790×1499 | Web Styleguide: links, code snippet type, example usage, fallback fonts | Unused. Web/UX candidate |
| 5 | `3cca0128e318bb65.webp` | 1920×2230 | Web Icons sheet (full) | Replaced by a fresh export of the same sheet (`mongodb-web-icons-sheet.webp`, 1874×2177), which opens in the viewer from the icon rows |
| 6 | `7de98809a07add62.webp` | 1440×800 | Dark palette: MongoDB Green with secondary swatches | Unused. Web/UX candidate |
| 7 | `aa343f0c4baaa521.webp` | 1920×1067 | Color tile pattern study (greens, yellows, blues) | Unused |
| 8 | `6a5b2746603b14af.webp` | 1920×1067 | Leaf light/dark study (raster) | Replaced by the cleaner vector export of the same study (`mongodb-leaf-light-dark-study.webp`) |
| 9 | `598892888449e600.webp` | 1849×1101 | Website footer designs, dark and light | Unused. Web/UX candidate |
| 10 | `adf4d63351a07a39.webp` | 1874×1132 | Web Styleguide: code snippet component | Unused. Web/UX candidate |
| 11 | `1d861de950f80d35.webp` | 1920×1440 | Ink sketch of a rounded form with orange construction lines | Unused. Not shown as a sketch of the database icon, because the two are not confirmed to be related |
| 12 | `1ec01e2b9b885527.webp` | 1382×734 | Database icon construction drawing | Same artwork reused from its Figma original (`mongodb-database-icon-construction.webp`) |
| 13 | `732334e3ce2b9386.webp` | 1000×1285 | Database icon, large and small | Same artwork reused from its Figma original (`mongodb-database-icon-sizes.webp`) |
| 14 | `363114bb20bd7ceb.webp` | 1920×538 | Wide isometric illustration, white version | Reused from the 4096px original (`mongodb-illustration-data-journey.webp`) |
| 15 | `d32cfc5bf3ee67e0.webp` | 1920×538 | The same wide illustration, green version | Unused (variant of #14) |
| 16 | `84b1b7e72dd17e7f.webp` | 1920×1326 | Isometric illustration: people on a winding path | Unused. Illustration candidate |
| 17 | `b3965de9e5e658c0.webp` | 1920×1326 | Isometric illustration: green city grid | Unused. Illustration candidate |
| 18 | `c5b8e93421a6222f.webp` | 1920×1326 | Isometric illustration: storefront linked to phones | Reused from the 4096px original (`mongodb-illustration-store-network.webp`) |
| 19 | `87bcad90c59b6149.webp` | 1920×1005 | Atlas web banner: "Want to build new features or manage databases?" | Unused. Web/UX candidate |
| 20 | `c11af0b10dffb37c.webp` | 1920×2796 | "The Next Generation of MongoDB" billboard photo | Unused. Campaign photography, excluded from this page by the brief |
| 21 | `46915cc43bf11d94.webp` | 1920×1392 | "The Next Generation of MongoDB" street mural photo | Unused. Campaign photography, excluded from this page by the brief |

The old gallery grouped these as: #1–4 in one block, then one block each for #5, #6, #7, #8, #9 and #10, then #11–12, then #13, then #14–21.

## Web/UX references worth a future feature

The Web Styleguide pages (#1–4, #10), the dark palette (#6), the footer designs (#9) and the Atlas web banner (#19) belong together. They would support a page about the web system itself: grid, type scale, code components and page templates. The full Web Icons sheet and the "What is MongoDB?" code-in-context section (now on this page) could anchor it. The illustration variants (#15–17) could go with them as supporting art.

## Source and resolution notes for the new assets

- All new files are in the same folder, with descriptive `mongodb-*` names. Each was exported from the MongoDB Figma file and checked by eye against the brief before being assigned to a section.
- The hero is a 2x export of the homepage composition at exact 16:9 (2880×1620). It matches the embedded 2880px illustration, and a 2px canvas strip at the top edge was trimmed. The card uses a crop of the same file (leaf, blocks and people, no type).
- The Atlas ads are 2x exports, so the type stays sharp. The page shows them at one shared scale on a neutral field.
- The two light values posters (Build Together, Be Intellectually Honest) are exported at half the frame's size. Their person cutouts are only 134–250px in the source file, so a full-size export would have upscaled them. The poster series uses the frame at 1x.
- The T-shirt frame places its two photos at different heights, leaving canvas showing at two corners. Trimming that would clip the model's head, so the page shows the frame's two source photos (900px each) as a front/back pair instead.
- The product overview is trimmed to the page itself, dropping the gray surround from the original screenshot.

## Hazard to know about

`site/scripts/curate-content.mjs` (line 8) still hardcodes this slug with the old summary ("A clearer web experience for a complex developer platform."). It isn't wired into any npm script, but running it would overwrite this project's company, role, summary and overview. Update or retire that entry before running the script again.
