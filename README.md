# Foundry

An Astro template for small-business product-catalogue sites.

![Foundry screenshot](docs/screenshot.png)
<!-- TODO: add a screenshot of the home page at docs/screenshot.png -->

**Live demo:** https://damianvdm.github.io/foundry/

## Features

- **One config file.** Name, tagline, contact details, navigation, social links, inquiry regions, products, gallery and all page copy live in `src/site.config.ts`.
- **Data-driven product pages.** Add a product to the config and it gets a page, a home-page card, a footer link and an inquiry option.
- **Quote inquiry builder.** Cascading category and product selectors with a running list and a confirmation modal. The form is front-end only: nothing is sent anywhere, so wire it to a form service (Formspree, Netlify Forms, your own endpoint) before going live.
- **Gallery.** Spotlight carousel plus a lightbox grid.
- **Themeable.** Colours and fonts are CSS custom properties in `src/styles/theme.css`.
- **Optional live chat.** Crisp loads only when an environment variable is set.
- **GitHub Pages ready.** Works at a sub-path or the site root; workflow included.
- **No stock photos.** Ships with self-made SVG placeholders.

## Tech stack

![Astro](https://img.shields.io/badge/Astro-6-BC52EE?logo=astro&logoColor=white)

## Quick start

1. Click **Use this template** on GitHub (or clone the repo).
2. Install dependencies (Node 22.12 or newer):

   ```sh
   npm install
   ```

3. Start the dev server at http://localhost:4321:

   ```sh
   npm run dev
   ```

## Customising

### Site details

Edit `src/site.config.ts`: `name`, `tagline`, `description`, `contact`, `nav`, `footer`, `social`, `regions` (dialling codes in the inquiry form), and the copy for each page (`home`, `productPage`, `contactPage`, `gallery`). Set `inFooter: true` on a `nav` entry to list it in the footer.

### Adding a product

Add an entry to `products` in `src/site.config.ts`:

```ts
{
  slug: 'my-product',          // served at /products/my-product
  name: 'My Product',
  summary: 'One or two sentences for the card and page header.',
  image: myProductImage,       // import it from src/assets
  sections: [
    {
      title: 'Standard Range', // one card on the product page
      groups: [{ heading: 'Sizes', items: ['Small', 'Large'] }],
    },
  ],
}
```

The first section of each product is highlighted. Items are rendered as plain text.

### Colours and fonts

Edit the custom properties in `:root` in `src/styles/theme.css` (`--color-primary`, `--color-dark`, `--color-surface`, and so on). Every colour used by `src/styles/global.css` and the pages comes from these variables.

### Images and logo

Replace the SVG placeholders in `src/assets/` (keep the file names, or update the imports at the top of `src/site.config.ts`). Replace `public/favicon.svg` for the favicon.

### Live chat (Crisp)

Copy `.env.example` to `.env` and set your website ID:

```sh
PUBLIC_CRISP_WEBSITE_ID=your-crisp-website-id
```

Leave it empty and no chat widget is loaded.

## Deploying to GitHub Pages

1. In the repository settings, open **Pages** and set **Source** to **GitHub Actions**.
2. Edit `.github/workflows/deploy.yml` and set the build environment:
   - `SITE_URL`: your origin, e.g. `https://username.github.io`
   - `BASE_PATH`: the repository name with a leading slash, e.g. `/foundry`. Use `/` for a user site (`username.github.io`) or a custom domain.
3. Push to `main`. The workflow builds and publishes the site.

`astro.config.mjs` reads the same two variables, and all links and assets are prefixed with the base path automatically (`src/utils/url.ts`). To preview a sub-path build locally:

```sh
BASE_PATH=/foundry npm run build && npm run preview
```

In Git Bash on Windows, prefix the command with `MSYS_NO_PATHCONV=1` so `/foundry` is not rewritten into a Windows path:

```sh
MSYS_NO_PATHCONV=1 BASE_PATH=/foundry npm run build && npm run preview
```

## Project structure

```
.
├── .github/workflows/deploy.yml   GitHub Pages workflow
├── public/                        Static files (favicon)
└── src/
    ├── assets/                    SVG placeholders and logo
    ├── components/Address.astro   Address block (footer and contact page)
    ├── layouts/Layout.astro       Nav, footer, head, optional Crisp chat
    ├── pages/
    │   ├── index.astro            Home: hero, product grid, call to action
    │   ├── gallery.astro          Carousel and lightbox
    │   ├── contact.astro          Contact details and inquiry builder
    │   └── products/[slug].astro  One route for every product
    ├── scripts/carousel.ts        Shared carousel logic (home and gallery)
    ├── styles/
    │   ├── theme.css              Colour and font custom properties
    │   └── global.css             Shared styles
    ├── utils/url.ts               Base-path-aware URL helper
    └── site.config.ts             All site content
```

## License

[MIT](LICENSE) &copy; 2026 Damian Van Der Merwe
