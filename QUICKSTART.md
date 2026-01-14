# IboyIndustries Landing Page - Quick Start Guide

## 🚀 Getting Started

### Prerequisites
- Node.js v25 (as specified)
- npm or yarn package manager

### Installation & Setup

```bash
# 1. Navigate to the project directory
cd /path/to/iboy-industries

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev

# The site will be available at http://localhost:5173
```

## 📁 Project Structure

```
iboy-industries/
├── src/
│   ├── components/          # React components
│   │   ├── Navbar.jsx       # Sticky navbar with glassmorphism
│   │   ├── Hero.jsx         # Hero section with typing effect
│   │   ├── Services.jsx     # Services grid (4 cards)
│   │   ├── WhyChooseUs.jsx  # Why choose us section
│   │   ├── Contact.jsx      # Contact form & info
│   │   └── Footer.jsx       # Footer with links
│   ├── hooks/
│   │   └── useInView.js     # Custom scroll reveal hook
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
├── package.json             # Dependencies
└── README.md                # Full documentation
```

## 🎨 Customization Guide

### 1. Change Brand Colors

Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      // Modify these colors
      slate: { 900: '#0f172a', 950: '#030712' },
    },
  },
}
```

### 2. Update Service Cards

Edit `src/components/Services.jsx`:
```javascript
const services = [
  {
    id: 1,
    icon: Zap,
    title: 'Your Service Title',
    description: 'Your service description',
    color: 'from-cyan-500/20 to-cyan-600/10',
    borderColor: 'border-cyan-500/50',
  },
  // Add more services...
]
```

### 3. Modify Hero Text

Edit `src/components/Hero.jsx`:
```javascript
const fullText = 'Your Headline Here'
```

### 4. Update Contact Information

Edit `src/components/Contact.jsx`:
- Change phone number, email, and location
- Update WhatsApp link
- Customize form fields as needed

### 5. Adjust Animations

All animations use Framer Motion. Edit `variants` and `transitions` in any component:
```javascript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,  // Adjust stagger timing
      delayChildren: 0.2,     // Adjust initial delay
    },
  },
}
```

## 🎬 Animation Features

### Implemented Animations
- ✅ Typing text effect (Hero)
- ✅ Scroll reveal animations (all sections)
- ✅ Staggered card animations
- ✅ Hover effects with glow
- ✅ Floating elements
- ✅ Scale and rotate transitions
- ✅ Glassmorphism navbar

### Animation Performance
- Hardware-accelerated transforms
- Smooth 60fps animations
- Optimized with `will-change`
- Intersection Observer for efficient loading

## 🔧 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
# Output will be in the dist/ folder
```

### Preview Build
```bash
npm run preview
```

## 📱 Responsive Design

- **Mobile**: 1 column layout
- **Tablet**: 2 column layout  
- **Desktop**: Full responsive with 4 columns for services

All breakpoints use Tailwind CSS breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🎯 Key Features

1. **Dark Mode Focus**: Professional slate-900 background with neon accents
2. **Neon Cyan Glow**: Tech aesthetic with glowing text and borders
3. **Amber/Orange Accents**: Industrial feel for repair services
4. **Sticky Navbar**: Always accessible navigation
5. **Responsive Grid**: Auto-adjusts for all screen sizes
6. **Contact Form**: Fully functional form with validation ready
7. **Smooth Scrolling**: HTML scroll-behavior: smooth

## 🖥️ Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📊 Performance Metrics

- Optimized bundle size
- Lazy loaded animations
- CSS Grid for efficient layouts
- Minimal JavaScript overhead

## 🚨 Troubleshooting

### Animations not running
- Check if Framer Motion is installed: `npm install framer-motion`
- Ensure browser hardware acceleration is enabled

### Styling issues
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Rebuild Tailwind: `npm run build`

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

## 📞 Support

For modifications or questions:
- Email: info@iboyindustries.com
- WhatsApp: +1 (555) 123-4567

## 📄 License

All rights reserved © IboyIndustries

---

**Ready to launch?** Run `npm run dev` and visit http://localhost:5173! 🎉
