# Sinalo Kebetwana - Personal Portfolio Website

A modern, responsive personal portfolio website built with HTML, Tailwind CSS, and JavaScript.

## 🌟 Features

- **Five Complete Pages**: Home, About, Work, Blog, and Contact
- **Dark/Light Mode**: Seamless theme switching with localStorage persistence
- **Floating Dock Navigation**: macOS-inspired navigation bar with glassmorphism effect
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Fade-in effects and hover transitions
- **Grid Background**: Subtle grid pattern that adapts to theme
- **SEO Optimized**: Proper meta tags for search engines

## 📁 Project Structure

```
portfolio/
├── index.html          # Homepage with hero section
├── about.html          # About page with skills and background
├── work.html           # Projects showcase
├── blog.html           # Blog articles
├── contact.html        # Contact form and information
├── style.css           # Custom styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎨 Design Features

### Color Palette
- **Primary Blue**: #3B82F6
- **Light Gray**: #f9fafb
- **Dark Gray**: #111827

### Typography
- **Headers**: Montserrat (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Handwritten**: Caveat (Google Fonts)

### Key Components

1. **Dock Navigation**
   - Floating bottom-center navigation
   - Glassmorphism effect with backdrop blur
   - Active page highlighting
   - Smooth hover animations
   - Social media links (GitHub, LinkedIn)
   - Theme toggle button

2. **Grid Background**
   - Subtle 20px × 20px grid pattern
   - Adapts to light/dark mode
   - Full-screen coverage

3. **Cards**
   - Glassmorphism effect
   - Hover animations
   - Consistent styling across pages

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for testing

### Installation

1. Clone or download the project files
2. Open `index.html` in your web browser
3. Or serve with a local server:

```bash
# Using Python
python3 -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px

## 🎯 Pages Overview

### Home (index.html)
- Centered avatar with shadow effect
- Greeting with name and emoji
- Gradient "software developer" heading
- Hand-drawn underline on "web"
- Handwritten navigation links

### About (about.html)
- Four information cards
- Skills showcase with tags
- Personal background and goals

### Work (work.html)
- Six project cards
- Project descriptions
- Technology tags
- Hover effects

### Blog (blog.html)
- Six blog post cards
- Publication dates and read times
- Category tags
- Engaging descriptions

### Contact (contact.html)
- Contact information cards
- Functional contact form
- Social media links
- Response time information

## 🛠️ Customization

### Changing Colors
Edit the CSS variables in `style.css`:
```css
:root {
  --brand-blue: #3B82F6;
  --light-gray: #f9fafb;
  --dark-gray: #111827;
}
```

### Updating Content
- Edit HTML files directly
- Replace placeholder text with your own content
- Update avatar URL in `index.html`
- Modify social media links in all pages

### Adding New Pages
1. Create new HTML file
2. Copy structure from existing page
3. Add navigation link to dock in all pages
4. Update `script.js` for active state detection

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Sinalo Kebetwana**
- Portfolio: [Your Website]
- GitHub: [@sinalokebetwana](https://github.com/sinalokebetwana)
- LinkedIn: [Sinalo Kebetwana](https://linkedin.com/in/sinalokebetwana)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio websites
- Tailwind CSS for utility-first styling
- Font Awesome for icons
- Google Fonts for typography

---

Built with ❤️ by Sinalo Kebetwana