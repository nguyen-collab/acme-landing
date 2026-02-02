# ACME Construction Landing Page

A premium, fully responsive landing page for ACME (Amalgamated Construction Services Corp.), specializing in asbestos testing, removal, and demolition services in Massachusetts.

## Features

- **Pixel-Perfect Design**: 1:1 implementation from Figma designs
- **Fully Responsive**: Optimized for mobile, tablet, and desktop viewports
- **Premium Animations**: Scroll-triggered fade-ins, hover effects, and smooth transitions
- **Modern Tech Stack**: Built with React 19 + Vite for optimal performance
- **Custom Typography**: NORD font family with multiple weights + Google Fonts
- **Video Backgrounds**: High-quality background videos with optimized overlays
- **Interactive Elements**: Working contact form with validation and custom dropdown
- **Professional UI**: Business-class design with gold (#f5b301) and navy (#0b1320) color scheme

## Sections

1. **Hero** - Full-screen video background with navigation and primary CTAs
2. **Services** - Three main service offerings with image cards
3. **Stats** - Animated counters showcasing company achievements and credentials
4. **Projects** - Featured project showcase with asymmetric grid layout
5. **Team Video** - Video section highlighting the team in action
6. **Process** - 4-step workflow visualization with connecting arrows
7. **Contact** - Working contact form with project type dropdown
8. **Footer** - Company information, links, social media, and Italian flag stripe

## Tech Stack

- **React** 19.2.0
- **Vite** 7.2.4
- **Tailwind CSS** 3.4.17
- **PostCSS** 8.4.49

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
acme-landing/
├── public/
│   └── assets/           # Images, icons, videos, and SVG assets
├── src/
│   ├── App.jsx          # Main app component
│   ├── Hero.jsx         # Hero section with navbar
│   ├── Services.jsx     # Services section
│   ├── Stats.jsx        # Stats and credentials section
│   ├── Projects.jsx     # Featured projects section
│   ├── TeamVideo.jsx    # Team video section
│   ├── Process.jsx      # Process workflow section
│   ├── Contact.jsx      # Contact form section
│   ├── Footer.jsx       # Footer section
│   ├── index.css        # Global styles and animations
│   └── main.jsx         # React entry point
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Custom Fonts

The project uses custom NORD fonts in 7 variants:
- NORD-Thin (100)
- NORD-Light (300)
- NORD-Book (400)
- NORD-Regular (normal)
- NORD-Medium (500)
- NORD-Bold (700)
- NORD-Black (900)

Plus Google Fonts:
- Instrument Serif (for headings)
- Instrument Sans (for body text)

## Color Palette

- **Primary Gold**: `#f5b301`
- **Navy Dark**: `#0b1320`
- **Navy Blue**: `#0c2142`
- **Navy Light**: `#0b1e3c`
- **White**: `#ffffff`

## Key Features

### Animations
- Scroll-triggered fade-in effects using IntersectionObserver API
- Smooth counter animations with easeOutQuart easing
- Hover effects with cubic-bezier transitions
- Premium shadow and glow effects

### Form Functionality
- Controlled components with React state
- Custom dropdown with click-outside detection
- Form validation for required fields
- Project type selection (Asbestos Testing, Asbestos Removal, Demolition)

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Flexible layouts that adapt to all screen sizes
- Touch-optimized interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Optimizations

- Vite for fast HMR and optimized builds
- Lazy-loaded images
- GPU-accelerated CSS transforms
- Optimized video encoding
- Font subsetting and preloading

## Development Notes

- All sections use consistent padding: `py-16 sm:py-20 lg:py-[125px]`
- Font sizes are standardized across similar elements
- Gold accent color (#f5b301) used consistently throughout
- All animations follow the same timing functions for visual consistency

## License

All rights reserved © 2026 ACME Amalgamated Construction Services Corp.

## Contact

For inquiries about this project:
- Email: info@acme-environmental.com
- Phone: (555) 123-4567
- Address: 123 Industrial Way, Boston, MA 02101
