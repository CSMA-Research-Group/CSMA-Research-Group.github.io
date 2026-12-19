# CSMA Research Group Website

This repository contains the official website for **CSMA Research Group**, deployed through GitHub Pages.

The current release is **v2.0** (package version `2.0.0`), the bilingual English and Simplified Chinese edition. See the [v2.0 release notes](docs/releases/v2.0.md) and the earlier [v1.0 release notes](docs/releases/v1.0.md).

The site presents CSMA research on **Cognitive and Collaborative Intelligence**, with intelligent software engineering and robotics as its main research domains. Practical scenarios support evaluation, while multi-agent collaboration, knowledge, and human feedback connect the work across these areas. Content is maintained through structured data files so publications, projects, people, news, research areas, and resources can be updated without rewriting page templates.

## Tech Stack

- Vue 3
- Vite
- JavaScript
- CSS
- vue-router
- GitHub Pages

## Local Development

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Vite will print a local URL such as `http://localhost:5173/`. The English homepage is `/#/`; the Chinese homepage is `/#/zh`. Both versions include the full page hierarchy and detail pages.

To enable real footer visitor statistics locally, create `.env.local` from `.env.example` and point it at the deployed or local Worker:

```bash
VITE_VISITOR_API_BASE=https://your-worker-name.your-subdomain.workers.dev
```

If `VITE_VISITOR_API_BASE` is not configured or the API is unavailable, the footer globe keeps its visual shell but shows visitor statistics as unavailable and does not display fallback visitor counts or country markers.

When tracking succeeds, the Globe highlights the current visitor's approximate region and formats the clock with the visitor timezone returned by Cloudflare. It does not request browser GPS/location permission.

## Build

Create a production build:

```bash
npm test
npm run build
```

The generated site is written to `dist/`.

Preview the production build locally:

```bash
npm run preview
```

## Deployment to GitHub Pages

This repository is named `CSMA-Research-Group.github.io`, so GitHub Pages can serve it as an organization site.

Recommended deployment flow:

1. Update content in `src/data/`.
2. Place production assets in `src/assets/` or `public/`.
3. Run `npm test` and `npm run build`.
4. Review the generated site locally.
5. Commit and push changes manually after review.
6. Configure GitHub Pages to deploy from the intended branch or GitHub Actions workflow.

The router uses hash history for reliable static hosting on GitHub Pages without requiring a custom 404 fallback.

## Visitor Statistics Worker

The footer visitor globe can use the Cloudflare Worker + D1 backend in `workers/visitor-stats/`.

Worker setup summary:

```bash
cd workers/visitor-stats
cp wrangler.toml.example wrangler.toml
npx wrangler d1 create csma-visitor-stats
npx wrangler d1 execute csma-visitor-stats --remote --file=./schema.sql
npx wrangler secret put VISITOR_HASH_SALT
npx wrangler deploy
```

Set `ALLOWED_ORIGIN` in the Worker config for the production GitHub Pages domain, then set the frontend `VITE_VISITOR_API_BASE` to the deployed Worker URL. Never expose `VISITOR_HASH_SALT` in frontend variables or documentation. See `workers/visitor-stats/README.md` and `docs/visitor-stats.md` for the full API, privacy notes, fallback behavior, and local testing commands.

The GitHub Pages workflow does not deploy the Worker. Changes under `workers/visitor-stats/` require a separate, manually authorized `wrangler deploy` and an official-origin CORS check.

## Structured Content

Most public website content is stored in `src/data/`:

- `src/data/site.js`: group name, slogan, description, global collaboration invitation, contact, and navigation
- `src/data/researchAreas.js`: research directions and research highlights
- `src/data/researchPresentation.js`: presentation-only research titles, roles, and homepage ordering; canonical IDs remain in `researchAreas.js`
- `src/data/projects.js`: project prototypes, status, key ideas, links, figures, and related publications
- `src/data/proposalProjects.js`: the ongoing research projects shown beside publications on the homepage
- `src/data/systems.js`: paper-supporting systems, detail-page content, public links, and optional preview animations
- `src/data/publications.js`: publication metadata, tags, DOI/code/PDF links, summaries, and contribution highlights
- `src/data/people.js`: confirmed profiles and retained collaborator/alumni records
- `src/data/peopleHierarchy.js`: one public Members directory filtered to profiles with photos, full research interests, and homepage selection
- `src/data/news.js`: dated news entries, summaries, paper links, and optional illustrated articles
- `src/data/awards.js`: confirmed team awards, project introductions, certificate excerpts, and member relations
- `src/data/resources.js`: supplementary repository links and retained resource records
- `src/data/researchInsights.js`: Research Insights articles, group perspectives, and primary sources

## Homepage and detail pages

Both language versions cover the research vision, News, Publications, projects, Research directions, People, Resources, About, and the visitor globe. The English homepage retains its established layout. The Chinese homepage organizes the shared material into research progress, research questions, illustrated systems, ongoing projects, Research Insights, members, and global collaboration. Resources contains Research Applications and Research Insights, with individual system and article pages. The brand and the first navigation item, Home, both return Home in the current language. The founding date is `2022-07-20`, without a time.

Paper titles and More open `/publications/:id`; each paper links to its supporting system at `/projects/:id`. Resource names and More open the same system introductions. Portraits and names open `/people/:id`, where a personal homepage appears only when supplied. People uses one Members directory without advisor/student categories. The Chinese directory adds research-area filters and result counts. Only members with photos currently appear on the homepage, in the directory, and at individual profile routes; records awaiting photos remain in the source data.

Illustrated news opens `/news/:id` and its `/zh/news/:id` counterpart. The AIC 2026 and CMIT 2026 articles list the teams and supervisors and include expandable certificate excerpts. When a certificate omits the project name, use the award category as the section heading. Headlines and image previews on both homepages, News, and the annual archive open the corresponding article. Member honors link directly to the award section.

`src/proposal-layout.css` contains the approved layout refinements. Keep the original font, color, card, vision, and globe styles. On desktop, the visible title top and button bottoms align with the image frame; below 1180px, the hero stacks vertically. See [`docs/content-maintenance.md`](docs/content-maintenance.md) for the current content and link rules.

## Chinese and English content

The 39 English pages have 39 corresponding Chinese pages, using `/zh` before the same route path. An unboxed language icon opens a menu with English and 简体中文; selection switches language, closes the menu, and keeps the current detail page, query parameters, and section anchor. A bare site entry follows the last explicitly selected language when browser storage is available; explicit English or Chinese URLs always take precedence.

Facts, IDs, portraits, publication status, authorship, dates, and destinations remain shared in `src/data/`. Chinese display copy lives in `src/i18n/zh/`, grouped into interface, research, projects, people, publications, insights, and news. Dictionary keys are the English source text with whitespace normalized; update the corresponding key and Chinese translation whenever that source copy changes. Keep internal links in `LocaleLink.vue` so navigation stays in the selected language.

Formal publication titles retain their original spelling. Confirmed personal names use given name first and family name last, with each name part capitalized only at its first letter; multi-syllable given names stay together, such as Jiangping Huang. Apply the same display name in both languages. Papers also receive Chinese reading titles, abstracts, and contribution summaries. `PublicationTitle.vue` places the Chinese reading title first in Chinese lists and keeps the full official English title below; detail pages retain the official title as the main heading. Original paper figures and downloads are unchanged; their captions and alternative text are translated. Home and Research use the illustrated Chinese counterpart of the original English vision through `ChineseResearchVision.vue`, with interactive hotspots, gentle motion, and readable text links. `ImageViewer.vue` provides an in-page full-image dialog with fit/native-size views, keyboard dismissal, and focus restoration. Chinese typography and shared navigation layout are in `src/i18n.css`; the richer Chinese visual treatment is in `src/chinese-design.css`. See the [illustration record](docs/chinese-visual-design.md) for the asset, exact generation prompt, and interaction refinements.

See [中文版与双语维护](docs/bilingual-content.md) for routes, editing rules, and review steps. `tests/i18n.test.js` renders both versions to check page coverage, navigation, untranslated copy, member information, and publication status.

`ContactLink.vue` supplies the shared email, Weibo, X, and GitHub icons. Contact destinations remain intact, while visible copy, tooltips, and accessible labels omit raw email addresses and social account handles. Research-group identity is presented through its work, vision, mission, and global collaboration invitation; institutional affiliation is omitted from group and lead-member presentation and search metadata.

The Chinese edition uses a fuller academic homepage in `ChineseHome.vue`, while the English homepage retains its established layout. Both read the same research, publication, project, member, and news records. Chinese pages add genuine method diagrams, a member directory filtered by primary research area, richer system descriptions, and breadcrumbs. Facts and destinations stay aligned; presentation and summaries can differ. See [中文学术主页布局与中英文对齐](docs/chinese-academic-layout.md) for the current section mapping and maintenance rules. The bilingual checks also verify that Chinese homepage and resource anchors have valid English counterparts.

## Updating Publications

Edit `src/data/publications.js`. Each publication can include:

- `id`
- `title`
- `authors`
- `venue`
- `venueFullName`
- `year`
- `publicationDate`
- `conferenceDate`
- `location`
- `type`
- `doi`
- `pdf`
- `code`
- `tags`
- `abstractSummary`
- `contributionHighlights`
- `relatedProjectId`
- `systemId`
- `featured`

Only add verified publications. Do not invent papers, authors, venues, awards, grants, DOI values, code repositories, or PDF links. Leave `pdf` blank unless the group confirms that the PDF can be publicly hosted or linked.

## Updating Projects

Edit `src/data/proposalProjects.js` for ongoing research projects. Edit `src/data/systems.js` for supporting systems; some system records reuse confirmed content from `src/data/projects.js`. Preserve stable IDs and paper/system relations.

Use confirmed code, artifact, DOI, and demo links only. If a project link is not confirmed, use `linkPlaceholders` rather than publishing an uncertain URL.

## Updating People

Maintain confirmed profiles in the group-members section of `src/data/people.js`. Use the form `Givenname Familyname` (for example, `Junchen Lu`), without splitting a given name into separate syllables or using an all-capital family name. Expand initials only after checking an existing full-name record; keep IDs, route paths, and source-photo filenames stable. The visible directory follows the order profiles were added to the website: Jiangping Huang, Hao Chen, Zhirui Huang, Yihang Wang, Jiateng Guo, Weidong Yuan, Zhiwen Zhen, Changqing Wu, Shiyu Zhou, Junchen Lu, Juntong Ou, Zhirui Deng, Laixin Lu, Yujie Jiang, Gan Xiao, and Shunyan Wan. Append newly confirmed profiles after existing visible members, preserving the user-supplied order within each batch; photo-pending records do not determine display order. All sixteen have photos and supplied email addresses. Jiangping Huang, Shiyu Zhou, Junchen Lu, Juntong Ou, Laixin Lu, Yujie Jiang, Gan Xiao, and Shunyan Wan use portraits edited from their supplied photos with the built-in image-generation tool; the other portraits are unchanged copies of the supplied photos. Original source photos are preserved. Student portrait prompts and provenance are recorded in [the first portrait maintenance record](docs/member-portraits-20261029.md) and [the subsequent portrait record](docs/member-portraits-20261029-second-batch.md). The shared filter in `src/data/peopleHierarchy.js` controls homepage cards, the Members directory, and profile routes together. Keep full research interests on detail pages and only the primary direction on preview cards, and add the Chinese introduction to `src/i18n/zh/people.js`.

Jiangping Huang's interests are Artificial Intelligence, Intelligent Software Engineering, and Embodied Intelligence. Hao Chen studies explicit history in LLM-based program repair. Yihang Wang, Zhirui Huang, and Jiateng Guo work on Intelligent Robotics and Embodied Intelligence: Yihang Wang's introduction summarizes candidate coverage, clarification, and execution authorization in finite domains; Zhirui Huang's emphasizes task understanding and reliable action; Jiateng Guo's introduces perception, reasoning, and action in embodied agents. Keep introductions distinct without inventing publication status or transferring experimental results between people. All member email links display only `Email`; the supplied address belongs in the `mailto:` destination. Preserve collaborator and alumni records separately.

Use publication metadata for names, affiliations, and emails. Add homepage links only when the source reliably matches the same person by name, affiliation, email, and research area. Do not assume that every paper author is an internal CSMA member.

Weidong Yuan's profile at `/people/weidong-yuan` links to SemFaith through `relatedPublicationIds`. His introduction and research interests summarize that paper's work on semantic faithfulness in LLM-generated classical-to-modern Chinese restatements. The profile also records his user-confirmed project award under the Undergraduate Research Training Program; the project title, year, level, and his role have not been provided. His portrait is an unchanged copy of the supplied `Weidong_YUAN.jpg`; no degree, enrollment year, affiliation, or personal homepage is inferred.

Maintain certificate-backed team awards in `src/data/awards.js`, with profile copy in `src/i18n/zh/people.js` and article copy in `src/i18n/zh/news.js`. `memberIds` maps each award to confirmed member profiles; `newsId` links to its article, with the award ID as its section anchor. Profiles show an Honors and Awards section only when they have matching records. For CMIT 2026, Changqing Wu and Yihang Wang are members of the First Prize team for Yan Chu Bi Xing; Yihang Wang and Jiateng Guo are members of the Third Prize team for Shi Ying Da Tang. Do not infer team leadership from name order or create member profiles solely from a certificate roster.

## Updating News

Edit `src/data/news.js`. News entries should use confirmed dates, past tense for events that already happened, and structured fields such as `venue`, `location`, `type`, and `paperTitle`.

The homepage displays the latest entries from this data file; the News page displays the full archive.

The shared `newsPath` helper sends entries with `article` content to `/news/:id`, paper news to its `publicationId`, and entries without either destination to plain headings. `NewsImages.vue` displays certificate previews for illustrated award news. Add Chinese display copy to `src/i18n/zh/news.js`. Do not add separate More links or conference addresses to news cards. For certificates, publish only the user-approved cropped excerpts in `public/news/`; keep the originals outside the website. See [the certificate excerpt record](docs/news-awards-20261209.md).

## Paper PDFs and Overleaf Input

The ignored `tmp/` and `temp/` directories hold input material, not production assets.

Use `tmp/` for newly supplied paper PDFs, Overleaf exports, LaTeX files, BibTeX files, figures, images, and review notes that need to be inspected before website updates. Formal website resources should be moved or redrawn into:

- `src/assets/` for bundled images, SVG diagrams, and Vue-imported assets
- `public/` for files that should be served directly

Do not make production pages depend on `tmp/` paths.

## Figures and Diagrams

Paper figures or diagrams used on public pages should be clean, legible, and free from publisher watermarks or full-page screenshots. If paper figures are only available as PDF and cannot be loaded cleanly by Vue/Vite, redraw them as maintainable SVG assets under `src/assets/figures/`.

## Placeholder Notes

Use placeholders or blank fields for unconfirmed information. In particular, confirm before publishing:

- author homepages
- member photos
- personal biographies
- local paper PDFs
- project code links
- contact emails and office addresses
- school, college, and institutional profile details

All sixteen visible members have supplied photos and email links, with research introductions based on provided material. External personal homepages for members other than Jiangping Huang remain unprovided. Profiles without photos stay hidden, with their source records retained for future updates. Add supplied GIF or animated WebP previews through each system's optional `previewMedia` field; no animation is displayed while it is null.

SemFaith is Accepted at PRICAI 2026 (已录用 in Chinese). Its authors and GitHub link are confirmed, but no DOI or final publication details are available yet. The empty DOI is expected at this stage, not missing information to request. Keep its status as Accepted and its Paper entry as Coming soon (待公开 in Chinese); add publication details only after they are officially available and confirmed.

## Verification Policy

Publication and people data should be manually checked before release. Do not invent unverified publication, member, collaborator, award, grant, affiliation, news, or result information. The user reviews the final diff and runs the final Git workflow manually.

Do not commit or push automatically from this repository.

## Maintenance Guides

- [`docs/content-maintenance.md`](docs/content-maintenance.md): approved homepage layout, detail-page links, profile placeholders, and animation fields
- [`docs/site-maintenance.md`](docs/site-maintenance.md): structured content, Interactive Research Vision, assets, responsive QA, and safe Git workflow
- [`docs/deployment.md`](docs/deployment.md): GitHub Pages build pipeline, Vite base, environment variables, and production checks
- [`docs/visitor-stats.md`](docs/visitor-stats.md): frontend → Worker → D1 data flow, privacy, CORS, API behavior, and Globe maintenance
