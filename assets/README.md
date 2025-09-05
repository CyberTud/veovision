# Assets Directory

This directory contains placeholder assets for the VeoVision Agency website.

## Required Assets to Replace:

### Images
- `hero-poster.jpg` - Hero video poster image (1920x1080 recommended)
- `hero-video.mp4` - Hero background video
- `work-1.jpg` to `work-6.jpg` - Portfolio thumbnails (16:9 aspect ratio, min 800x450)
- `og-image.jpg` - Open Graph image (1200x630)

### Logos
- `client-1.svg` to `client-5.svg` - Client logos (grayscale, ~200px width)
- `logo.svg` - Main VeoVision logo

## Placeholder SVG Assets

The following SVG files are placeholder logos. Replace them with actual client logos:

### How to Replace:
1. Export client logos as SVG or PNG (transparent background)
2. Optimize SVG files using SVGO or similar tools
3. Ensure logos are roughly the same dimensions for consistency
4. Apply grayscale filter in CSS (already configured)

### Video Integration:
- Replace Vimeo placeholder URLs in `index.html` with actual video URLs
- Update `data-video` attributes on work items with real project videos
- Ensure videos are hosted on a CDN or video platform (Vimeo, YouTube, etc.)

### Image Optimization:
- Use WebP format with JPG/PNG fallbacks for better performance
- Compress images using tools like TinyPNG or ImageOptim
- Consider using responsive images with srcset for different screen sizes
- Implement lazy loading (already configured in HTML/JS)

### Analytics & Forms:
- Replace the form action with Formspree, Netlify Forms, or custom endpoint
- Add Google Analytics or other tracking scripts
- Configure proper meta tags and structured data