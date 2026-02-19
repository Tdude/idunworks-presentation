# Idunworks.com Website

A modern, responsive website showcasing the Idunworks platform's capabilities. Built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🚀 Modern Next.js 14 with App Router
- 🎨 Beautiful UI with Tailwind CSS
- 📱 Fully responsive design
- 🌙 Dark mode support
- ⚡ Fast performance with optimizations
- 🔒 Security best practices
- 🐳 Docker containerization
- 📊 Analytics ready

## Pages

- **Homepage**: Hero, features, capabilities, testimonials, CTA
- **About**: Company story, values, team
- **Features**: Detailed platform capabilities
- **Pricing**: Transparent pricing plans
- **Contact**: Contact form and information
- **404**: Custom not found page

## Quick Start

### Using Docker (Recommended)

1. Clone the repository
2. Navigate to the project directory:
   ```bash
   cd DOCKER/idunworks-presentation
   ```

3. Start the development environment:
   ```bash
   docker-compose up --build
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Docker Services

- **idunworks-web**: Next.js application (port 3000)
- **postgres**: PostgreSQL database (port 5432)
- **redis**: Redis cache (port 6379)
- **nginx**: Reverse proxy (port 80/443)

## Environment Variables

Copy `.env` and update the values as needed:

```env
NODE_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:3001
# ... more variables
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── sections/       # Page sections (Hero, Features, etc.)
│   ├── Layout.tsx      # Main layout wrapper
│   ├── Navbar.tsx      # Navigation component
│   └── Footer.tsx      # Footer component
├── pages/              # Next.js pages
│   ├── index.tsx       # Homepage
│   ├── about.tsx       # About page
│   ├── features.tsx    # Features page
│   ├── pricing.tsx     # Pricing page
│   ├── contact.tsx     # Contact page
│   ├── 404.tsx         # Custom 404 page
│   └── _app.tsx        # App configuration
├── styles/             # Global styles
│   └── globals.css     # Tailwind CSS imports
└── utils/              # Utility functions
```

## Key Features Implementation

### Homepage Sections
- **Hero**: Compelling value proposition with CTA
- **Features**: Grid of key platform features
- **Capabilities**: Interactive tabs showcasing different aspects
- **Testimonials**: Customer success stories
- **CTA**: Final conversion section

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Optimized for all screen sizes

### Performance
- Next.js Image optimization
- Code splitting
- Static site generation where possible
- Optimized fonts and assets

### SEO
- Semantic HTML structure
- Meta tags and Open Graph
- Structured data ready
- Sitemap generation

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `docker:up` - Start Docker containers
- `docker:down` - Stop Docker containers
- `docker:build` - Build Docker containers

## Deployment

### Production Deployment
1. Set environment variables for production
2. Build the application: `npm run build`
3. Start with: `npm run start`

### Docker Production
1. Update `.env` for production values
2. Run: `docker-compose -f docker-compose.yml up -d`

## Customization

### Theme Colors
Update `tailwind.config.js` to customize the color palette:

```js
theme: {
  extend: {
    colors: {
      primary: { /* your primary colors */ },
      secondary: { /* your secondary colors */ },
      accent: { /* your accent colors */ }
    }
  }
}
```

### Content
- Update content in page components
- Modify sections in `src/components/sections/`
- Customize navigation in `Navbar.tsx`
- Update footer links in `Footer.tsx`

## Technologies

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Deployment**: Docker + Nginx
- **Database**: PostgreSQL
- **Cache**: Redis

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary software for Idunworks. All rights reserved.