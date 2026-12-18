# Lab Lou – Improvement plan

Audit of the site based on [Modern Web Guidance](https://developer.chrome.com/docs/modern-web-guidance) (Google Chrome). No code has been changed yet; this document is meant to decide what to implement.

## What was checked

- The guidance tool's legacy scan found one old pattern: `[...submissions].sort()` in `src/pages/Agenda/Agenda.tsx`, which can become `toSorted()`. That scan only covers about 20% of the guidance.
- In addition, every page and component was checked against the guides for performance, images, fonts, carousels, animation, accordions, forms and accessibility.

## Main findings

| Area                           | Problem                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Page weight**                | `public/` contains 23 MB of images, mostly 1 MB+ photos saved as PNG. A 21 MB video (`grotezaal.mp4`) is deployed but never used. The JS bundle is 525 KB and the CSS is 245 KB (the whole of Bootstrap).                                                                                                                                     |
| **Images**                     | No image has `width`/`height`, lazy loading or a modern format like AVIF or WebP. The first home-page carousel photo, usually the largest thing on screen at load, isn't loaded with priority. The room photos in `AanbodBlock` are CSS backgrounds, which load late.                                                                         |
| **Fonts**                      | Six `.ttf` files (about 850 KB), not preloaded and with no `font-display`. Two of the italic font rules point to the regular (non-italic) files.                                                                                                                                                                                              |
| **Carousels**                  | They depend on the full Bootstrap JS, loaded by an inline script in `index.html`. They slide on their own with no pause button, the photo descriptions just say "Lab Lou foto 1" etc., and both use the same `id="carouselID"`.                                                                                                               |
| **Scrolling banner (marquee)** | Each banner repeats the same text in 20 `<h2>` headings, so screen readers read it 20 times. The animation moves `left`/`right` (choppier than `translate`), ignores the "reduce motion" setting and can't be paused. It uses `100cqw` without defining a container.                                                                          |
| **Agenda**                     | It renders its own `<main>` inside the home page's `<main>`. It uses Bootstrap's accordion with headings inside the toggle buttons, which some screen readers drop. It also sets the date language on every render and groups the events twice.                                                                                               |
| **Accessibility**              | No skip link. The arrow link `Pijl` has no `href`, so you can't reach it with the keyboard. The logo is labelled "LABLOU LOGO" instead of "Lab Lou – home". The nav hover zoom ignores "reduce motion". There's no custom keyboard focus outline. Greyed-out past events may not be readable enough on the green background (needs checking). |
| **SEO**                        | The hash router gives URLs like `/#/agenda`, which search engines handle poorly. Every page has the same `<title>` and canonical link. `og:image` is the small icon at a relative path, and `theme-color` is Bootstrap blue instead of a brand colour.                                                                                        |
| **Event form**                 | The password `"lablou"` is checked in the browser code, so anyone can find it in the downloaded JS. The email field is `type="text"`. Success is shown with `alert()`. Nothing checks that the end date is after the start date.                                                                                                              |
| **Privacy and scripts**        | Google Tag Manager starts immediately through `react-gtm-module` (no longer maintained), with no cookie consent, which matters under GDPR (AVG).                                                                                                                                                                                              |

## Plan

### Phase 1 – Quick wins (low risk, biggest speed gain)

1. Remove the unused video. Convert photos to AVIF/WebP at sensible sizes with a `<picture>` fallback. Add `width`/`height` to every image.
2. Load the first carousel photo with `fetchpriority="high"`, hidden slides with `fetchpriority="low"`, and lazy-load images further down the page.
3. Convert the fonts to `.woff2` with `font-display: swap`, preload the one used at the top of the page, fix the italic font rules and add `font-size-adjust: from-font` so text doesn't jump when fonts load.
4. Fix `theme-color` and `og:image`, use `toSorted()`, and change the email field to `type="email"`.

### Phase 2 – Accessibility and motion

5. Rebuild the scrolling banner as one heading plus decorative copies hidden from screen readers. Animate it with `translate`, only when the user hasn't asked for reduced motion, and add a pause button.
6. Add a skip link and a custom keyboard focus outline, give `Pijl` a proper `href`, improve the logo label, and make the nav hover respect reduced motion.
7. Fix the nested `<main>` in the agenda and check the contrast of past events.

### Phase 3 – Replace Bootstrap's JavaScript with built-in browser features

8. Turn the agenda into a native `<details>`/`<summary>` accordion with a smooth height animation, and move the headings out of `<summary>`.
9. Rebuild both carousels with native CSS scrolling and snapping, with accessible previous/next buttons, slide indicators, a status announcement and a pause button. Then the full Bootstrap JS in `index.html` can go.
10. Load only the Bootstrap SCSS parts the site actually uses, to shrink the 245 KB CSS.

### Phase 4 – Layout, SEO and structure (bigger changes)

11. Make blocks and grids adapt to their own width (container queries) and make text sizes scale smoothly (`clamp()`), replacing the fixed `991px` breakpoints.
12. Switch to normal URLs instead of `/#/…` (needs a `404.html` fallback on GitHub Pages), and give each page its own title and canonical link.
13. Move the event password check off the browser (for example into Basin), replace `alert()` with an on-page message, and show form errors only after the user has filled in a field.
14. Load Tag Manager only after cookie consent and drop `react-gtm-module`.
15. Show the holiday banners automatically based on the date, instead of editing them in the code each time.

## Open decisions

1. **Where to start?** Suggested: Phase 1 first, since it gives the biggest speed gain at low risk. Phases 3 and 4 change behaviour and need visual testing.
2. **Browser support:** is "widely supported in all major browsers" the right target? It decides whether features like the native carousel and accordion animations need extra fallback code.
