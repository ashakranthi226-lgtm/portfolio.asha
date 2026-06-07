/**
 * Alladi Asha Kranthi Portfolio Interactivity Script
 */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------
   * 1. THEME TOGGLE SYSTEM
   * ------------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');

  // Retrieve saved theme or default to system preference (dark as backup)
  const getPreferredTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) return savedTheme;

    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  };

  const setTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  // Initialize
  setTheme(getPreferredTheme());

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
  });


  /* -------------------------------------------------------------
   * 2. MOBILE NAVIGATION DRAWER
   * ------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    mobileToggle.classList.toggle('open');
    navMenu.classList.toggle('open');
    document.body.classList.toggle('no-scroll');
  };

  const closeMobileMenu = () => {
    mobileToggle.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.classList.remove('no-scroll');
  };

  mobileToggle.addEventListener('click', toggleMobileMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu when clicking outside of it
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('open') &&
      !navMenu.contains(e.target) &&
      !mobileToggle.contains(e.target)) {
      closeMobileMenu();
    }
  });


  /* -------------------------------------------------------------
   * 3. TYPEWRITER EFFECT (HERO SUBTITLE)
   * ------------------------------------------------------------- */
  const typedTextSpan = document.querySelector(".typed-text");
  const textArray = ["Cyber Security Trainer.", "Python & Java Developer.", "Tech Innovator.", "Problem Solver."];
  const typingSpeed = 100;
  const erasingSpeed = 60;
  const newTextDelay = 2000; // Delay between full words
  let textArrayIndex = 0;
  let charIndex = 0;

  const type = () => {
    if (charIndex < textArray[textArrayIndex].length) {
      typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, newTextDelay);
    }
  };

  const erase = () => {
    if (charIndex > 0) {
      typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, erasingSpeed);
    } else {
      textArrayIndex = (textArrayIndex + 1) % textArray.length;
      setTimeout(type, typingSpeed + 50);
    }
  };

  // Start typing loop
  if (textArray.length && typedTextSpan) {
    setTimeout(type, 1000);
  }


  /* -------------------------------------------------------------
   * 4. STICKY HEADER & NAV ACTIVE LINK SPY
   * ------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');

  const handleScroll = () => {
    // Sticky Class Toggle
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Nav Link Scroll Spy
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120; // adjust offset for navbar height
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);


  /* -------------------------------------------------------------
   * 5. SCROLL-REVEAL OBSERVER & SKILL PROGRESS BARS
   * ------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const skillBars = document.querySelectorAll('.skill-bar-fill');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // If it's a skill wrapper, animate internal progress bars
        if (entry.target.classList.contains('about-skills')) {
          skillBars.forEach(bar => {
            const targetPct = bar.style.width;
            bar.style.width = '0%';
            setTimeout(() => {
              bar.style.width = targetPct;
            }, 100);
          });
        }

        // Unobserve once shown
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });


  /* -------------------------------------------------------------
   * 6. PROJECTS GALLERY FILTERING SYSTEM
   * ------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Set active category tab
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (filterValue === 'all' || cardCategory === filterValue) {
          card.classList.remove('hide');
          // Simple entry animation trigger
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
            card.style.transition = 'opacity 0.4s, transform 0.4s, border-color var(--transition-normal), box-shadow var(--transition-normal)';
          }, 50);
        } else {
          card.classList.add('hide');
        }
      });
    });
  });


  /* -------------------------------------------------------------
   * 7. PROJECT DETAILS MODAL DIALOG DATA & LOGIC
   * ------------------------------------------------------------- */

  // Case study definitions corresponding to card IDs
  const projectsData = {
    "1": {
      title: "Image Restoration Website",
      tags: ["Python", "Advanced Algorithms", "Web App", "Image Processing"],
      gradient: "img-gradient-1",
      desc: "An advanced web application created to enhance degraded and old photographic scans, eliminating digital noise, tears, and chromatic aberrations. It implements adaptive filtering and edge restoration matrices.",
      features: [
        "Integrated adaptive filters minimizing visual Gaussian noise profiles.",
        "Edge enhancement routines optimizing facial detail recognition patterns.",
        "Completed clean web platform utilizing structured server-side controllers.",
        "Designed convenient side-by-side comparative views for before-and-after evaluations."
      ],
      liveLink: "https://github.com",
      codeLink: "https://github.com"
    },
    "2": {
      title: "Sign Language Translator",
      tags: ["Python", "Machine Learning", "Computer Vision", "Accessibility"],
      gradient: "img-gradient-2",
      desc: "An innovative system created to bridge the communication gap between hearing-impaired communities and standard interfaces. It uses computer vision pipelines to analyze hand gestures in real-time, mapping them to speech and text.",
      features: [
        "Real-time skeletal hand tracking system analyzing joint angles and movements.",
        "Pre-trained gesture models translating key alphabet signs instantly.",
        "Synthesized audio playback delivering translated terms to listeners.",
        "Responsive web components detailing gesture guidelines and system logs."
      ],
      liveLink: "https://github.com",
      codeLink: "https://github.com"
    },
    "3": {
      title: "Cyber Security Threat Auditing",
      tags: ["Cyber Security", "Research & Development", "Threat Hunting", "Audit Labs"],
      gradient: "img-gradient-4",
      desc: "A compilation of technical studies, logs, and vulnerability audits completed during cybersecurity research internships. It focuses on isolating insecure local credentials, tracing malicious scans, and outlining hardening guidelines.",
      features: [
        "Conducted system audits mapping open local ports and network interfaces.",
        "Analyzed cryptography standards securing user and database credentials.",
        "Researched defensive configurations mitigating unauthorized execution vectors.",
        "Compiled robust audit documentation and developer security practices."
      ],
      liveLink: "https://github.com",
      codeLink: "https://github.com"
    }
  };

  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');

  // Modal Fields
  const modalImg = document.getElementById('modal-img');
  const modalFallbackTitle = document.getElementById('modal-fallback-title');
  const modalTags = document.getElementById('modal-tags');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalFeatures = document.getElementById('modal-features');
  const modalLiveLink = document.getElementById('modal-live-link');
  const modalCodeLink = document.getElementById('modal-code-link');

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    // Fill Modal Contents
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc;

    // Set fallback gradient image
    modalImg.className = `modal-fallback-img ${data.gradient}`;
    modalFallbackTitle.textContent = data.title;

    // Reset and Populate Tags
    modalTags.innerHTML = '';
    data.tags.forEach(tag => {
      const span = document.createElement('span');
      span.className = 'proj-tag';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    // Reset and Populate Features List
    modalFeatures.innerHTML = '';
    data.features.forEach(feat => {
      const li = document.createElement('li');
      li.textContent = feat;
      modalFeatures.appendChild(li);
    });

    // Setup Links
    modalLiveLink.href = data.liveLink;
    modalCodeLink.href = data.codeLink;

    // Trigger Class
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  };

  const closeModal = () => {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
  };

  // Add click listeners to all project detail cards
  const projectCardsElements = document.querySelectorAll('.project-card');
  projectCardsElements.forEach(card => {
    const id = card.getAttribute('data-id');
    const imageWrapper = card.querySelector('.project-img-wrapper');
    const textLinkBtn = card.querySelector('.open-modal-trigger');

    if (imageWrapper) {
      imageWrapper.addEventListener('click', () => openModal(id));
    }
    if (textLinkBtn) {
      textLinkBtn.addEventListener('click', () => openModal(id));
    }
  });

  // Close Event Listeners
  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', closeModal);

  // Close modal via Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('show')) {
      closeModal();
    }
  });


  /* -------------------------------------------------------------
   * 8. CONTACT FORM VALIDATION & SIMULATED SUBMIT
   * ------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const toast = document.getElementById('toast');
  const submitBtn = document.getElementById('form-submit-btn');

  // Input elements
  const inputName = document.getElementById('form-name');
  const inputEmail = document.getElementById('form-email');
  const inputMessage = document.getElementById('form-message');

  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  const checkFieldValidity = (inputEl) => {
    const groupEl = inputEl.parentElement;
    let isValid = true;

    if (inputEl.hasAttribute('required') && !inputEl.value.trim()) {
      isValid = false;
    } else if (inputEl.type === 'email' && inputEl.value.trim() && !validateEmail(inputEl.value)) {
      isValid = false;
    }

    if (isValid) {
      groupEl.classList.remove('error');
    } else {
      groupEl.classList.add('error');
    }

    return isValid;
  };

  // Live input change error resets
  [inputName, inputEmail, inputMessage].forEach(input => {
    if (input) {
      input.addEventListener('input', () => {
        checkFieldValidity(input);
      });
    }
  });

  // Form Submit
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Validate all required inputs
      const isNameValid = checkFieldValidity(inputName);
      const isEmailValid = checkFieldValidity(inputEmail);
      const isMsgValid = checkFieldValidity(inputMessage);

      if (isNameValid && isEmailValid && isMsgValid) {
        // Form is fully validated, trigger loading spinner
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API network call delay (1.5 seconds)
        setTimeout(() => {
          // Success Response simulation
          submitBtn.classList.remove('loading');
          submitBtn.disabled = false;

          // Reset form fields
          contactForm.reset();

          // Trigger Success Toast Notification
          toast.classList.add('show');

          // Clear toast after 4 seconds
          setTimeout(() => {
            toast.classList.remove('show');
          }, 4000);

        }, 1500);
      }
    });
  }


  /* -------------------------------------------------------------
   * 9. SMOOTH SECTION NAVIGATIONAL ANCHORS
   * ------------------------------------------------------------- */
  const allNavLinks = document.querySelectorAll('a[href^="#"]');

  allNavLinks.forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      // Don't override if logo link has specific behavior
      if (this.getAttribute('href') === '#') return;

      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        const offsetPosition = targetElement.offsetTop - 75; // Account for sticky navbar height

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

});
