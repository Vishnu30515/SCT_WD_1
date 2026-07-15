document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Scroll Styling for Header Navbar ---
  const header = document.getElementById('main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  // Initial check on page load (in case user refreshed scrolled down)
  handleScroll();
  // --- 2. Mobile Burger Menu Toggler ---
  const burgerToggle = document.getElementById('burger-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const toggleMobileMenu = () => {
    const isActive = burgerToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    burgerToggle.setAttribute('aria-expanded', isActive);
  };
  const closeMobileMenu = () => {
    burgerToggle.classList.remove('active');
    navMenu.classList.remove('active');
    burgerToggle.setAttribute('aria-expanded', 'false');
  };
  burgerToggle.addEventListener('click', toggleMobileMenu);
  // Close menu when a navigation item is clicked (for responsive mobile navigation)
  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });
  // --- 3. Scroll Spy / Active Menu Item Indicator ---
  const sections = document.querySelectorAll('section[id]');
  
  // Intersection Observer configuration
  // Adjust rootMargin so sections are activated when they dominate the viewport
  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -50% 0px',
    threshold: 0
  };
  const observerCallback = (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update active class on nav links
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  };
  const observer = new IntersectionObserver(observerCallback, observerOptions);
  sections.forEach(section => observer.observe(section));
  // --- 4. Interactive Live Demo Playground Toggles ---
  const playOpts = document.querySelectorAll('.playground-opt');
  const previewContents = document.querySelectorAll('.preview-content');
  playOpts.forEach(btn => {
    btn.addEventListener('click', () => {
      // Deactivate all option buttons
      playOpts.forEach(opt => opt.classList.remove('active'));
      // Activate selected button
      btn.classList.add('active');
      // Hide all preview boxes
      previewContents.forEach(content => content.classList.remove('active'));
      
      // Show correct preview box based on target
      const targetId = `preview-${btn.getAttribute('data-target')}`;
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.classList.add('active');
      }
    });
  });
  // --- 5. Pricing Billing Cycle Toggle (Monthly vs Yearly) ---
  const billingCheckbox = document.getElementById('pricing-billing-checkbox');
  const labelMonthly = document.getElementById('billing-monthly');
  const labelYearly = document.getElementById('billing-yearly');
  
  const priceStarter = document.getElementById('price-starter');
  const pricePro = document.getElementById('price-pro');
  const priceEnterprise = document.getElementById('price-enterprise');
  // Rates definition
  const rates = {
    monthly: { starter: 19, pro: 49, enterprise: 149 },
    yearly: { starter: 15, pro: 39, enterprise: 119 }
  };
  const updatePricing = () => {
    const isYearly = billingCheckbox.checked;
    
    if (isYearly) {
      labelMonthly.classList.remove('active');
      labelYearly.classList.add('active');
      
      // Update values with visual counter tick
      animateNumberChange(priceStarter, rates.yearly.starter);
      animateNumberChange(pricePro, rates.yearly.pro);
      animateNumberChange(priceEnterprise, rates.yearly.enterprise);
    } else {
      labelMonthly.classList.add('active');
      labelYearly.classList.remove('active');
      
      // Update values
      animateNumberChange(priceStarter, rates.monthly.starter);
      animateNumberChange(pricePro, rates.monthly.pro);
      animateNumberChange(priceEnterprise, rates.monthly.enterprise);
    }
  };
  // Helper function to animate pricing text change
  const animateNumberChange = (element, targetValue) => {
    const startValue = parseInt(element.textContent, 10);
    if (startValue === targetValue) return;
    let currentValue = startValue;
    const duration = 250; // ms
    const stepTime = 20; // ms
    const steps = duration / stepTime;
    const increment = (targetValue - startValue) / steps;
    let stepCount = 0;
    const timer = setInterval(() => {
      currentValue += increment;
      stepCount++;
      
      if (stepCount >= steps) {
        clearInterval(timer);
        element.textContent = targetValue;
      } else {
        element.textContent = Math.round(currentValue);
      }
    }, stepTime);
  };
  billingCheckbox.addEventListener('change', updatePricing);
});
