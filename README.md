# monmi - Modern Landing Page

A stunning, modern landing page built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- ✨ **Modern Design**: Clean, minimalistic aesthetic with smooth gradients and subtle animations
- 🎨 **Premium Feel**: Harmonious color palette with soft shadows and balanced white space
- 📱 **Fully Responsive**: Optimized for both desktop and mobile devices
- ⚡ **Performance Optimized**: Built with Next.js 15 App Router for blazing-fast performance
- 🎭 **Smooth Animations**: Intersection Observer-based animations for engaging user experience
- 💎 **Pixel Perfect**: Grid-based layout with impactful typography

## Sections

1. **Hero Section**: Bold headline with clear CTA and animated background
2. **Features**: Six feature highlights with simple icons and hover effects
3. **Social Proof**: Company logos and impressive statistics
4. **Testimonials**: Six customer testimonials with elegant cards
5. **Final CTA**: Compelling call-to-action with gradient background
6. **Footer**: Complete footer with navigation and social links

## Tech Stack

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React 19**: Latest React features

## Getting Started

The development server is managed automatically by the platform. Your application is live and ready to view!

## Project Structure

```
app/
├── components/
│   ├── Hero.tsx          # Hero section with animations
│   ├── Features.tsx      # Feature grid with icons
│   ├── SocialProof.tsx   # Logos and statistics
│   ├── Testimonials.tsx  # Customer testimonials
│   ├── FinalCTA.tsx      # Final call-to-action
│   └── Footer.tsx        # Footer section
├── globals.css           # Global styles and Tailwind
├── layout.tsx            # Root layout
└── page.tsx              # Home page

```

## Customization

### Colors

The color scheme uses a primary (blue) and accent (purple) palette. You can customize these in `tailwind.config.ts`:

```typescript
colors: {
  primary: { /* blue shades */ },
  accent: { /* purple shades */ },
}
```

### Content

All content can be easily modified by editing the respective component files in `app/components/`.

### Animations

Custom animations are defined in `tailwind.config.ts` and include:
- `fade-in`: Smooth fade-in effect
- `slide-up`: Slide up with fade
- `scale-in`: Scale in with fade
- `float`: Floating animation

## Design Philosophy

This landing page follows modern web design principles:

- **Visual Hierarchy**: Clear distinction between sections
- **White Space**: Generous spacing for breathing room
- **Consistency**: Unified design language throughout
- **Accessibility**: Semantic HTML and proper contrast ratios
- **Performance**: Optimized images and lazy-loaded animations

## License

MIT
