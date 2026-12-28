# Jibon Ahmed portfolio

React, TypeScript, Vite, Tailwind CSS and Motion (Framer Motion). Every page is pre-rendered to HTML at build time.

```bash
npm install
npm run dev       # local development
npm run build     # type-check, build and pre-render into dist/
npm run preview   # serve the build
npm run images    # re-create public/images/ after changing assets-src/
```

## Changing content

| What | Where |
|---|---|
| Contact details, navigation, **domain** | `src/content/site.ts` |
| Projects and categories | `src/content/projects.ts` |
| Bio, tools, process, tips, freebies | `src/content/pages.ts` |
| Page titles and descriptions | `src/lib/seo.ts` |
| Colours and fonts | `@theme` in `src/index.css` |

Placeholder text is marked `DEMO`. Find it with `grep -rn DEMO src`.

**Add a project:** put the cover in `assets-src/my-project.png` (808 × 632 or larger, same shape) and extra images in `assets-src/my-project-1.png`. Run `npm run images`, then add an entry to `projects.ts`. The outline version is made for you.

## Before going live

1. Set `url` in `src/content/site.ts`. It is `https://example.com` now and feeds the sitemap, canonical links and share tags.
2. Replace the `DEMO` text.
3. Upload `dist/` to any static host and serve `404.html` for unknown addresses. The site expects to sit at the domain root.

The contact form opens the visitor's email app. To receive messages directly, connect a form service in `src/pages/Contact.tsx`.
