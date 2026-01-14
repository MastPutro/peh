# IboyIndustries Landing Page

A modern, high-performance landing page for IboyIndustries built with React, Tailwind CSS, and Framer Motion.

## Features

✨ **Modern UI/UX**
- Dark mode with Neon Cyan and Amber/Orange accent colors
- Professional, industrial yet modern aesthetic
- Fully responsive design (mobile, tablet, desktop)

🎬 **Advanced Animations**
- Scroll reveal animations with fade-in and slide-up effects
- Staggered service card animations
- Typing text effect in hero section
- Sophisticated hover effects with glow and scale transitions
- Floating elements and smooth transitions throughout

📱 **Key Sections**
1. **Navbar** - Sticky with glassmorphism effect, responsive mobile menu
2. **Hero** - Impactful headline, animated typing effect, CTA buttons
3. **Services** - 4-column responsive grid with hover animations
4. **Why Choose Us** - 3 pillars with stats showcase
5. **Contact** - Contact form and direct contact methods
6. **Footer** - Links, company info, and newsletter signup

## Tech Stack

- **React 18.3** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Customization

### Colors
- Edit `tailwind.config.js` to customize the color palette
- Update the gradient colors in component files as needed

### Content
- Replace dummy text in each component with your actual content
- Update service descriptions in `src/components/Services.jsx`
- Modify contact information in `src/components/Contact.jsx`

### Animations
- All animations are in `src/components` files using Framer Motion
- Adjust animation timing and variants to suit your preferences

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized animations with hardware acceleration
- Intersection Observer for scroll animations
- Lazy loading of components
- Minimal bundle size

## License

All rights reserved © IboyIndustries

## Support

For inquiries: info@iboyindustries.com
