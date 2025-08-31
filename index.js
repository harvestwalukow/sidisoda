// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", function () {
  // Add smooth scroll behavior to all anchor links
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Add scroll effect for navbar (only on desktop)
  const navbar = document.querySelector(".navbar");
  let lastScrollTop = 0;

  // Throttled scroll handler for better performance
  function handleScroll() {
    // Only apply scroll effects on desktop (768px and above)
    if (window.innerWidth > 768) {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      if (scrollTop > 100) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }

      lastScrollTop = scrollTop;
    }
  }

  // Use throttled scroll for better performance
  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });

  // Handle resize events to remove scrolled class on mobile
  window.addEventListener("resize", function () {
    if (window.innerWidth <= 768) {
      navbar.classList.remove("scrolled");
    }
  });

  // Remove parallax effect to match exact design

  // Add intersection observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe feature cards for animation
  const featureCards = document.querySelectorAll(".feature-card");
  featureCards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = `opacity 0.6s ease ${
      index * 0.1
    }s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });

  // CTA Button click effect
  const ctaButton = document.querySelector(".cta-button");

  if (ctaButton) {
    ctaButton.addEventListener("click", function (e) {
      // Create ripple effect
      const ripple = document.createElement("span");
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                pointer-events: none;
            `;

      this.appendChild(ripple);

      // Remove ripple after animation
      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.remove();
        }
      }, 600);

      // Add success message (you can customize this)
      setTimeout(() => {
        showNotification("Thanks for your interest! We'll be in touch soon.");
      }, 300);
    });
  }

  // Add CSS for ripple animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
        
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%);
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(139, 92, 246, 0.3);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
            font-family: 'Instrument Sans', sans-serif;
            font-weight: 500;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .mobile-menu-toggle {
            display: none;
            flex-direction: column;
            cursor: pointer;
            padding: 8px;
        }
        
        .mobile-menu-toggle span {
            width: 25px;
            height: 3px;
            background: #333;
            margin: 3px 0;
            transition: 0.3s;
            border-radius: 2px;
        }
        
        @media (max-width: 768px) {
            .mobile-menu-toggle {
                display: flex;
            }
            
                         .nav-menu {
                 position: fixed;
                 top: 80px;
                 left: -100%;
                 width: 100%;
                 height: calc(100vh - 80px);
                 background: rgba(255, 255, 255, 0.95);
                 backdrop-filter: blur(20px);
                 flex-direction: column;
                 justify-content: flex-start;
                 align-items: center;
                 padding-top: 2rem;
                 transition: left 0.3s ease;
                 gap: 2rem;
             }
            
            .nav-menu.active {
                left: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(1) {
                transform: rotate(-45deg) translate(-5px, 6px);
            }
            
            .mobile-menu-toggle.active span:nth-child(2) {
                opacity: 0;
            }
            
            .mobile-menu-toggle.active span:nth-child(3) {
                transform: rotate(45deg) translate(-5px, -6px);
            }
        }
    `;
  document.head.appendChild(style);

  // Add mobile menu functionality
  addMobileMenu();

  // Preload images for better performance
  preloadImages();
});

// Show notification function
function showNotification(message) {
  const notification = document.createElement("div");
  notification.className = "notification";
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add("show");
  }, 100);

  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 300);
  }, 3000);
}

// Coming Soon notification functions
function showComingSoon() {
  const notification = document.getElementById("comingSoon");
  if (notification) {
    notification.style.display = "flex";
  }
}

function hideComingSoon() {
  const notification = document.getElementById("comingSoon");
  if (notification) {
    notification.style.display = "none";
  }
}

// Add mobile menu toggle
function addMobileMenu() {
  const navContainer = document.querySelector(".nav-container");
  const navMenu = document.querySelector(".nav-menu");

  if (navContainer && navMenu) {
    const mobileToggle = document.createElement("div");
    mobileToggle.className = "mobile-menu-toggle";
    mobileToggle.innerHTML = "<span></span><span></span><span></span>";

    navContainer.appendChild(mobileToggle);

    mobileToggle.addEventListener("click", function () {
      this.classList.toggle("active");
      navMenu.classList.toggle("active");
    });

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-link");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        mobileToggle.classList.remove("active");
        navMenu.classList.remove("active");
      });
    });

    // Close menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!navContainer.contains(e.target)) {
        mobileToggle.classList.remove("active");
        navMenu.classList.remove("active");
      }
    });
  }
}

// Preload critical images
function preloadImages() {
  const imageUrls = [
    "static/can.png",
    "static/stomach.png",
    "static/sugar-cube.png",
    "static/capsule.png",
    "static/heart.png",
    "static/logo.png",
  ];

  imageUrls.forEach((url) => {
    const img = new Image();
    img.src = url;
  });
}

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Apply debouncing to scroll-intensive functions
const debouncedScroll = debounce(function () {
  // Any heavy scroll operations can go here
}, 16); // ~60fps

window.addEventListener("scroll", debouncedScroll);

// Add keyboard navigation support
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" || e.key === " ") {
    const focused = document.activeElement;
    if (focused.classList.contains("cta-button")) {
      e.preventDefault();
      focused.click();
    }
  }
});

// Add focus management for accessibility
document.addEventListener("DOMContentLoaded", function () {
  const focusableElements = document.querySelectorAll(
    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  );

  focusableElements.forEach((element) => {
    element.addEventListener("focus", function () {
      this.style.outline = "2px solid #8B5CF6";
      this.style.outlineOffset = "2px";
    });

    element.addEventListener("blur", function () {
      this.style.outline = "";
      this.style.outlineOffset = "";
    });
  });
});
