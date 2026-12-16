# Google Sites kit: manga theme

An anime-inspired version of the portfolio, styled like a printed manga: paper background, thick ink panels, speedlines, screentone dots, speech bubbles and a single red accent. All artwork is CSS and text; no characters or art from existing anime.

- `content.md` — page titles, narrator lines and copy
- `embeds/*.html` — paste into **Insert → Embed → Embed code**

| Embed | Page | Height (desktop) | Height (if you check on phone) |
|---|---|---|---|
| `cover.html` | Cover | 560 px | 560 px |
| `power-stats.html` | Cover | 260 px | 260 px |
| `skills.html` | Cover or Profile | 420 px | ~720 px |
| `featured-episodes.html` | Cover | 560 px | ~1500 px |
| `episodes.html` | Episodes | 1900 px | ~4600 px |
| `profile.html` | Profile | 400 px | ~720 px |
| `next-episode.html` | Contact | 420 px | ~560 px |

Google Sites embed blocks keep one fixed height. On phones the panels stack and need more room; the content then scrolls inside the block. If that bothers you on the Episodes page, use the native fallback in step 4.

**Palette:** paper `#FAF7F0` · ink `#111111` · red `#E0262B`
**Fonts (loaded by the embeds):** Bangers for titles and sound effects, Zen Kaku Gothic New for body text and Japanese.

---

## 1. Create the site

1. https://sites.google.com → **Blank site**. Name it `Rizqi Sabilla` and set the site name to `RIZQI SABILLA · Vol. 01`.
2. **Themes → Simple**, light variant. **Customize**: color `#E0262B`, font style "Simple".
3. Page background: in each section, **Section background → Emphasis 1** gives a light gray. For an exact match with the embeds, pick **Image** and upload a plain `#FAF7F0` square, or leave it white (the embeds have their own paper color and a thin margin, so white still looks fine).
4. **Settings → Navigation**: Mode **Top**.
5. **Settings → Brand images**: logo is optional. A red square with 「開」 works as a favicon if you want one.

## 2. Pages

**Pages** panel: rename `Home` to `Cover`, then add `Episodes`, `Profile`, `Contact`.

## 3. Cover (Home)

1. Header type **Title only**, then remove the title text; `cover.html` is the hero.
2. Embed `cover.html` at full width, 560 px.
3. Embed `power-stats.html`, 260 px.
4. Embed `skills.html`, 420 px.
5. Optional text box "PREVIOUSLY ON…" from `content.md`.
6. Embed `featured-episodes.html`, 560 px. To pick other projects, edit `var ONLY = [...]` at the top of its script.
7. Button `READ ALL EPISODES →` linking to Episodes.

## 4. Episodes

1. Text box: **EPISODE GUIDE** + narrator line.
2. Embed `episodes.html`, full width, ~1900 px.

**Native fallback (better on phones):** for each project use **Insert → Layouts** (image + text). Upload the screenshot from `public/project/`, paste the title and logline from `content.md`, add a button "WATCH NOW" with the link. Set the section background to Emphasis 2 to mimic a dark panel.

## 5. Profile

1. Embed `profile.html`, ~400 px.
2. Text box **ORIGIN STORY** from `content.md`.
3. Optional: your own photo (**Insert → Images**). Give it a thick look by placing it in a section with dark background.
4. Upload `public/resume/rizqisabilla.pdf` to Drive (share: Anyone with the link, Viewer) → **Insert → Drive** for a preview, plus a `DOWNLOAD CV` button.

## 6. Contact

1. Embed `next-episode.html`, ~420 px.
2. Optional **Insert → Forms**: a Google Form titled "Send a fan letter".
3. Optional **Insert → Map** → "South Tangerang".

## 7. Footer and publish

1. **Edit footer** on any page → footer line from `content.md`.
2. **Preview** → check phone, tablet, desktop; adjust embed heights.
3. **Publish** → e.g. `sites.google.com/view/rizqisabilla`, visible to Anyone, search indexing on.

## Notes

- Project screenshots and the CV load from jsDelivr (`cdn.jsdelivr.net/gh/Rhzslya/portfolio-app@main/public/...`); the GitHub repo must stay public. New screenshots can take up to 12 hours to appear.
- Logos come from Devicon on jsDelivr. Hono has no Devicon logo, so it only appears as a tag on the Sinari panel.
- Screenshots are grayscale with a screentone overlay and turn to color on hover, like a colored page in a manga volume. On touch screens they stay grayscale until tapped.
- Adding a project: update `items` in both `episodes.html` and `featured-episodes.html` (and `src/utils/ProjectList/index.ts`), then re-paste the embed. Sites keeps its own copy of the code.
- The rotating speedlines and growing stat bars switch off when the visitor's device asks for reduced motion.
