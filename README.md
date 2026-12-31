# Saif Khalifa — portfolio site

Static site. Plain HTML, CSS and JavaScript. No build step, no dependencies.

## Files

```
index.html          the page
styles.css          all styling and motion
main.js             headline split, scroll reveals, tilt, copy button
assets/portrait.jpg hero portrait
assets/work-*.jpg   previews of the three live projects, used on the project cards
assets/og.jpg       social preview image (1200x630)
assets/favicon.svg  favicon
assets/fonts/       self-hosted Space Grotesk, Instrument Serif, JetBrains Mono (latin subsets)
```

## Publish on GitHub Pages

1. Create a repository, for example `portfolio`.
2. Upload everything in this folder to the repository root (keep `assets/` as a folder).
3. Settings, Pages, Source: `Deploy from a branch`, branch `main`, folder `/ (root)`, Save.
4. The site appears at `https://seafkalifa.github.io/portfolio/` after a minute or two.

To use it as the main GitHub Pages site (`https://seafkalifa.github.io/`), publish it to a repository
named `seafkalifa.github.io` instead. Note that the address `seafkalifa.github.io` is currently taken by
the sheikh's website, so the `/portfolio/` path is the simpler option.

## Edit later

- LinkedIn: the link is in `index.html` near the end, inside an HTML comment. Remove the comment markers
  and put the real profile URL in.
- The `<link rel="canonical">` and `og:` tags point at `/portfolio/`. Change them if the folder name changes.

## Motion

Scroll reveals, a kinetic headline, pointer tilt on the portrait and cards, a marquee strip, and a scroll
progress bar. Everything is CSS transforms and opacity driven by one small script. All of it turns off
under `prefers-reduced-motion`, and tilt and the pointer light are skipped on touch screens.
