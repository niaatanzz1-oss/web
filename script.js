document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------------
  // 1. Mobile Hamburger Menu Toggle
  // -------------------------------------------------------------
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', !isExpanded);
      navLinks.classList.toggle('active');
    });

    // Close menu when tapping any navigation link
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
          hamburger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  // -------------------------------------------------------------
  // 2. FAQ Accordion
  // -------------------------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const currentItem = question.closest('.faq-item');
      const isAlreadyExpanded = question.getAttribute('aria-expanded') === 'true';

      // Close other open FAQ items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== currentItem) {
          item.classList.remove('active');
          const button = item.querySelector('.faq-question');
          if (button) button.setAttribute('aria-expanded', 'false');
        }
      });

      // Toggle current FAQ item
      question.setAttribute('aria-expanded', !isAlreadyExpanded);
      if (currentItem) {
        currentItem.classList.toggle('active');
      }
    });
  });

  // -------------------------------------------------------------
  // 3. Back-to-Top Button
  // -------------------------------------------------------------
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    // Show button when scrolled down more than 300px
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    // Smooth scroll back to top when clicked
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
