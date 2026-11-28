# AlwaysReadyTools blog

Astro static site. Built, checked and deployed by `ops/blog.py` in the AlwaysReadyTools HQ folder:

- `python ops/blog.py check` builds the site and checks every post (title, description, worked example, FAQ, original screenshots, links, word count, banned phrases).
- `python ops/blog.py shots <product>` renders real screenshots from the product workbooks.
- `python ops/blog.py deploy` publishes the built site to the `gh-pages` branch (GitHub Pages).

Posts live in `src/content/posts/`. Files in `public/media/` are served at `/media/`.
