/**
 * Amizex Accounting Solutions — Core Frontend Interactivity
 * Pure Vanilla JavaScript (ES6+), Zero External Dependencies
 */
(function () {
  'use strict';

  const SERVICE_CATALOG = {
    bookkeeping: {
      code: 'Service Pillar 01',
      title: 'Bookkeeping Services',
      description:
        'Consistent, accurate day-to-day bookkeeping designed to keep your general ledger reconciled, audit-ready, and easy to understand every week of the year.',
      note: '',
      link: 'services.html#bookkeeping',
      deliverables: [
        'Daily Transaction Recording',
        'Income & Expense Tracking',
        'Bank Reconciliation',
        'Accounts Payable & Receivable',
        'Monthly Bookkeeping'
      ]
    },
    reporting: {
      code: 'Service Pillar 02',
      title: 'Accounting & Financial Reporting',
      description:
        'Decision-ready financial statements and analytical summaries that turn reconciled ledger activity into clear management insights.',
      note: '',
      link: 'services.html#reporting',
      deliverables: [
        'Profit & Loss Statements',
        'Balance Sheets',
        'Cash Flow Statements',
        'Financial Analysis',
        'Monthly & Annual Reports'
      ]
    },
    payroll: {
      code: 'Service Pillar 03',
      title: 'Payroll Management',
      description:
        'Systematic salary processing, employee payroll records, and reconciliation workflows that ensure accurate, confidential, and timely workforce administration.',
      note: '',
      link: 'services.html#payroll',
      deliverables: [
        'Salary Processing',
        'Employee Payroll Records',
        'Payslip Preparation',
        'Payroll Calculations',
        'Payroll Reconciliation',
        'Payroll Reporting'
      ]
    },
    tax: {
      code: 'Service Pillar 04',
      title: 'Tax & Compliance Support',
      description:
        'Organized tax documentation, structured record management, and administrative preparation support so your schedules stay orderly year-round.',
      note: 'Provided subject to applicable jurisdictional rules and professional authorization requirements.',
      link: 'services.html#tax-compliance',
      deliverables: [
        'Tax Documentation',
        'Tax Return Preparation Support',
        'Tax Record Management',
        'Compliance Documentation',
        'Tax Administrative Support'
      ]
    },
    software: {
      code: 'Service Pillar 05',
      title: 'Accounting Software Management',
      description:
        'End-to-end cloud accounting configuration, historical data migration, and ongoing reconciliation across leading platforms.',
      note: '',
      link: 'services.html#software',
      deliverables: [
        'QuickBooks Online',
        'Xero',
        'Zoho Books',
        'Accounting Software Setup',
        'Data Migration',
        'Reconciliation & Reporting'
      ]
    },
    budgeting: {
      code: 'Service Pillar 06',
      title: 'Budgeting Services',
      description:
        'Structured annual and departmental budget frameworks that establish clear spending limits, resource allocation targets, and regular variance reviews.',
      note: '',
      link: 'services.html#budgeting',
      deliverables: [
        'Annual Operating Budgets',
        'Departmental & Cost Budgets',
        'Budget vs. Actual Tracking',
        'Variance Analysis',
        'Periodic Budget Reviews'
      ]
    },
    forecasting: {
      code: 'Service Pillar 07',
      title: 'Financial Forecasting',
      description:
        'Forward-looking cash flow models, revenue projections, and scenario analysis designed to support confident capital and operational planning.',
      note: '',
      link: 'services.html#forecasting',
      deliverables: [
        'Cash Flow Forecasting',
        'Revenue & Expense Projections',
        'Rolling 12-Month Forecasts',
        'Scenario & Sensitivity Modeling',
        'Working Capital Projections'
      ]
    }
  };

  const CHECK_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>';

  document.addEventListener('DOMContentLoaded', () => {
    setDynamicYear();
    initActiveNavigation();
    initScrollHeaderAndTopButton();
    initDropdownNavigation();
    initMobileNavigation();
    initSmoothScrolling();
    initInteractiveServiceCards();
    initServiceCategoryFilter();
    initFaqAccordion();
    initContactFormValidation();
    initScrollReveal();
  });

  function setDynamicYear() {
    const yearEls = document.querySelectorAll('[data-current-year]');
    const year = new Date().getFullYear();
    yearEls.forEach((el) => {
      el.textContent = String(year);
    });
  }

  /**
   * 1. Active navigation states for desktop & mobile links
   */
  function initActiveNavigation() {
    const path = window.location.pathname;
    const rawPage = path.substring(path.lastIndexOf('/') + 1);
    const currentPage = rawPage === '' ? 'index.html' : rawPage;

    const navTargets = document.querySelectorAll('[data-nav]');
    navTargets.forEach((el) => {
      if (el.getAttribute('data-nav') === currentPage) {
        el.classList.add('is-active');
        if (el.tagName === 'A') {
          el.setAttribute('aria-current', 'page');
        }
      }
    });
  }

  /**
   * 2. Sticky header elevation & Back-to-top button
   */
  function initScrollHeaderAndTopButton() {
    const header = document.querySelector('[data-header]');
    const backToTopBtn = document.querySelector('[data-back-to-top]');

    const updateScrollState = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 16);
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('is-visible', scrollY > 360);
      }
    };

    window.addEventListener('scroll', updateScrollState, { passive: true });
    updateScrollState();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
      });
    }
  }

  /**
   * 3. Desktop Dropdown Navigation (hover, click, keyboard, outside click)
   */
  function initDropdownNavigation() {
    const dropdownItems = document.querySelectorAll('[data-dropdown]');
    if (!dropdownItems.length) return;

    const closeAllDropdowns = () => {
      dropdownItems.forEach((item) => {
        item.classList.remove('is-dropdown-open');
        const toggle = item.querySelector('[data-dropdown-toggle]');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
      });
    };

    dropdownItems.forEach((item) => {
      const toggle = item.querySelector('[data-dropdown-toggle]');
      if (!toggle) return;

      let closeTimer = null;

      const openMenu = () => {
        if (closeTimer) clearTimeout(closeTimer);
        closeAllDropdowns();
        item.classList.add('is-dropdown-open');
        toggle.setAttribute('aria-expanded', 'true');
      };

      const scheduleClose = () => {
        closeTimer = setTimeout(() => {
          item.classList.remove('is-dropdown-open');
          toggle.setAttribute('aria-expanded', 'false');
        }, 160);
      };

      item.addEventListener('mouseenter', openMenu);
      item.addEventListener('mouseleave', scheduleClose);

      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        const isOpen = item.classList.contains('is-dropdown-open');
        if (isOpen) {
          closeAllDropdowns();
        } else {
          openMenu();
        }
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('[data-dropdown]')) {
        closeAllDropdowns();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllDropdowns();
      }
    });
  }

  /**
   * 4. Responsive Mobile Navigation & Submenu Toggle
   */
  function initMobileNavigation() {
    const toggleBtn = document.querySelector('[data-mobile-toggle]');
    const drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggleBtn || !drawer) return;

    const setDrawerState = (open) => {
      toggleBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      drawer.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };

    toggleBtn.addEventListener('click', () => {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    // Mobile submenu accordion
    const mobileDropdownBtns = drawer.querySelectorAll('[data-mobile-dropdown]');
    mobileDropdownBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        const submenu = btn.nextElementSibling;
        btn.setAttribute('aria-expanded', String(!expanded));
        if (submenu && submenu.hasAttribute('data-mobile-submenu')) {
          submenu.classList.toggle('is-open', !expanded);
        }
      });
    });

    // Close drawer when selecting a link
    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setDrawerState(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && drawer.classList.contains('is-open')) {
        setDrawerState(false);
      }
    });
  }

  /**
   * 5. Smooth Scrolling for same-page hash anchors
   */
  function initSmoothScrolling() {
    const header = document.querySelector('[data-header]');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        e.preventDefault();
        const headerOffset = header ? header.offsetHeight + 16 : 24;
        const targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: targetTop,
          behavior: prefersReduced ? 'auto' : 'smooth'
        });
      });
    });
  }

  /**
   * 6. Interactive Service Cards (Homepage)
   */
  function initInteractiveServiceCards() {
    const cards = Array.from(document.querySelectorAll('[data-service-card]'));
    const panel = document.querySelector('[data-service-panel]');
    if (!cards.length || !panel) return;

    const codeEl = panel.querySelector('[data-panel-code]');
    const titleEl = panel.querySelector('[data-panel-title]');
    const descEl = panel.querySelector('[data-panel-desc]');
    const noteEl = panel.querySelector('[data-panel-note]');
    const linkEl = panel.querySelector('[data-panel-link]');
    const listEl = panel.querySelector('[data-panel-list]');

    const renderService = (key) => {
      const data = SERVICE_CATALOG[key];
      if (!data) return;

      cards.forEach((card) => {
        const isTarget = card.getAttribute('data-service-card') === key;
        card.classList.toggle('is-selected', isTarget);
        card.setAttribute('aria-selected', String(isTarget));
      });

      if (codeEl) codeEl.textContent = data.code;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.description;
      if (linkEl) linkEl.setAttribute('href', data.link);

      if (noteEl) {
        if (data.note) {
          noteEl.textContent = data.note;
          noteEl.hidden = false;
        } else {
          noteEl.textContent = '';
          noteEl.hidden = true;
        }
      }

      if (listEl) {
        listEl.innerHTML = data.deliverables
          .map((item) => `<li>${CHECK_ICON_SVG}<span>${escapeHtml(item)}</span></li>`)
          .join('');
      }
    };

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        const key = card.getAttribute('data-service-card');
        renderService(key);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
          e.preventDefault();
          const next = cards[(index + 1) % cards.length];
          next.focus();
          renderService(next.getAttribute('data-service-card'));
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
          e.preventDefault();
          const prev = cards[(index - 1 + cards.length) % cards.length];
          prev.focus();
          renderService(prev.getAttribute('data-service-card'));
        }
      });
    });
  }

  /**
   * 7. Service Category Filter Pills (services.html)
   */
  function initServiceCategoryFilter() {
    const filterButtons = document.querySelectorAll('[data-filter]');
    const serviceModules = document.querySelectorAll('[data-service-category]');
    if (!filterButtons.length || !serviceModules.length) return;

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

        serviceModules.forEach((module) => {
          const matches = category === 'all' || module.getAttribute('data-service-category') === category;
          module.classList.toggle('is-hidden', !matches);
        });
      });
    });
  }

  /**
   * 8. Accessible FAQ Accordion
   */
  function initFaqAccordion() {
    const faqList = document.querySelector('[data-faq-list]');
    if (!faqList) return;

    const questions = faqList.querySelectorAll('.faq-question');

    const syncHeights = () => {
      questions.forEach((btn) => {
        const panelId = btn.getAttribute('aria-controls');
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const expanded = btn.getAttribute('aria-expanded') === 'true';
        panel.style.maxHeight = expanded ? `${panel.scrollHeight}px` : '0px';
      });
    };

    questions.forEach((btn) => {
      btn.addEventListener('click', () => {
        const isExpanded = btn.getAttribute('aria-expanded') === 'true';

        // Close others for clean editorial focus
        questions.forEach((otherBtn) => {
          otherBtn.setAttribute('aria-expanded', 'false');
        });

        btn.setAttribute('aria-expanded', String(!isExpanded));
        syncHeights();
      });
    });

    window.addEventListener('resize', syncHeights);
    syncHeights();
  }

  /**
   * 9. Contact Form Validation & Query Pre-fill (contact.html)
   */
  function initContactFormValidation() {
    const form = document.querySelector('[data-contact-form]');
    if (!form) return;

    const serviceSelect = form.querySelector('#requiredService');
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedService = urlParams.get('service');
    if (serviceSelect && preselectedService && SERVICE_CATALOG[preselectedService]) {
      serviceSelect.value = preselectedService;
    }

    const fields = {
      fullName: {
        el: form.querySelector('#fullName'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).')
      },
      businessEmail: {
        el: form.querySelector('#businessEmail'),
        validate: (val) => {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          return emailPattern.test(val.trim()) ? '' : 'Please enter a valid business email address.';
        }
      },
      companyName: {
        el: form.querySelector('#companyName'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your company name.')
      },
      country: {
        el: form.querySelector('#country'),
        validate: (val) => (val.trim().length >= 2 ? '' : 'Please enter your country of operation.')
      },
      requiredService: {
        el: form.querySelector('#requiredService'),
        validate: (val) => (val.trim() !== '' ? '' : 'Please select a required service category.')
      },
      message: {
        el: form.querySelector('#message'),
        validate: (val) => (val.trim().length >= 15 ? '' : 'Please provide a brief overview of at least 15 characters.')
      }
    };

    const statusBanner = document.getElementById('form-status-banner');
    const statusText = document.getElementById('form-status-text');

    const validateField = (key) => {
      const field = fields[key];
      if (!field || !field.el) return true;

      const errorEl = document.getElementById(`${key}-error`);
      const errorMsg = field.validate(field.el.value);

      field.el.classList.toggle('is-invalid', Boolean(errorMsg));
      field.el.setAttribute('aria-invalid', String(Boolean(errorMsg)));
      if (errorEl) errorEl.textContent = errorMsg;

      return !errorMsg;
    };

    Object.keys(fields).forEach((key) => {
      const fieldEl = fields[key].el;
      if (!fieldEl) return;

      fieldEl.addEventListener('blur', () => validateField(key));
      fieldEl.addEventListener('input', () => {
        if (fieldEl.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
      fieldEl.addEventListener('change', () => {
        if (fieldEl.classList.contains('is-invalid')) {
          validateField(key);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (statusBanner) statusBanner.classList.remove('is-visible');

      let firstInvalidKey = null;
      let allValid = true;

      Object.keys(fields).forEach((key) => {
        const isValid = validateField(key);
        if (!isValid) {
          allValid = false;
          if (!firstInvalidKey) firstInvalidKey = key;
        }
      });

      if (!allValid) {
        if (firstInvalidKey && fields[firstInvalidKey].el) {
          fields[firstInvalidKey].el.focus();
        }
        return;
      }

      const nameVal = fields.fullName.el.value.trim();
      const companyVal = fields.companyName.el.value.trim();
      const serviceText = fields.requiredService.el.options[fields.requiredService.el.selectedIndex].text;

      if (statusBanner && statusText) {
        statusText.textContent = `Thank you, ${nameVal} (${companyVal}). Your inquiry regarding "${serviceText}" passed validation. Because this static site uses placeholder contact channels without a backend server, please connect your preferred form endpoint or email handler to transmit submissions live.`;
        statusBanner.classList.add('is-visible');
      }

      form.reset();
    });
  }

  /**
   * 10. Scroll Reveal Animations via IntersectionObserver
   */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!revealEls.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
})();
