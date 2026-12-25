# Jake Thornton-Bowen — interactive CV

A two-page A4 CV that restyles itself for the company reading it.

- **Company themes**: Default, Anduril, Anthropic, Atlassian, Canva, Everlab, finguide (Jake's own app), Google, Linear, Mitti, Notion, Relevance AI, Remitly, Stripe and Uber. Colours were
  sampled from each company's live site (Google's are its standard brand and Material colours); proprietary typefaces are swapped for the closest open
  font (see the header of `src/styles/themes.css`).
- **Focus modes**: Engineering (the default), Growth, Balanced. Each changes which phrases are bold, the order
  of the Summary and Skills sections, and the headline role/kicker.
- **Download PDF**: prints exactly what's on screen (vector, selectable text), named
  `Jake-Thornton-Bowen-CV-<Theme>-<Focus>.pdf` (the default Engineering view omits the focus suffix). Phones and
  tablets print with their own page margins, which spills each A4 sheet onto a blank page, so on touch devices the
  button downloads the matching PDF that CI built and checked instead (`pdf/` on the deployed site).
- **Shareable state**: `?theme=atlassian&focus=growth` opens straight into that view.

The CV stays centred and the controls sit in a panel in the right-hand gutter (it stays put while the pages scroll): a Theme
dropdown, a Focus switch and Download PDF. Below 1200px wide they collapse into a floating
"Customise" button that opens the same panel as a sheet.

Keyboard: `T` / `Shift+T` cycle themes, `F` / `Shift+F` cycle focus, `P` downloads the PDF.

## Tailored links, analytics and metric notes

- **Tailored links**: add `for=` to any link, e.g.
  `…/?theme=atlassian&focus=growth&for=Atlassian`. The header shows "Prepared for Atlassian".
- **Analytics** (Umami, cookieless): create a free site at cloud.umami.is, then add its website
  ID as a repo Actions variable `UMAMI_WEBSITE_ID`. Events: `Visit`, `Theme`, `Focus`,
  `PDF download`, `Metric note`, each tagged with `for`. Off locally and when the ID is unset
  (events are logged to the console in dev instead).
- **Metric notes**: "how this was measured" popovers on key numbers, written in `metricNotes`
  in `src/content/cv.ts`. Notes that still contain a `{{placeholder}}` only appear in `npm run dev`,
  never on the deployed site.

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # content/state unit tests
npm run lint       # Atlassian Design System Stylelint (Atlassian theme) + ESLint plugins
npm run pdf        # builds, renders all 45 theme × focus PDFs to exports/, asserts each is 2 pages
npm run og         # renders the link-preview intro slide (finguide style) to public/og-image.jpg
npm run ads:tokens # regenerate src/styles/ads-tokens.css from @atlaskit/tokens
```

The Atlassian theme is built with the Atlassian Design System. Agents get its MCP server from `.mcp.json`
(Claude Code) and `.codex/config.toml` (Codex); `AGENTS.md` says when to use it.

## Editing the CV

All copy lives in `src/content/cv.ts`. Inline markup:

| Markup | Meaning |
|---|---|
| `**text**` | always bold |
| `[[text\|b,g,e]]` | bold only in the listed focuses (b = Balanced, g = Growth, e = Engineering) |
| `{{text}}` | placeholder still to fill in (orange italic, dashed underline, in every theme) |
| `[text](https://…)` | link |

Section order per focus is the `order` object in the same file; headline role/kicker per focus is
`headlines`.

Skill groups are `SkillGroup` entries, each shown as a card: `skills` is a list of sets (each set a comma list,
shown as its own block in the card), `titles` gives each set its run-in subtitle ("Delivery: …"), and `omit` hides
keywords and logos under a focus; logos are `stackLogos` entries in `src/content/icons.ts`. Each theme can colour
the cards by group with `--skill-card` and `--skill-chip` on `.skill-group[data-skill]`.

## How pages stay on A4

Each `.page` is a fixed 210 × 297mm sheet. `src/fit.ts` measures the content in the desktop
layout and applies a uniform CSS `zoom` (typically 97–100%) when a theme's fonts or a focus make it
run long, so the screen, the PDF and every theme stay exactly two pages. `npm run pdf` fails if any
combination spills or clips.

PDF-safe styling notes (Chrome → Preview/Quick Look): header gradients must be linear with opaque,
distinct stops, and nothing on the page may use `mix-blend-mode` in print — either makes Apple's
renderer flatten the gradient.

## Works without JavaScript

The build pre-renders the default CV (Default theme, Engineering emphasis) into `index.html` (the `prerender-cv` plugin in `vite.config.ts`),
so crawlers, link previews and no-JS readers see the full CV. A small inline script in `<head>` applies
the theme/emphasis from the link or saved preference before first paint; its theme/focus lists are
checked against `src/types.ts` by `tests/prepaint.test.ts`.

## Deploy

`.github/workflows/deploy.yml` builds and publishes `dist/` to GitHub Pages on every push to `main`
(enable Pages → "GitHub Actions" in the repo settings once). The 45 PDFs from the PDF check ship with it under
`dist/pdf/`, for the Download PDF button on touch devices.
