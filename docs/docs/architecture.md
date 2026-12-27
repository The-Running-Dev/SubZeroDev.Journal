---
title: Architecture
sidebar_position: 3
---

# Architecture

The site is a small consumer overlay on a shared Docusaurus container image.
This keeps shared theme and build behavior centralized while allowing the blog
to own its content, routes, and deployment settings.

## Route Ownership

| Route | Source | Ownership |
| --- | --- | --- |
| `/` | `JournalHome.tsx` and generated post metadata | Sectioned home: Latest, the Stories and Software streams, Chronicles, and Topics |
| `/journal/` | `JournalDiscovery/Journal.tsx` | Searchable publication-order index; `?stream=stories` or `?stream=software` filters it |
| `/chronicles/` | `journal.config.json` and curated hub pages | Connected reading paths, grouped by stream |
| `/projects/` | `JournalDiscovery/index.tsx` | Narratives page: Game Engine and Neo project directory (route keeps its path; labelled "Narratives") |
| `/<slug>/` | Markdown under `docs/blog/` | Authored blog post |
| `/archive/` | Docusaurus blog archive | Chronological discovery |
| `/tags/` | `tags.yml` and `journal.config.json` | Topics grouped by subject |
| `/tags/<tag-permalink>/` | Post front matter and `docs/blog/tags.yml` | Tagged-post discovery |
| `/rss.xml`, `/atom.xml` | Docusaurus production build | Syndication feeds |
| `/blog/**` | Pages under `docs/src/pages/blog/` | Legacy-route compatibility |
| `/docs/` | `docs/docs/index.md` | Generated documentation landing page |
| `/docs/**` | Markdown under `docs/docs/` | Authored project documentation |

The local `docs/plugins/journal-discovery.cjs` plugin derives discovery data from
Docusaurus post metadata. `docs/journal.config.json` owns presentation groups,
Chronicle starting points, and compatibility indexes for retired tags. Topic
groups add no required post fields. Curated hub entries remain in their page
source under `docs/src/pages/`.

## Streams and Discovery Data

Every post belongs to one of two streams, **Stories** (life) or **Software**
(projects and engineering). `docs/journal.config.json` decides which:

- `streams.collectionStreams` maps each collection (Chronicle) to a stream;
- `streams.softwareTopics` lists topics that mark a post as Software;
- `streams.overrides` pins individual post slugs to a stream.

The plugin fails the build when a collection has no stream, so a new Chronicle
cannot be published without one.

## Layout Overlay

The site keeps its own theme overrides under `docs/src/theme/`:

| Component | Owns |
| --- | --- |
| `Navbar/` | The two-row masthead (SubZeroDev Journal identity and ecosystem links, then the menu and search) and the reading controls: text size and theme |
| `BlogLayout/` | Post-page columns. Recent posts and Contents are collapsible; Focus mode (on by default) collapses both while the bar above the post keeps them one click away |
| `Mermaid/` | Diagrams fit the column and open full screen with pan and zoom; the frame is refit after render so edges are not clipped |

The page gutter, reading width (about 82 characters of prose, with diagrams,
tables, and code at full width), and masthead are styled in
`docs/src/css/custom.css`.

## Clean Mode

Only documents reached with an actual referrer from the exact hostname
`subzerodev.com` activate clean mode. Direct entries, external referrers and
other subdomains remain unchanged. Internal client-side navigation retains
the active document's mode; a new document evaluates its own referrer.
The obsolete `subzerodev-journal-referrer` localStorage key is removed, never
read or written. There is no URL switch or persistent preference.

- `docs/clean-mode.json` holds the exact `referrers` and a `redactions` map.
  Each mask has the same length as its source word and replaces selected
  letters with asterisks. Matching is whole-word and case-insensitive; visible
  letters retain their original case, and spacing, punctuation and possessives
  are unchanged. Masking handles words split over inline elements while
  preserving the DOM structure. Code examples and editable fields are excluded.
- `docs/plugins/clean-mode.cjs` validates the configuration and inlines
  `docs/src/clean-mode/head.js` into every page's head.
- Qualifying documents show a spinner until hydration. The client module then
  masks visible text and reader-facing attributes, and masks later DOM updates.
  Non-qualifying documents neither hide nor mask their content.
- If the referrer is absent (including when a browser or referring site
  suppresses it), the Journal shows original content. This is a presentation
  preference, not access control.

The authored text, URLs, search index, feeds and link-preview cards are
unchanged. A direct new visit shows the original version.

## Build Boundary

The `docs/` directory is copied over the shared template during a build.
Repository files can configure Docusaurus and add content, but shared
components, theme behavior, and build scripts remain owned by the
[Docusaurus Template](https://github.com/The-Running-Dev/Docusaurus-Template).

Both local build references pin the same immutable container digest:

- `docs/Dockerfile`
- `docs.ps1`

CI does not use that image: `.github/workflows/docs.yml` calls the shared
`docs.yml` reusable workflow from `The-Running-Dev/GitHub-ActionTemplates`,
which builds on its own pinned build-agent image.

## Delivery

Pull requests run the documentation gate and a production build. A push to
`main` builds the same overlay and deploys the resulting static artifact to
GitHub Pages at the custom domain.

After each production build, `build/Test-DocumentationArtifact.ps1` verifies
the canonical routes, compatibility pages, archive, predefined tag pages, and
RSS and Atom feeds before the artifact can be uploaded.

The compatibility pages under `/blog/` emit an HTML meta refresh for clients
without JavaScript, repeat the redirect after hydration, and retain a visible
fallback link. Keep them while previously published links may still be in use.
