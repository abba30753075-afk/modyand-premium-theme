// MODYAND PREMIUM THEME - JAVASCRIPT

// Smooth scroll to section
function scrollToSection(sectionId) {
  const element = document.querySelector(`[data-section-id="${sectionId}"]`);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Apply observer to animatable elements
document.addEventListener('DOMContentLoaded', () => {
  const animatableElements = document.querySelectorAll(
    '.product-card, .pillar, .proof-item, .featured-grid'
  );

  animatableElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Add hover effects to product cards
  const productCards = document.querySelectorAll('.product-card');
  productCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-12px)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0)';
    });
  });

  // Add to cart button animation
  const addToCartButtons = document.querySelectorAll('.product-btn');
  addToCartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const originalText = btn.textContent;
      btn.textContent = '✓ Added';
      btn.style.background = '#c8aa8c';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '#2c2c2c';
      }, 2000);
    });
  });
});

// Header scroll effect
let lastScrollTop = 0;
const header = document.querySelector('.site-header');

window.addEventListener('scroll', () => {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Scrolling down
    header.style.transform = 'translateY(-100%)';
    header.style.transition = 'transform 0.3s ease';
  } else {
    // Scrolling up
    header.style.transform = 'translateY(0)';
    header.style.transition = 'transform 0.3s ease';
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Form submission handlers
function handleEmailSignup(e) {
  e.preventDefault();
  const form = e.target;
  const btn = form.querySelector('button');
  const originalText = btn.textContent;

  btn.textContent = '✓ Check Your Email';
  btn.style.background = '#c8aa8c';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '#2c2c2c';
    form.reset();
  }, 3000);
}

// Parallax effect for hero
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  if (hero) {
    const scrollTop = window.scrollY;
    const parallax = scrollTop * 0.5;
    hero.style.backgroundPosition = `0 ${parallax}px`;
  }
});

// Dynamic cart counter
function updateCartCounter() {
  const cartLink = document.querySelector('.cart-link');
  if (cartLink && window.Shopify && window.Shopify.cart) {
    const count = window.Shopify.cart.item_count || 0;
    cartLink.textContent = `🛒 (${count})`;
  }
}

// Update cart on page load
document.addEventListener('DOMContentLoaded', updateCartCounter);

// Smooth animations on button hover
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'translateY(-2px)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translateY(0)';
  });
});

// Lazy load images
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove('lazy');
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// Analytics tracking (optional)
function trackEvent(eventName, eventData) {
  if (window.gtag) {
    gtag('event', eventName, eventData);
  }
}

// Prevent layout shift with CSS containment
const styles = document.createElement('style');
styles.textContent = `
  .product-image img {
    display: block;
    width: 100%;
    height: auto;
  }
`;
document.head.appendChild(styles);

console.log('🎧 MODYAND Premium Theme Loaded');
