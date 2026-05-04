// Initialize AOS Animation Library
AOS.init({
  duration: 1000,
  once: true,
  offset: 100,
  easing: 'ease-in-out'
});

// Initialize Lightbox for screenshots
lightbox.option({
  'resizeDuration': 200,
  'wrapAround': true,
  'albumLabel': 'Image %1 of %2',
  'fadeDuration': 300
});

// Mobile Menu Toggle with Animation
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a, .hero-buttons a[href^="#"], .btn[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId && targetId !== '#' && targetId.startsWith('#')) {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start'
        });
      }
    }
  });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    
    // Validation
    if (!name || !email || !message) {
      showFeedback('Please fill all fields.', '#b91c1c');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showFeedback('Please enter a valid email address.', '#b91c1c');
      return;
    }
    
    // Success message with animation
    showFeedback(`Thanks ${name}! Your message has been sent. I'll get back to you soon.`, '#1e4a76');
    
    // Reset form
    contactForm.reset();
  });
}

function showFeedback(message, color) {
  feedback.innerHTML = `<i class="fas ${color === '#b91c1c' ? 'fa-exclamation-circle' : 'fa-check-circle'}"></i> ${message}`;
  feedback.style.color = color;
  feedback.style.transform = 'translateY(0)';
  feedback.style.opacity = '1';
  
  setTimeout(() => {
    feedback.style.opacity = '0';
    feedback.style.transform = 'translateY(-10px)';
    setTimeout(() => feedback.innerHTML = '', 500);
  }, 4000);
}

// Scroll effect for header with animation
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  const currentScroll = window.pageYOffset;
  
  if (currentScroll > 50) {
    header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
  } else {
    header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    header.style.boxShadow = '0 1px 2px rgba(0, 0, 0, 0.03)';
  }
  
  lastScroll = currentScroll;
});

// Animate skill progress bars on scroll
const progressBars = document.querySelectorAll('.progress-fill');
const animateProgressBars = () => {
  progressBars.forEach(bar => {
    const percent = bar.getAttribute('data-percent');
    const rect = bar.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight - 100;
    
    if (isVisible && !bar.classList.contains('animated')) {
      bar.style.width = percent + '%';
      bar.classList.add('animated');
    }
  });
};

// Initial check
animateProgressBars();

// Check on scroll
window.addEventListener('scroll', animateProgressBars);

// Add hover animation to project cards
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-10px)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

// Typing animation for hero text (optional enhancement)
const heroText = document.querySelector('.hero-content h1');
if (heroText) {
  // Add a subtle floating animation to the highlight
  const highlight = document.querySelector('.hero-highlight');
  if (highlight) {
    setInterval(() => {
      highlight.style.transform = 'translateY(-2px)';
      setTimeout(() => {
        highlight.style.transform = 'translateY(0)';
      }, 200);
    }, 2000);
  }
}

// Add ripple effect to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(btn => {
  btn.addEventListener('click', function(e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
    ripple.style.pointerEvents = 'none';
    ripple.style.animation = 'ripple 0.6s linear';
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});

// Add ripple animation style
const style = document.createElement('style');
style.textContent = `
  @keyframes ripple {
    0% {
      transform: scale(0);
      opacity: 1;
    }
    100% {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Parallax effect for hero section (optional)
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  const scrolled = window.pageYOffset;
  if (hero && scrolled < 600) {
    hero.style.transform = `translateY(${scrolled * 0.2}px)`;
  }
});

// Animate semester cards on hover
const semesterCards = document.querySelectorAll('.semester-card');
semesterCards.forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transform = 'translateY(-5px)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'translateY(0)';
  });
});

// Console greeting
console.log('🎓 Allan Takunda Runhindi - Software Engineering Student | Harare Institute of Technology');
console.log('📊 Portfolio includes academic results from Semester 1 (Year 1) to Semester 2 (Year 2)');
console.log('✨ Portfolio loaded with animations and interactive features!');

// Smooth page load animation
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

// Image preview functionality for screenshots (enhance lightbox)
const screenshotImages = document.querySelectorAll('.screenshot-gallery a');
screenshotImages.forEach(img => {
  img.addEventListener('click', (e) => {
    e.preventDefault();
    const href = img.getAttribute('href');
    lightbox.init();
    lightbox.start(href);
  });
});