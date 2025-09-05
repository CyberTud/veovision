# VeoVision Agency 🎬

A premium, modern marketing website for an AI-powered video production agency specializing in Veo-3 generated videos.

![VeoVision Agency](https://img.shields.io/badge/Status-Live-success)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- **Modern Design**: Clean, premium aesthetic with glassmorphism effects
- **Fully Responsive**: Mobile-first design that works on all devices
- **Performance Optimized**: Fast loading with lazy loading, debounced scrolling, and GPU acceleration
- **Accessible**: ARIA labels, keyboard navigation, and reduced motion support
- **SEO Ready**: Meta tags and structured data for search engines
- **Interactive Elements**: Smooth animations, FAQ accordion, and contact form

## 🚀 Quick Start

### Option 1: Python Server (Recommended)
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000 in your browser.

### Option 2: Node.js Server
```bash
npx http-server -p 8000
```

### Option 3: Direct File
Simply open `index.html` in your browser.

## 📁 Project Structure

```
veovision/
├── index.html          # Main HTML file with all content
├── styles.css          # Custom styles and animations
├── app.js             # JavaScript for interactions
├── assets/            # Images and assets (currently empty)
│   └── README.md      # Asset guidelines
└── README.md          # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **Tailwind CSS**: Utility-first CSS framework (via CDN)
- **Alpine.js**: Lightweight reactive framework
- **Vanilla JavaScript**: No build step required
- **CSS3**: Modern animations and effects

## 🎨 Customization

### Brand Colors
Edit the Tailwind config in `index.html`:
```javascript
colors: {
    primary: '#0E7C7B',    // Teal
    accent: '#FFD166',     // Gold
    dark: '#0F172A',       // Dark slate
    light: '#F7F7F8',      // Light gray
}
```

### Content
All content is in `index.html`. Main sections:
- Hero Section
- Services (6 types of video production)
- Process (4-step workflow)
- Portfolio Gallery
- Testimonials
- FAQ
- Contact Form

### Contact Email
Update the email address by searching for `hello@veovision.agency` in `index.html`.

## 🌟 Key Features

### Performance
- Optimized animations with GPU acceleration
- Lazy loading for images
- Debounced scroll events
- RequestAnimationFrame for parallax effects
- Mobile-optimized (reduced animations on small screens)

### Accessibility
- Semantic HTML structure
- ARIA labels for screen readers
- Keyboard navigation support
- Focus states for all interactive elements
- Reduced motion support for users who prefer it

### Modern Design
- Glassmorphism effects with backdrop blur
- Gradient animations
- Smooth hover transitions
- Clean typography with Inter font
- Responsive grid layouts

## 📧 Contact

For inquiries about the VeoVision Agency services, email: hello@veovision.agency

## 📄 License

MIT License - feel free to use this template for your own projects.

## 🙏 Acknowledgments

- Built with [Tailwind CSS](https://tailwindcss.com)
- Interactive components with [Alpine.js](https://alpinejs.dev)
- Font by [Google Fonts (Inter)](https://fonts.google.com/specimen/Inter)

---

© 2025 VeoVision Agency. All rights reserved.