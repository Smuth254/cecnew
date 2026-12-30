# Calvary Evangelistic Church Website

A modern, responsive website for Calvary Evangelistic Church built with vanilla HTML5, CSS3, and JavaScript.

## Features

### 🎯 Core Sections
- **Hero Section** - Eye-catching welcome banner with call-to-action
- **Meet Jesus** - Core faith message explaining the gospel
- **Services** - Sunday worship times and ministry offerings
- **Community Groups** - Information about small groups and discipleship programs
- **Testimonies** - Auto-rotating carousel of member testimonies
- **Leadership** - Pastor and leadership team profiles
- **Prayer Requests** - Form for prayer requests and praise reports
- **Giving** - Multiple ways to support the church financially
- **Contact** - Contact form and church information

### ✨ Interactive Features
- **Responsive Navigation** - Hamburger menu for mobile devices
- **Smooth Scrolling** - Elegant scroll animation between sections
- **Testimonies Carousel** - Auto-rotating testimonies with manual controls
- **Form Validation** - Client-side validation for prayer and contact forms
- **Scroll Animations** - Fade-in effects for cards and elements
- **Active Navigation Highlighting** - Current section indicator in navbar
- **Back-to-Top Button** - Quick navigation to top of page
- **Lazy Loading** - Optimized image loading

## File Structure

```
/
├── index.html          # Main HTML file with all sections
├── style.css           # Complete styling and responsive design
├── script.js           # All JavaScript interactivity
├── public/
│   └── images/
│       ├── logo.jpg             # Church logo
│       ├── hero-banner.jpg       # Hero section image
│       ├── pastor.jpg            # Pastor photo
│       ├── community.jpg         # Community group image
│       └── baptism.jpg           # Baptism image
└── README.md           # This file
```

## Design System

### Color Palette
- **Primary Blue**: #1e3a5f (Church authority, trust)
- **Accent Gold**: #d4af37 (Spiritual warmth, blessing)
- **Light Gray**: #f8f7f5 (Accessibility, clarity)
- **White**: #ffffff (Purity, peace)
- **Dark Text**: #2c2c2c (Readability)

### Typography
- **Headings**: Georgia serif font (elegant, traditional)
- **Body Text**: Segoe UI sans-serif (modern, readable)

### Responsive Breakpoints
- Mobile: < 480px
- Tablet: 480px - 768px
- Desktop: > 768px

## How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
2. **Local Development**: No build process needed - pure HTML/CSS/JS
3. **Customization**: Edit content directly in `index.html`
4. **Styling**: Modify colors and design in `style.css`
5. **Functionality**: Add features in `script.js`

## Form Integration

The website includes two forms with validation:

### Prayer Request Form
- Captures name, email, prayer type, and message
- Validates all fields before submission
- Currently logs to console - connect to email service

### Contact Form
- Captures name, email, subject, and message
- Full validation included
- Ready to integrate with backend service

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Accessibility Features
- Semantic HTML5 elements
- Proper heading hierarchy
- Alt text for all images
- Form labels and proper input types
- Color contrast compliance
- Keyboard navigation support

## Performance Optimizations
- No external dependencies or frameworks
- Optimized images
- CSS animations use GPU acceleration
- Intersection Observer for scroll animations
- Lazy loading for images

## Future Enhancements
- Backend form submission
- Email notifications
- Online giving integration
- Event calendar
- Sermon archive and video library
- Volunteer sign-up system
- Member portal
- Live streaming capability

## Customization Guide

### Change Church Name
Search for "Calvary Evangelistic Church" in `index.html` and replace with your church name

### Update Contact Information
Edit the contact section in `index.html`:
- Address
- Phone number
- Email
- Service times

### Update Images
Replace images in `public/images/` with your own church photos

### Modify Colors
Update CSS variables in `style.css`:
```css
:root {
    --primary-color: #1e3a5f;  /* Change this */
    --accent-gold: #d4af37;    /* Change this */
}
```

## Support & Maintenance
- No external dependencies to maintain
- Pure vanilla code - easier to understand and modify
- All functionality self-contained in three files
- Easy to debug and customize

## License
Free to use and modify for your church

---

**Built with ❤️ for Calvary Evangelistic Church**
