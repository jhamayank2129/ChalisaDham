# DevPaath wording review

Date: 15 November 2026. Target: D:/ChalisaDham/ChalisaDham. Local editorial changes only.

## What the review found

The page names and deity greetings were recognisable, but surrounding copy often sounded like a software feature list or generic wellness advertising. Font-size promotion appeared in the homepage, search/social descriptions, Aarti metadata and reading guides. Several sections repeated the same copy/save instructions instead of explaining the prayer. Terms such as edition, verified text, reading options and experience put publishing details ahead of the reader's purpose.

The review covered the homepage, navigation/footer, artwork captions, both collection interfaces, all ten Chalisa introductions/descriptions/guides, the shared templates for all 69 Aarti descriptions/readers, empty states, the 404 page, and reader messages. Font controls and their accessible labels remain available in the reader. No font-size promotion remains in surrounding website copy.

## Research references

These were qualitative editorial references, not a survey of all religious websites or proof of what every devotee prefers:

- [BhaktiBharat Aarti collection](https://www.bhaktibharat.com/aarti): familiar Aarti names and opening words help readers recognise the prayer.
- [BhaktiBharat Chalisa collection](https://www.bhaktibharat.com/chalisa): short prayer labels and recognisable openings, rather than software-feature headlines.
- [Om Jai Jagdish Hare](https://www.bhaktibharat.com/aarti/om-jai-jagdish-hare): the prayer's identity comes first; reader controls remain separate.
- [Shiv Chalisa](https://www.bhaktibharat.com/chalisa/shiv-chalisa): brief devotional context before the text.
- [Drik Panchang Aarti collection](https://www.drikpanchang.com/lyrics/aarti/aarti-collection.html): direct collection naming, deity grouping and prayer-first navigation.
- [Drik Panchang Ganesh Aarti](https://www.drikpanchang.com/lyrics/aarti/shree-ganesh/jay-ganesh-aarti.html?lang=hi): recognisable Ganesh Aarti name and words, with font controls placed near the prayer.
- [Neem Karoli Baba Ashram Hanuman Chalisa](https://nkbashram.org/hanuman-chalisa): specific devotional context centred on the prayer.
- [Sanskrit Documents Hindi collection](https://www.sanskritdocuments.org/hindi/): a straightforward explanation of the collection and its contents.
- [Google reader-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content): write for the reader's purpose, retain useful detail, and do not manufacture extra words or expertise merely for search visibility.

The attempted Isha, HinduBhagwan and GOV.UK pages were not retrievable as substantive articles, so no findings were attributed to their contents. No competitor prose, prayer text, translation or authorship claim was imported.

## Editorial decisions

| Area | Previous approach | Revised approach |
|---|---|---|
| Homepage | Aasan experience; reading options; repeated font-size instructions | Aapke roz ke paath ke liye; real prayer names; actual collection counts |
| Hero artwork | Apne liye ek pal; Sukoon ke thoda aur kareeb | Existing familiar devotional greetings such as Jai Bajrang Bali and Jai Shri Ram |
| Navigation | Longer collection labels and a decorative outbound arrow | Short Chalisa / Aarti links and DevPaath ke baare mein |
| Search descriptions | Font, copy and save feature lists | What prayer is here, who it honours, its dohas/chaupaiyan or relevant devotional context |
| Aarti discovery | Formal search instructions | Naam ya shuruaat ke bol; Kiski Aarti? |
| Reading guides | Repeated toolbar manual on every page | A short explanation of that prayer, one relevant question and a brief variation note |
| Trust wording | Verified text / Verified paath | Poora Hindi paath, without implying expert certification |
| Missing page | A metaphor about a road changing direction | Yeh page nahi mila |

All wording is original Roman Hindi. Existing search-friendly title/H1 patterns remain unchanged, along with canonical URLs, structured-data relationships and the DevPaath identity. Description changes flow to social tags and JSON-LD through the existing shared helpers.

## Small style guide for future additions

- Start with the prayer or the action the reader needs. Prefer poora paath, padhein, dhoondhein and simple everyday sentences.
- Keep familiar names, jaikaras and prayer openings. Do not invent religious claims or change verse wording to suit a marketing voice.
- Use English where it is ordinary and useful, such as search, save or lyrics. Avoid both heavy Sanskritised instructions and forced English marketing language.
- Mention a feature where it helps someone use it. Font-size wording belongs only to A+/A− controls, not homepage or search descriptions.
- Explain genuine differences between prayer versions simply. Keep detailed source provenance, editorial procedures and fingerprints in the review documents.
- Avoid guaranteed blessings, outcomes, popularity rankings, invented testimony and invented first-hand expertise.

## Preservation and validation

The pre-review snapshot preserves the entire existing Aarti merge. Chalisa and Aarti prayer files, catalogue metadata, fingerprints, deity greetings, routes, bookmark logic, dependency versions, security configuration and styling are outside this editorial change. The reader's copy/share/save/font/layout handlers remain unchanged; only its unused pending-state wording was simplified.

Validation uses the current target sources in a separate build folder, because a development server is already listening on port 3000. Existing type checks, six reader tests, full static build, original export/SEO/security checks and Aarti checks are rerun. A separate rendered-output audit checks all 81 sitemap pages for font-size promotion in visible prose and metadata, while retaining accessible font controls on the 79 prayer readers. Browser checks review the homepage, a Chalisa reader, Aarti discovery/reader, saved-state messages, mobile navigation and font controls.

## Completed validation

- Type checking passed against the current target sources.
- All six existing reader regression tests passed, covering the ten Chalisas, 69 Aartis, mixed bookmarks and copy/share/save behaviour.
- Production build and full export verification passed for https://devpaath.com, including existing security, SEO and Aarti fingerprint checks.
- An independent exported-output audit checked all 81 sitemap pages: zero font-size promotions in visible prose or search/social descriptions; accessible A+/A− controls retained on all 79 prayer readers.
- Byte comparisons confirmed unchanged prayer files, catalogues, fingerprints, routes, bookmark logic, dependency versions, security settings and CSS. Reader copy/share/save/layout handlers were also compared structurally and are unchanged.
- Browser review passed for revised desktop/mobile copy, navigation, Chalisa search, Aarti deity/opening-line search, copying, save feedback and working font controls. No console warnings or errors were reported.
- The source workspace in C: was not edited. No installs, commits, pushes or deployments were performed.

## Files changed in this wording pass

- README.md
- src/app/aarti/page.tsx
- src/app/aarti/[slug]/page.tsx
- src/app/chalisa/[slug]/page.tsx
- src/app/not-found.tsx
- src/app/page.tsx
- src/components/AartiLibrary.tsx
- src/components/ContentNotice.tsx
- src/components/HeroScene.tsx
- src/components/Library.tsx
- src/components/Reader.tsx
- src/components/ReadingGuide.tsx
- src/components/Shell.tsx
- src/data/page-content.ts
- src/lib/aarti-seo.ts
- src/lib/content.ts
- COPY-REVIEW.md
