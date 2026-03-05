// ============================================
// Portfolio Website JavaScript
// Sinalo Kebetwana
// ============================================

// Theme Toggle Functionality
function initThemeToggle() {
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  
  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  
  if (currentTheme === 'dark') {
    html.classList.add('dark');
    updateThemeIcon(true);
  }
  
  // Theme toggle click handler
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      html.classList.toggle('dark');
      const isDark = html.classList.contains('dark');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
      updateThemeIcon(isDark);
    });
  }
}

// Update theme toggle icon
function updateThemeIcon(isDark) {
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }
  }
}

// Active Page Detection
function setActivePage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const dockIcons = document.querySelectorAll('.dock-icon[data-page]');
  
  dockIcons.forEach(icon => {
    const iconPage = icon.getAttribute('data-page');
    if (iconPage === currentPage || (currentPage === '' && iconPage === 'index.html')) {
      icon.classList.add('active');
    } else {
      icon.classList.remove('active');
    }
  });
}

// Smooth Fade In Animation
function initFadeInAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  
  elements.forEach((element, index) => {
    element.style.animationDelay = `${index * 0.1}s`;
  });
}

// Dock Icon Hover Effects
function initDockHoverEffects() {
  const dockIcons = document.querySelectorAll('.dock-icon');
  
  dockIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
      icon.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    icon.addEventListener('mouseleave', () => {
      if (!icon.classList.contains('active')) {
        icon.style.transform = 'translateY(0) scale(1)';
      }
    });
  });
}

// External Links Handler
function initExternalLinks() {
  const githubLink = document.getElementById('githubLink');
  const linkedinLink = document.getElementById('linkedinLink');
  
  if (githubLink) {
    githubLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://github.com/sinalokebetwana', '_blank');
    });
  }
  
  if (linkedinLink) {
    linkedinLink.addEventListener('click', (e) => {
      e.preventDefault();
      window.open('https://linkedin.com/in/sinalokebetwana', '_blank');
    });
  }
}

// Page Load Animation
function initPageLoadAnimation() {
  document.body.style.opacity = '0';
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.body.style.transition = 'opacity 0.5s ease';
      document.body.style.opacity = '1';
    }, 100);
  });
}

// Initialize all functions when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  setActivePage();
  initFadeInAnimations();
  initDockHoverEffects();
  initExternalLinks();
  initPageLoadAnimation();
  
  // Only disable scroll on homepage
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPage === 'index.html' || currentPage === '') {
    document.body.classList.add('no-scroll');
  }
});

// Handle page visibility change
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    setActivePage();
  }
});

// Smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';