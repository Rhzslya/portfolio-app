# Building the portfolio on Google Sites

A step-by-step kit to rebuild this Next.js portfolio on Google Sites, keeping the same look: near-black background `#070606`, amber accent `#D97706`, gray text, Geist font.

- `content.md` — all text, ready to paste
- `embeds/*.html` — paste into **Insert → Embed → Embed code**

| Embed | Used on | Suggested height |
|---|---|---|
| `hero.html` | Home (top) | ~420 px |
| `stats.html` | Home | ~170 px |
| `tech-stack.html` | Home, About | ~200 px |
| `featured-projects.html` | Home | ~480 px desktop |
| `projects.html` | Projects | ~1500 px desktop |

Project screenshots and the CV load from jsDelivr (`cdn.jsdelivr.net/gh/Rhzslya/portfolio-app@main/public/...`), so the GitHub repo must stay **public**. Tech-stack logos come from the Devicon set on jsDelivr (square logos read better on a dark background than the wordmarks in `public/assets/stacks/`). jsDelivr caches for up to 12 hours: a new screenshot pushed to `main` can take that long to show.

---

## 1. Create the site

1. Go to https://sites.google.com → **Blank site**.
2. Top left, name it `Rizqi Sabilla` (this is the file name in Drive) and type the same in **Enter site name**.
3. **Themes** (right panel) → pick **Simple** or **Vision** → choose the **dark** color variant.
   - Click **Customize** → set the theme color to `#D97706`, font style to a sans one (e.g. "Simple").
   - The embeds have their own black background; a dark theme makes the seams disappear.
4. **Settings (⚙) → Navigation**: Mode **Top**, Color "Transparent".
5. **Settings → Brand images**: upload `src/app/favicon.ico` as the favicon (convert to PNG if Sites refuses it).

## 2. Create the pages

**Pages** panel → **+** → add, in this order: `Home` (already there), `Projects`, `About`, `Contact`.
These become the top navigation automatically.

## 3. Home page

1. Hover the header → **Header type: Title only**, then delete the header title text (the hero embed replaces it). Or remove the header entirely.
2. **Insert → Embed → Embed code** → paste `embeds/hero.html` → **Next → Insert**. Drag the block to full width and ~420 px tall.
3. Below it, embed `embeds/stats.html` (~170 px).
4. Embed `embeds/tech-stack.html` (~200 px).
5. Add a **Text box**: "Featured Projects" (Heading) + intro line from `content.md`.
6. Embed `embeds/featured-projects.html` (~480 px).
7. Section with a **Button** "Get In Touch" → link to the Contact page.

Tip: to change which projects are featured, edit `var ONLY = [...]` at the top of the script in `featured-projects.html`.

## 4. Projects page

**Option A (looks closest to the portfolio):** Title text + intro, then embed `embeds/projects.html` at full width (~1500 px desktop).

**Option B (native, easier to edit, better on phones):** for each project, use the layout **Insert → Layouts → image left + text right**:
- Image: upload from `public/project/<name>.png`
- Text: title (Heading), description, stack line in small text
- Button: "Visit site" → project link (from `content.md`)

If the embed looks cut off on mobile, switch to Option B. Google Sites embed blocks have a fixed height; on narrow screens the cards stack and need more height than on desktop.

## 5. About page

1. Header: **Banner**, background image dark (or a solid color).
2. Text box: the "About Me" copy from `content.md`.
3. Embed `tech-stack.html` again, or use the "What I work with" list.
4. Resume: upload `public/resume/rizqisabilla.pdf` to Google Drive → **Insert → Drive** → pick the PDF (shows an inline preview) + a **Button** "Download CV" linking to the Drive file. Share the PDF as "Anyone with the link: Viewer".

## 6. Contact page

1. Text box: "Get In Touch" + intro.
2. Email / Location lines from `content.md`.
3. **Insert → Social links**: LinkedIn, GitHub, Instagram (Sites picks icons automatically).
4. **Insert → Map** → search "South Tangerang" (city level, not the street address).
5. Optional: **Insert → Forms** with a Google Form (Name, Email, Message) so people can contact you without seeing your email.

## 7. Footer

Hover the bottom of any page → **Edit footer** → paste the footer line from `content.md`. It's shared across all pages.

## 8. Publish

1. **Preview (👁)** → check phone, tablet and desktop. Resize embed blocks if anything is clipped.
2. **Publish** → web address e.g. `sites.google.com/view/rizqisabilla`.
3. **Who can view my published site:** Anyone.
4. Leave "Request public search engines to not display my site" **off** so it gets indexed.
5. Optional custom domain: Settings → Custom domains.

## Updating later

- New project: add it to `src/utils/ProjectList/index.ts` *and* the `items` list in `embeds/projects.html`, push the screenshot to `public/project/`, then re-paste the embed (Sites stores a copy of the code; it does not re-read the file).
