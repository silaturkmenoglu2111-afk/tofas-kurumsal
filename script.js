(function () {
  const saved = localStorage.getItem('tofas-theme');
  if (saved === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

document.addEventListener('DOMContentLoaded', () => {

  const header = document.querySelector('.header-inner');
  if (header) {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'theme-toggle';
    themeBtn.setAttribute('aria-label', 'Tema Değiştir');
    themeBtn.title = 'Aydınlık / Karanlık Mod';

    const updateIcon = () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      themeBtn.innerHTML = isLight
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    };

    updateIcon();

    themeBtn.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('tofas-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('tofas-theme', 'light');
      }
      updateIcon();
    });

    const hamburger = header.querySelector('.hamburger');
    if (hamburger) {
      header.insertBefore(themeBtn, hamburger);
    } else {
      header.appendChild(themeBtn);
    }
  }

  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('click', e => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === currentFile) {
      a.classList.add('active');
    }
  });

  const mtabs = document.querySelectorAll('.mtab');
  const tcContents = document.querySelectorAll('.tab-content');

  mtabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      mtabs.forEach(b => b.classList.remove('active'));
      tcContents.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  const ctabs = document.querySelectorAll('.ctab');
  const cpanels = document.querySelectorAll('.corp-panel');

  ctabs.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      ctabs.forEach(b => b.classList.remove('active'));
      cpanels.forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  document.querySelectorAll('.tl-item').forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.tl-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  const form = document.getElementById('contactForm');
  const successMsg = document.querySelector('.form-success-msg');

  if (form) {
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('input', () => {
        field.closest('.fg').classList.remove('has-error');
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;

      const adSoyad = form.querySelector('#adSoyad');
      if (adSoyad && adSoyad.value.trim().length < 3) {
        adSoyad.closest('.fg').classList.add('has-error');
        ok = false;
      }

      const eposta = form.querySelector('#eposta');
      if (eposta && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta.value.trim())) {
        eposta.closest('.fg').classList.add('has-error');
        ok = false;
      }

      const konu = form.querySelector('#konu');
      if (konu && konu.value === '') {
        konu.closest('.fg').classList.add('has-error');
        ok = false;
      }

      const mesaj = form.querySelector('#mesaj');
      if (mesaj && mesaj.value.trim().length < 10) {
        mesaj.closest('.fg').classList.add('has-error');
        ok = false;
      }

      if (!ok) {
        const first = form.querySelector('.fg.has-error input, .fg.has-error textarea, .fg.has-error select');
        if (first) first.focus();
        return;
      }

      form.reset();
      if (successMsg) {
        successMsg.classList.add('show');
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => successMsg.classList.remove('show'), 6000);
      }
    });
  }

  const animateCount = (el, target, suffix = '') => {
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current).toLocaleString('tr-TR') + suffix;
      if (current >= target) clearInterval(timer);
    }, 16);
  };

  const observeCounters = () => {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.done) {
          entry.target.dataset.done = '1';
          const target = parseInt(entry.target.dataset.count);
          const suffix = entry.target.dataset.suffix || '';
          animateCount(entry.target, target, suffix);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(c => obs.observe(c));
  };
  observeCounters();

  const revealEls = document.querySelectorAll('.car-card, .feat-item, .nc-body, .info-card, .sus-item, .val-item, .partner-card, .tl-item');
  if (revealEls.length) {
    const revObs = new IntersectionObserver(entries => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, i * 60);
          revObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(24px)';
      el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      revObs.observe(el);
    });
  }

  const anaSayfaSlider = document.querySelectorAll('.hero-stripe');
  let aktifSlideIndex = 0;

  if (anaSayfaSlider.length > 0) {
    setInterval(() => {
      anaSayfaSlider[aktifSlideIndex].classList.remove('active');
      aktifSlideIndex = (aktifSlideIndex + 1) % anaSayfaSlider.length;
      anaSayfaSlider[aktifSlideIndex].classList.add('active');
    }, 3000);
  }

});

