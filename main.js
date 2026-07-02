// Abhishek Kumar Interactive Portfolio Resume Logic

document.addEventListener('DOMContentLoaded', () => {
  // 1. Typing Animation
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'AI & ML Enthusiast',
    'Generative AI Developer',
    'Full Stack Developer',
    'LLMOps Specialist'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentRole = roles[roleIndex];
    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1500; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before starting new word
    }

    setTimeout(typeEffect, typingSpeed);
  }
  
  typeEffect();

  // 2. Project Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from other buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // 3. Theme Toggle (Dark / Light)
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle.querySelector('i');

  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    if (document.body.classList.contains('light-theme')) {
      themeIcon.className = 'fas fa-sun';
      showToast('Switched to Light Theme!');
    } else {
      themeIcon.className = 'fas fa-moon';
      showToast('Switched to Dark Theme!');
    }
  });

  // 4. Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  mobileMenuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-show');
    const icon = mobileMenuToggle.querySelector('i');
    if (navLinks.classList.contains('mobile-show')) {
      icon.className = 'fas fa-times';
    } else {
      icon.className = 'fas fa-bars';
    }
  });

  // Close mobile menu when a link is clicked
  const navAnchorLinks = document.querySelectorAll('.nav-links a');
  navAnchorLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-show');
      mobileMenuToggle.querySelector('i').className = 'fas fa-bars';
    });
  });

  // 5. Toast Notification System
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');

  function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // 6. Share Resume Action
  const shareButton = document.getElementById('share-resume');
  shareButton.addEventListener('click', () => {
    const shareUrl = window.location.href;
    
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('Resume link copied to clipboard!');
      }).catch(err => {
        showToast('Failed to copy link.');
      });
    } else {
      // Fallback
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        showToast('Resume link copied to clipboard!');
      } catch (err) {
        showToast('Could not copy link.');
      }
      document.body.removeChild(textArea);
    }
  });

  // 7. Print as PDF
  const downloadButton = document.getElementById('download-pdf');
  downloadButton.addEventListener('click', () => {
    window.print();
  });

  // 8. Contact Form Interaction
  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    // Simulate sending email/message
    const btn = contactForm.querySelector('button[type="submit"]');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('i');
    
    btn.disabled = true;
    btnText.textContent = 'Sending...';
    btnIcon.className = 'fas fa-spinner fa-spin';

    setTimeout(() => {
      btn.disabled = false;
      btnText.textContent = 'Message Sent!';
      btnIcon.className = 'fas fa-check-circle';
      showToast(`Thank you, ${name}! Your message has been sent successfully.`);
      contactForm.reset();
      
      setTimeout(() => {
        btnText.textContent = 'Send Message';
        btnIcon.className = 'fas fa-paper-plane';
      }, 3000);
    }, 1500);
  });

  // 9. Active Link Highlight on Scroll
  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navAnchorLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });
});
