# 9XTG Digital Marketing Website

A modern, clean marketing website built with Next.js 14, Tailwind CSS, and Framer Motion. Inspired by enso.bot's visual language with extensive whitespace, bold typography, and subtle animations.

## 🚀 Features

- **Modern Stack**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Smooth Animations**: Framer Motion for subtle micro-interactions
- **Responsive Design**: Mobile-first approach (320px to 1440px+)
- **Accessibility**: WCAG compliant with keyboard navigation and screen reader support
- **SEO Optimized**: Meta tags, OpenGraph, sitemap, and structured data
- **WhatsApp Integration**: Direct contact integration with pre-filled messages
- **Form Handling**: Contact form with validation and success states
- **Performance Optimized**: Core Web Vitals friendly

## 📁 Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # Reusable React components
├── content/               # Site content and data
├── public/               # Static assets
└── README.md
```

## 🎨 Customization

### Brand Colors

To change the primary brand color, update the Tailwind config in `tailwind.config.ts`:

```typescript
// Change indigo-600 to your preferred color
colors: {
  primary: {
    600: '#your-color-here'
  }
}
```

Or use CSS variables in `app/globals.css`:

```css
:root {
  --primary: your-hsl-values;
}
```

### Content Management

All site copy is managed in `content/site-copy.json`. Edit this file to update:

- Hero headlines and descriptions
- Service offerings
- Case study details
- Contact form labels

### Hero Copy

To update the main headline, edit `content/site-copy.json`:

```json
{
  "home": {
    "hero": {
      "title": "Your new headline here",
      "subtitle": "Your new subtitle here"
    }
  }
}
```

### Portfolio Items

Update case studies in `content/site-copy.json`:

```json
{
  "cases": [
    {
      "title": "Your case title",
      "challenge": "The challenge faced",
      "approach": "Your solution approach",
      "outcome": "Measurable results"
    }
  ]
}
```

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📱 WhatsApp Integration

Update the WhatsApp number in these files:
- `components/WhatsAppFloat.tsx`
- `app/contact/page.tsx`

Replace `1234567890` with your actual WhatsApp number (include country code, no + sign).

## 🎯 SEO Configuration

### Meta Tags

Update site metadata in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Site Title',
  description: 'Your site description',
  // ... other metadata
};
```

### Analytics

Add your analytics code to `app/layout.tsx` before the closing `</body>` tag:

```html
<!-- Google Analytics or other analytics -->
<script>
  // Your analytics code here
</script>
```

## 🎨 Design System

### Typography Scale
- H1: 48-64px (mobile-desktop)
- H2: 28-36px
- H3: 18-22px
- Body: 16px

### Spacing System
- Based on 8px grid
- Rhythm tokens: 12, 24, 40, 64

### Color Palette
- Background: #ffffff
- Text: #0b0b0b (near-black)
- Primary: Indigo-600 (#4f46e5)
- Success: Green-600
- Gray scale: Tailwind default

## 📧 Contact Form

The contact form includes:
- Client-side validation with Zod
- Success/error states
- File upload capability (placeholder)
- WhatsApp fallback option

To connect to a backend, update the `onSubmit` function in `app/contact/page.tsx`.

## 🚀 Deployment

This site is configured for static export. To deploy:

```bash
npm run build
```

The `out` folder contains the static files ready for deployment to any static hosting service.

## 📄 License

© 2025 9XTG Digital Marketing. All rights reserved.