# IngredientsHub - B2B Ingredients & Raw Materials Marketplace

A comprehensive NextJS directory website for sourcing premium B2B ingredients including vitamins, minerals, probiotics, organic materials, and specialty raw materials from verified global suppliers.

## Features

- **26+ Premium Ingredients** from verified suppliers
- **SEO-Optimized Pages** with clickbait meta titles
- **Dynamic Category Pages** - Browse by ingredient type
- **Certification Filtering** - Organic, Kosher, Halal, GMP, ISO, etc.
- **Advanced Search** with filters
- **Mobile Responsive** design with Tailwind CSS
- **Complete Documentation** - COAs, SDSs, specifications
- **Schema.org Markup** for better search visibility
- **Sitemap & Robots.txt** for SEO

## Pages Generated

- Homepage with featured ingredients
- 26 Individual ingredient pages
- Category pages (dynamic based on data)
- Certification pages (Organic, Kosher, Halal, GMP, etc.)
- Search page with filters
- Categories overview
- Certifications overview

Total: **90+ SEO-optimized pages**

## Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Build for Production

```bash
npm run build
npm start
```

## Deployment

### Deploy to Vercel

The easiest way to deploy:

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [Vercel](https://vercel.com).

### Deploy to Digital Ocean / VPS

1. Build the project:
```bash
npm run build
```

2. Install PM2:
```bash
npm install -g pm2
```

3. Start the app:
```bash
pm2 start npm --name "ingredients-hub" -- start
pm2 save
pm2 startup
```

4. Configure Nginx as reverse proxy (port 3000)

## Tech Stack

- **NextJS 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React 19** - UI library

## SEO Features

- Unique meta titles for every page
- Clickbait-style titles for better CTR
- Schema.org JSON-LD markup
- Sitemap with all pages
- Robots.txt optimized for crawling
- Open Graph tags

## Project Structure

```
/app
  /page.tsx                    - Homepage
  /ingredient/[id]/page.tsx    - Individual ingredient pages
  /category/[slug]/page.tsx    - Category pages
  /certification/[slug]/page.tsx - Certification pages
  /categories/page.tsx         - Categories overview
  /certifications/page.tsx     - Certifications overview
  /search/page.tsx             - Search & filters
  /sitemap.ts                  - Dynamic sitemap
  /robots.ts                   - Robots.txt
/components
  /Header.tsx                  - Site header
  /Footer.tsx                  - Site footer
  /IngredientCard.tsx          - Ingredient display card
/lib
  /data.ts                     - Data utilities
  /types.ts                    - TypeScript types
/public/data                   - JSON ingredient data
```

## Data

All ingredient data is stored in `/public/data` as JSON files following a comprehensive B2B ingredients schema with:

- Product specifications
- Certifications
- Supplier information
- Regulatory status
- Commercial information
- Technical data
- Applications

## License

This project was built by Claude Code for demonstration purposes.

## Support

For questions or support, please contact the development team.
