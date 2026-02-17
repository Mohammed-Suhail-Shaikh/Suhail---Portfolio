# Suhail Shaikh - Project Manager Portfolio Website

A modern, minimalistic portfolio website built with HTML, CSS, and JavaScript featuring a monochromatic theme with light/dark mode toggle and smooth animations.

## ✨ Features

- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Theme Toggle**: Light and dark mode with persistent preference storage
- **Smooth Animations**: CSS animations and JavaScript-powered interactions
- **Interactive Elements**: Hover effects, skill bars, and timeline animations
- **Contact Form**: Functional contact form with validation and notifications
- **Performance Optimized**: Throttled scroll events and optimized animations
- **Accessibility**: Keyboard navigation support and ARIA labels

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or server required - pure HTML/CSS/JS

### Installation
1. Download or clone the project files
2. Open `index.html` in your web browser
3. The website will load with all features working immediately

### File Structure
```
Suhail Portfolio Website/
├── index.html          # Main HTML structure
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
├── README.md           # This file
└── Mohammed Suhail Shaikh_Resume.pdf  # Your resume
```

## 🎨 Customization Guide

### Personal Information
Update the following sections in `index.html`:

#### Hero Section
```html
<h1 class="hero-title">Your Name - Your Title</h1>
<p class="hero-subtitle">Your professional summary</p>
```

#### About Section
```html
<p>Update your personal description here...</p>
<div class="about-stats">
    <div class="stat">
        <h3>Your Number</h3>
        <p>Your Stat</p>
    </div>
    <!-- Add more stats as needed -->
</div>
```

#### Experience Section
```html
<div class="timeline-item">
    <div class="timeline-content">
        <h3>Your Job Title</h3>
        <h4>Company Name</h4>
        <p class="timeline-date">Duration</p>
        <ul>
            <li>Your achievement 1</li>
            <li>Your achievement 2</li>
        </ul>
    </div>
</div>
```

#### Projects Section
```html
<div class="project-card">
    <div class="project-image">
        <i class="fas fa-icon-name"></i>
    </div>
    <div class="project-content">
        <h3>Project Name</h3>
        <p>Project description...</p>
        <div class="project-tags">
            <span>Tag 1</span>
            <span>Tag 2</span>
        </div>
    </div>
</div>
```

#### Skills Section
```html
<div class="skill-item">
    <span>Skill Name</span>
    <div class="skill-bar">
        <div class="skill-fill" data-level="85"></div>
    </div>
</div>
```

#### Contact Section
```html
<div class="contact-item">
    <i class="fas fa-envelope"></i>
    <span>your.email@example.com</span>
</div>
<div class="contact-item">
    <i class="fas fa-phone"></i>
    <span>+1 (555) 123-4567</span>
</div>
<div class="contact-item">
    <i class="fas fa-map-marker-alt"></i>
    <span>Your Location</span>
</div>
```

### Colors and Theme
The website uses CSS custom properties for easy color customization. Update the color variables in `styles.css`:

#### Light Theme Colors
```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;
    --accent-primary: #495057;
    /* ... other colors */
}
```

#### Dark Theme Colors
```css
[data-theme="dark"] {
    --bg-primary: #0d1117;
    --bg-secondary: #161b22;
    --accent-primary: #58a6ff;
    /* ... other colors */
}
```

### Fonts
The website uses Inter font family. To change fonts:

1. Update the Google Fonts link in `index.html`
2. Modify the font-family in `styles.css`:
```css
body {
    font-family: 'Your Font', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}
```

### Icons
The website uses Font Awesome icons. To change icons:

1. Visit [Font Awesome](https://fontawesome.com/icons) to find suitable icons
2. Update the icon classes in `index.html`:
```html
<i class="fas fa-new-icon-name"></i>
```

## 🔧 Advanced Customization

### Adding New Sections
1. Add the HTML structure in `index.html`
2. Add corresponding CSS styles in `styles.css`
3. Add any JavaScript functionality in `script.js`

### Custom Animations
The website includes several CSS animations. To add new ones:

```css
@keyframes yourAnimation {
    from { /* starting state */ }
    to { /* ending state */ }
}

.your-element {
    animation: yourAnimation 1s ease;
}
```

### JavaScript Enhancements
Add custom functionality in `script.js`:

```javascript
// Your custom code here
document.addEventListener('DOMContentLoaded', () => {
    // Initialize your features
});
```

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📞 Support

If you need help customizing your portfolio, please refer to the customization guide above or create an issue in the project repository.

---

**Note**: This portfolio template is designed to be easily customizable. All content, colors, and styling can be modified to match your personal brand and preferences.
