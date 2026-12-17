# website-dev: website evaluation and working guide

Last reviewed: December 17, 2026 (Hawker production and enquiries).

## Purpose

This workspace brings together our website experiments and independent website projects. Our aim is to give each business or artist a clear, distinctive online presence that shows the care behind their work. Keep this document current when a project, preference, repository, or publishing workflow changes.

The workspace folder is `C:\Users\Admin\Documents\ChatGPT\website-dev`, previously `Beat_website`. The user completed the rename on December 15, 2026; the actual name is `website-dev` (singular). A compatibility junction at the old `Beat_website` path points to the same folder because browser tools in this existing chat still start from the old path. Use `website-dev` as the canonical location. A folder rename does not rename GitHub repositories or publish a website.

## What we have built

| Location | Website and structure | Evaluation and remaining considerations |
| --- | --- | --- |
| `index.html`, `styles.css`, `app.js`, `catalog.js` | Afterhours beat catalog. Static page, search and genre filters, generated demo audio, share links, and an audio player. | A useful lightweight music catalog with a dark, cream, and lime identity. Demo previews must stay labelled; replace them with approved artist tracks before presenting them as releases. These files are currently untracked in the outer repository. |
| `nightlife/` | A nightlife-inspired music interface plus `discover.html`, `discover.css`, and `discover.js`. Uses the shared `../catalog.js`. | A distinct app-style exploration with category navigation and a listening journal. It still contains bracketed placeholder names and copy. It depends on its parent catalog, so the folder is not a self-contained deployment. Do not describe it as production-ready or publish placeholders as real events or listening entries. |
| `docs/` | CREM-A-REE goat dairy website: `index.html`, `site.css`, `site.js`, and local photographs in `assets/`. Product presentation, story, example retailer search, and mobile menu. | Warm editorial typography and real farm imagery suit a craft business. Example products, retailer availability, and wholesale details need business confirmation where labelled pending. Keep labels honest. The outer repository tracks this site. A fetched GitHub Pages workflow uploads the repository root (`path: '.'`) rather than `docs/`; confirm the intended public entry point before treating publishing as verified. |
| `su-artist/` | Su artist site. `index.html` is a template; `build.mjs` generates `dist/` from `images/`, `audio/`, and `text/`. Includes a GitHub Pages workflow. | Content folders make updates approachable without a framework. Captions, numeric filename ordering, and approved public links control the output. The built `dist/` page is the preview target. Embedded Instagram content depends on the external service. |
| `Hawker-website-page/` | Hawker small business website and social media services. Static homepage, `our-goal.html`, shared `styles.css`, page-specific `our-goal.css`, interactions in `app.js`, contact configuration in `config.js`, and a local `server.mjs`. | The most developed service-business direction in this conversation. Cream, charcoal, burnt orange, and muted green; large titles; original concept previews; clear services, process, FAQs, and enquiries. The mission page explains helping smaller businesses show their craft and build an authentic online presence. |
| `greensboro-lead-previews/` | Independent private concept workbench: source JSON, a static page generator, individual one-page concepts, a review dashboard, research notes, and a loopback-only preview server. | Keep this repository and its contents private. Its own README, verification report, and handoff document describe the current review. Raw source exports are ignored locally. The outer repository also ignores this directory so lead data cannot be staged accidentally into the public dairy project. |
| `.site-preview/` | Separate local preview checkout with built CREM-A-REE assets in `dist/`. | Treat as preview tooling, not the canonical website source. No remote is configured in the reviewed checkout. Do not stage generated copies into another project by accident. |
| `.cremaree-photo-review/` | Downloaded review images and a contact sheet. | Working reference material, not an independent website or deployment source. Keep reference material separate from approved production assets. |
| `HVAC-website/` | Comfortmax residential HVAC site: `index.html`, `styles.css`, `script.js`, and local photos in `assets/`. Service cards, photo gallery, example reviews, estimate and service-request forms. | A light, blue-accented service-business direction with editorial headings and practical navigation. Gallery controls respect reduced motion. Forms explicitly remain preview-only and do not send requests. The displayed phone number and sample reviews need approved business content before launch. The README currently contains only the project title. Initially inaccessible in the sandbox; the supplied files were subsequently reviewed with the required filesystem access. |

## Repository boundaries

The workspace is not a clean single-repository collection. Identify the repository that owns a change before editing or staging it.

| Repository root | Remote observed | Notes |
| --- | --- | --- |
| Workspace root | `origin`: `https://github.com/owusuT/CREM-A-REE.git` | Currently tracks the dairy site in `docs/`. The root README describes CREM-A-REE, not the whole collection. The root currently also has unrelated untracked projects and a deleted tracked root logo. Preserve those changes unless explicitly asked to handle them. |
| `Hawker-website-page/` | `origin`: `https://github.com/owusuT/Hawker-website-page.git` | Independent repository, branch `main`. Recent page and text-size changes have been pushed. |
| `su-artist/` | `origin`: `https://github.com/owusuT/Artist-Page.git`; `sualphaice`: `https://github.com/SuAlphaice/Artist-Page.git` | Independent repository. The observed tracking branch is `sualphaice/main`. Check the intended destination rather than assuming `origin` is the publishing remote. |
| `HVAC-website/` | `origin`: `https://github.com/owusuT/HVAC-website.git` | Independent repository on `main`, tracking `origin/main`. Four untracked photo assets were present before this documentation task; preserve them without staging them incidentally. |

Remote and deployment settings can change. Inspect live Git configuration each time. Never push the outer repository's history to a nested site's remote or add a nested repository as a submodule unintentionally.

## How we like our websites

- Give each brand its own character. We have used dark music sites, a warm farm-and-craft site, and a light editorial service site. There is no mandatory palette for every project.
- Prefer confident typography, strong hierarchy, generous spacing, warm accents, and deliberate imagery or original illustrations. Pair expressive serif emphasis with readable sans-serif body text where it suits the brand.
- Explain what the business does, who it helps, and what visitors can do next. Use plain, warm copy that respects the business owner's work and personality.
- Help smaller businesses show their craft, process, story, and care. Build with them, agree on scope, and leave room for growth. Do not promise guaranteed leads, rankings, or business results.
- Keep secondary text legible. The user specifically requested larger hero captions, the social sticker subtitle, the supporting tagline, and the scroll prompt on Hawker. Treat readability as a requirement, including labels and notes.
- Make layouts work at narrow widths. Navigation, buttons, and forms should wrap or stack without clipping or horizontal scrolling. Keep page content and calls to action readable at 320px and 390px as well as desktop widths.
- Use clear navigation between separate pages, an active-page indication where helpful, visible keyboard focus, semantic headings, descriptive labels, meaningful image alternatives, and reduced-motion support.
- Use actual client-approved content where available. Clearly mark concept brands, sample listings, placeholder content, and generated audio. Never invent client work, testimonials, statistics, affiliations, or social profiles.
- Build real interactions. Buttons must perform a useful action, and forms must accurately explain whether they send, download, or open another app.

## How we structure sites

Start with plain HTML, CSS, and JavaScript when they meet the brief. Introduce a framework, package, backend, or build system only when the project needs it.

Keep independently published sites in their own folder and repository. Use relative URLs so static hosting under a repository path works. Keep common brand styles shared across pages, with page-specific styles where useful. Keep text, media, configuration, source, and generated output easy to distinguish.

Hawker uses `index.html` for the landing page, `our-goal.html` for the mission, `styles.css` for shared styling, `our-goal.css` for the mission layout, `app.js` for homepage interactions, and `config.js` for the enquiry address. Add public assets to `public-files.mjs`. The local server uses this list, and the production build copies the same files into `dist/`.

Su is a useful content-driven reference: edit `images/`, `audio/`, and `text/`, then run `node build.mjs`. Preview and deploy the generated `dist/` output. Keep private masters and unapproved media off the public site.

Hawker's enquiry form currently opens an email draft addressed to `support@hawkerweb.in`; the visitor must send it. A text download is the fallback. Drafts use the current browser tab's session storage. This is not an automatic submission backend, and the interface must not claim an enquiry was sent.

## Required workflow: check, update GitHub, verify

For every website task, complete the following before reporting completion:

1. Read `AGENTS.md`, this guide when available, and the site's README. Check the current branch, remotes, tracking branch, and working-tree changes in the correct repository. Preserve unrelated edits and deletions.
2. Fetch the intended remote when network access is available. Compare the local branch and remote before editing or pushing. Integrate incoming work safely; do not discard it, force-push, or reset user changes. If there is divergence, review and reconcile it without overwriting either side.
3. Implement the requested change and review it against the brief and our preferences. Look for missing copy, broken links, misleading claims, inaccessible controls, mobile overflow, missing assets, and unfinished interactions. Fix issues caused by the change before finishing. Record unrelated issues without silently expanding the task.
4. Run appropriate checks. For Hawker use `npm run check`; for Su use `node build.mjs`. For visual or interactive changes, inspect the affected page in a browser at desktop and narrow mobile widths, exercise the relevant navigation and controls, and check for console errors. Documentation-only changes need a content and diff review, not unnecessary UI testing.
5. Review the final diff and run `git diff --check`. Update documentation when structure, behaviour, preferences, or deployment instructions change. Stage only the files belonging to the task in the correct repository; avoid a blanket `git add .` in this mixed workspace.
6. Commit completed authorized changes and push them to the correct existing GitHub remote and branch. Keeping GitHub updated is the user's standing instruction for this workspace; do not leave completed work local by default or repeatedly ask whether to push. If the user explicitly asks for a local-only change, follow that exception.
7. Verify the push succeeded by comparing the local commit with the intended remote branch, then check `git status` for remaining task files and unexpected changes. If nothing changed, verify and report that no commit or push was needed. Never create empty commits just to satisfy this rule.
8. If a build or deployment is configured and relevant to the change, check its outcome. A successful push proves that source reached GitHub, not that a public website is live or healthy. If deployment is not configured or cannot be checked, state that clearly.
9. Report what changed, what was checked, and whether GitHub was updated. If authentication, permissions, networking, conflicts, or an inaccessible folder block completion, report the exact remaining blocker and preserve the work. Do not claim success without evidence.

This workflow applies whenever work is performed. It does not create an unattended monitoring schedule or guarantee that GitHub will be checked while no task is running.

## Current evaluation and next improvements

The collection demonstrates a useful preference for lightweight sites with strong brand presentation and direct interactions. Hawker adds a consistent multi-page structure, an explicit mission, concept disclosures, and a practical enquiry flow. Its previous browser checks covered desktop, 390px, and 320px layouts, navigation, FAQ controls, concept dialogs, and enquiry draft persistence.

The main organisational issue is the outer CREM-A-REE repository containing unrelated local and nested projects. The completed workspace rename and this inventory clarify that boundary, but moving repositories or changing their publishing setup is a separate task. Do not reorganise history as part of an ordinary design edit. The user completed the folder rename after Windows denied the initial attempt. The old physical folder was renamed; a compatibility junction now supports tools tied to the old path. Use `website-dev` for future commands and open this folder in Codex. Treat the junction as an alias, not a second checkout or a backup.

Future priorities are business-approved content for incomplete examples, readable secondary typography, confirmation of each project's actual deployment destination, and a fuller HVAC README plus review of its navigation targets and production enquiry connection. These are recorded considerations, not a claim that every site has passed a fresh full production audit today.

### Hawker launch record — December 17, 2026

- **Production repair.** The homepage returned HTTP 500. The Vercel runtime log showed `ReferenceError: document is not defined` because Node ran the browser script. Commit [a66f631](https://github.com/owusuT/Hawker-website-page/commit/a66f631) added a static build. Vercel project `hawker-website-page` builds from `main` with `framework: null`, `npm run build`, and output directory `dist`. Both pages and all five supporting assets returned HTTP 200 after deployment.
- **Domain and HTTPS.** Hostinger manages DNS for `hawkerweb.in`. The root A record previously pointed to the parking address `2.57.91.91`. The final addresses were `216.198.79.1` and `64.29.17.1`, both at `@` with a 60-second TTL. Vercel reported valid DNS and issued an automatically renewing certificate. The [homepage](https://hawkerweb.in/) and [Our Goal](https://hawkerweb.in/our-goal.html) both loaded over HTTPS.
- **Customer enquiries.** Commit [0072cfc](https://github.com/owusuT/Hawker-website-page/commit/0072cfc) switched the homepage contact link and enquiry draft to `support@hawkerweb.in`. The published link was verified on desktop and at 320 px. Mailbox delivery still needs a separate email test.

For the manual procedure, see the [illustrated Hawker website guide](Hawker-website-guide.pdf).

### GitHub verification during the December 15 review

The root, Hawker, Su, and HVAC documentation commits were pushed and their local commits were compared with the actual remote `main` refs. All four matched. Existing unrelated files and deletions were preserved. GitHub CLI was switched to the saved `owusuT` account at the user's request.

The Su fork's Pages run for commit `b520d8e` failed at deployment because no artifact named `github-pages` was found. That is a deployment blocker, not a failed source push. CREM-A-REE and HVAC workflow runs were still in progress at the last check. No Actions runs were returned for Hawker. Do not describe these observations as confirmation that all sites are deployed; check current runs again when publishing is the task.
