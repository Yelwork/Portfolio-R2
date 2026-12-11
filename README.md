# Portfolio-R2 – Crowley Yiu

Portfolio of **Yiu Wai Kong, Crowley** – Assistant BIM Manager | CG Artist.

🌐 Live site: https://yelwork.github.io/Portfolio-R2/

Built on [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) by
[Once UI](https://once-ui.com) (Next.js), adapted for static hosting on GitHub Pages.

## Editing content

| What | Where |
| --- | --- |
| Name, intro, experience, education, skills, gallery, social links | `src/resources/content.tsx` |
| Theme, colours, home page sections, enabled pages | `src/resources/once-ui.config.ts` |
| Projects (one `.mdx` file per project) | `src/app/work/projects/` |
| Images & videos | `public/media/` (reference them as `/media/<file>`) |

Projects are listed newest `publishedAt` first; the text under each project title comes from
`subtitle` in its front matter.

## Local development

```bash
npm install
npm run dev      # http://localhost:3000/Portfolio-R2
npm run build    # static export to ./out
```

## Deployment

Every push to `main` builds the site and publishes it to GitHub Pages via
`.github/workflows/deploy.yml`.

### GitHub Pages notes

GitHub Pages is static hosting, so the template's server features are disabled:
password-protected pages, like/view counters, dynamic OG images and the newsletter.

## License

Template © Once UI, licensed under
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (see `LICENSE`). Portfolio content
and media © Yiu Wai Kong, Crowley.
