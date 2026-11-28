# Geoscience Platform

An Astro site for sharing geoscience tools, project developments, learning resources, articles, and custom pages. It is published on GitHub Pages.

## Edit the site in your browser

The site uses [Pages CMS](https://app.pagescms.org/) to edit content stored in this repository.

1. Sign in to Pages CMS with GitHub and install its GitHub App for this repository.
2. Select `Sameeraphy/sameeraphy.github.io` and the `main` branch.
3. Use **Tools, developments & resources** to publish an entry, or **Custom pages** to add a page.
4. Use **Site settings** to edit the homepage, menu, and section descriptions.
5. Save your changes. GitHub Actions builds and publishes the updated site.

The site's `/admin/` page has these setup instructions too.

### Adding a custom page to the menu

Create the page under **Custom pages**. Its URL is `/pages/<page-title>/` (lowercase, with spaces changed to hyphens). Add that URL as a menu link under **Site settings**.

## Local development

Requires Node.js `>=22.23.4`.

```sh
npm install
npm run dev
```

Build the static site before publishing:

```sh
npm run build
```

Content is stored as Markdown in `src/content/posts/` and `src/content/pages/`. The CMS configuration is in `.pages.yml`.
