/* ==========================================================================
   ExpoSphere — Main Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle with localStorage Persistence
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const STORAGE_KEY = 'exposphere-theme';

  const applyTheme = (theme) => {
    htmlEl.setAttribute('data-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
    }
  };

  const savedTheme = localStorage.getItem(STORAGE_KEY) || 'light';
  applyTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = htmlEl.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(STORAGE_KEY, next);
    });
  }

  // 2. Sticky Navbar Scroll Effect
  const navbar = document.getElementById('mainNavbar');
  const handleScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // 3. IntersectionObserver Fallback (Deferred when Motion Engine handles .reveal)
  if (!document.documentElement.classList.contains('expo-motion-active')) {
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('visible'));
    }
  }

  // 4. Back to Top Button
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. Section 02: Interactive Exhibition Category Filter
  const expoFilterData = {
    all: {
      id: 'global-tech-2027',
      badge: 'TECHNOLOGY & AI',
      title: 'GLOBAL TECH EXPO',
      meta: 'MAR 18–21 • FRANKFURT',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'
    },
    tech: {
      id: 'global-tech-2027',
      badge: 'TECHNOLOGY & AI',
      title: 'GLOBAL TECH EXPO',
      meta: 'MAR 18–21 • FRANKFURT',
      img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80'
    },
    mfg: {
      id: 'smart-mfg-2027',
      badge: 'MANUFACTURING',
      title: 'SMART MFG EXPO',
      meta: 'APR 09–12 • CHICAGO',
      img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80'
    },
    health: {
      id: 'medtech-2027',
      badge: 'HEALTHCARE & MEDTECH',
      title: 'MEDTECH FAIR',
      meta: 'MAY 14–17 • SINGAPORE',
      img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80'
    },
    agri: {
      id: 'agriworld-2027',
      badge: 'AGRICULTURE & AGRITECH',
      title: 'AGRIWORLD EXPO',
      meta: 'JUN 22–25 • DUBAI',
      img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80'
    }
  };

  const filterTabs = document.querySelectorAll('#expoFilterTabs .expo-pill-tab');
  const featuredCard = document.getElementById('featuredExpoCard');
  const featuredImg = document.getElementById('featuredExpoImg');
  const featuredBadge = document.getElementById('featuredExpoBadge');
  const featuredTitle = document.getElementById('featuredExpoTitle');
  const featuredMeta = document.getElementById('featuredExpoMeta');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const data = expoFilterData[tab.dataset.cat];
      if (data) {
        if (featuredCard) featuredCard.href = `event-detail.html?id=${data.id}`;
        if (featuredImg) featuredImg.src = data.img;
        if (featuredBadge) featuredBadge.textContent = data.badge;
        if (featuredTitle) featuredTitle.textContent = data.title;
        if (featuredMeta) featuredMeta.textContent = data.meta;
      }
    });
  });

  // 6. Section 03: Horizontal Industry Selector
  const indButtons = document.querySelectorAll('.industry-index-btn[data-num]');
  const indImg = document.getElementById('indImg');
  const indNum = document.getElementById('indNum');
  const indTitle = document.getElementById('indTitle');
  const indDesc = document.getElementById('indDesc');

  indButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      indButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (indImg) indImg.src = btn.dataset.img;
      if (indNum) indNum.textContent = btn.dataset.num;
      if (indTitle) indTitle.textContent = btn.dataset.title;
      if (indDesc) indDesc.textContent = btn.dataset.desc;
    });
  });

  // 7. Section 05: Blueprint Booth Selector
  const bpBooths = document.querySelectorAll('.bp-booth');
  const bpBoothId = document.getElementById('bpBoothId');
  const bpBoothStatus = document.getElementById('bpBoothStatus');
  const bpBoothImg = document.getElementById('bpBoothImg');
  const boothImages = [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80'
  ];

  bpBooths.forEach((booth, idx) => {
    booth.addEventListener('click', () => {
      bpBooths.forEach((b) => b.classList.remove('selected'));
      booth.classList.add('selected');
      if (bpBoothId) bpBoothId.textContent = 'Booth ' + booth.dataset.booth;
      if (bpBoothStatus) bpBoothStatus.textContent = booth.dataset.status;
      if (bpBoothImg) bpBoothImg.src = boothImages[idx % boothImages.length];
    });
  });

  // 8. Sections 04 & 08: Lightbox Modal
  const lightboxTriggers = document.querySelectorAll('.lightbox-trigger');
  const lightboxModalEl = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  if (lightboxModalEl && window.bootstrap) {
    const lightboxModal = new bootstrap.Modal(lightboxModalEl);
    lightboxTriggers.forEach((trigger) => {
      trigger.style.cursor = 'pointer';
      trigger.addEventListener('click', () => {
        if (lightboxImg) lightboxImg.src = trigger.dataset.src;
        if (lightboxCaption) lightboxCaption.textContent = trigger.dataset.caption || '';
        lightboxModal.show();
      });
    });
  }

  // 9. About Us: Interactive Audience Selector & Industry Hover
  const audButtons = document.querySelectorAll('[data-aud]');
  const audImg = document.getElementById('audImg');
  const audTag = document.getElementById('audTag');
  const audTitle = document.getElementById('audTitle');
  const audDesc = document.getElementById('audDesc');

  audButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      audButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (audImg) audImg.src = btn.dataset.img;
      if (audTag) audTag.textContent = 'AUDIENCE ' + btn.dataset.aud;
      if (audTitle) audTitle.textContent = btn.dataset.title;
      if (audDesc) audDesc.textContent = btn.dataset.desc;
    });
  });

  const aboutIndItems = document.querySelectorAll('#aboutIndustryList .journal-entry');
  const aboutIndImg = document.getElementById('aboutIndImg');
  aboutIndItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      aboutIndItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');
      if (aboutIndImg) aboutIndImg.src = item.dataset.img;
    });
  });

  // 10. Upcoming Events Page: Live Search & Filter
  const searchInput = document.getElementById('eventSearchInput');
  const industryFilter = document.getElementById('eventIndustryFilter');
  const locationFilter = document.getElementById('eventLocationFilter');
  const resetFiltersBtn = document.getElementById('resetEventFilters');
  const calItems = document.querySelectorAll('.event-cal-item');

  const filterCalendar = () => {
    const q = (searchInput?.value || '').toLowerCase();
    const ind = industryFilter?.value || 'all';
    const loc = locationFilter?.value || 'all';
    calItems.forEach((item) => {
      const matchName = item.dataset.name.toLowerCase().includes(q);
      const matchInd = ind === 'all' || item.dataset.industry === ind;
      const matchLoc = loc === 'all' || item.dataset.location === loc;
      item.style.display = matchName && matchInd && matchLoc ? '' : 'none';
    });
  };

  if (searchInput) searchInput.addEventListener('input', filterCalendar);
  if (industryFilter) industryFilter.addEventListener('change', filterCalendar);
  if (locationFilter) locationFilter.addEventListener('change', filterCalendar);
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (industryFilter) industryFilter.value = 'all';
      if (locationFilter) locationFilter.value = 'all';
      filterCalendar();
    });
  }
});

// 10. Interactive Exhibition Matchmaker (Homepage)
document.addEventListener('DOMContentLoaded', () => {
  const mmSteps = [
    {
      title: 'Which industry interests you?',
      options: ['Technology & Innovation', 'Manufacturing & Engineering', 'Lifestyle & Design', 'Healthcare & Wellness']
    },
    {
      title: 'What is your primary objective?',
      options: ['Discover new products', 'Generate business leads', 'Showcase my brand', 'Build industry connections']
    },
    {
      title: 'What type of exhibition experience do you prefer?',
      options: ['Large international expos', 'Focused industry trade fairs', 'Business networking events', 'Product showcase exhibitions']
    }
  ];

  const mmAnswers = [0, 0, 0];
  let mmCurrent = 0;

  const mmQTitle = document.getElementById('mmQuestionTitle');
  const mmOpts = document.getElementById('mmOptionsList');
  const mmStepLabel = document.getElementById('mmStepLabel');
  const mmPct = document.getElementById('mmProgressPct');
  const mmBar = document.getElementById('mmProgressBar');
  const mmBack = document.getElementById('mmBackBtn');
  const mmNext = document.getElementById('mmNextBtn');
  const mmQWrap = document.getElementById('mmQuestionWrap');
  const mmRWrap = document.getElementById('mmResultWrap');
  const mmNav = document.getElementById('mmNavControls');
  const mmZoneLabel = document.getElementById('mmIsoZoneLabel');

  if (!mmOpts || !mmQTitle) return;

  const updateIsoHighlight = (zoneIdx) => {
    for (let i = 0; i < 4; i++) {
      const poly = document.getElementById(`isoZone${i}`);
      if (poly) poly.setAttribute('fill', i === zoneIdx ? '#5B21B6' : '#26334D');
    }
    if (mmZoneLabel) mmZoneLabel.textContent = mmSteps[0].options[zoneIdx].toUpperCase();
  };

  const renderMmStep = () => {
    const step = mmSteps[mmCurrent];
    mmQTitle.textContent = step.title;
    if (mmStepLabel) mmStepLabel.textContent = `STEP 0${mmCurrent + 1} / 03`;
    const pct = Math.round(((mmCurrent + 1) / 3) * 100);
    if (mmPct) mmPct.textContent = `${pct}% Complete`;
    if (mmBar) mmBar.style.width = `${pct}%`;
    if (mmBack) mmBack.disabled = mmCurrent === 0;
    if (mmNext) mmNext.innerHTML = mmCurrent === 2 ? 'See My Match <i class="bi bi-stars"></i>' : 'Continue <i class="bi bi-arrow-right"></i>';

    const keys = ['A', 'B', 'C', 'D'];
    mmOpts.innerHTML = step.options
      .map(
        (opt, idx) => `
      <button type="button" class="matchmaker-option ${mmAnswers[mmCurrent] === idx ? 'selected' : ''}" data-opt-idx="${idx}">
        <span class="matchmaker-key">${keys[idx]}</span>
        <span>${opt}</span>
      </button>`
      )
      .join('');

    mmOpts.querySelectorAll('.matchmaker-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        mmAnswers[mmCurrent] = Number(btn.dataset.optIdx);
        if (mmCurrent === 0) updateIsoHighlight(mmAnswers[0]);
        renderMmStep();
      });
    });
  };

  mmBack?.addEventListener('click', () => {
    if (mmCurrent > 0) {
      mmCurrent--;
      renderMmStep();
    }
  });

  mmNext?.addEventListener('click', () => {
    if (mmCurrent < 2) {
      mmCurrent++;
      renderMmStep();
    } else {
      const recs = [
        { title: 'Global Tech Expo 2027', desc: 'Frankfurt Messe, Germany • Matched for Technology & Innovation.' },
        { title: 'International Manufacturing Summit', desc: 'McCormick Place, Chicago • Matched for Manufacturing & Engineering.' },
        { title: 'World Design & Lifestyle Expo', desc: 'ExCeL London, UK • Matched for Lifestyle & Design.' },
        { title: 'MedTech Innovation Fair', desc: 'Marina Bay Sands, Singapore • Matched for Healthcare & Wellness.' }
      ];
      const rec = recs[mmAnswers[0]];
      const rTitle = document.getElementById('mmResultTitle');
      const rDesc = document.getElementById('mmResultDesc');
      if (rTitle) rTitle.textContent = rec.title;
      if (rDesc) rDesc.textContent = rec.desc;
      mmQWrap?.classList.add('d-none');
      mmNav?.classList.add('d-none');
      mmRWrap?.classList.remove('d-none');
    }
  });

  document.getElementById('mmRestartBtn')?.addEventListener('click', () => {
    mmCurrent = 0;
    mmQWrap?.classList.remove('d-none');
    mmNav?.classList.remove('d-none');
    mmRWrap?.classList.add('d-none');
    renderMmStep();
  });

  renderMmStep();
});

// 11. Global Profile Account Modal (Login & Register via Navbar Profile Dropdown)
document.addEventListener('DOMContentLoaded', () => {
  const authLinks = document.querySelectorAll('[data-expo-auth]');
  if (!authLinks.length) return;

  if (!document.getElementById('expoAuthModal')) {
    const modalHtml = `
      <div class="modal fade" id="expoAuthModal" tabindex="-1" aria-labelledby="expoAuthModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content rounded-4 overflow-hidden" style="background: var(--bg-surface); color: var(--text-primary); border: 1px solid var(--border-subtle);">
            <div class="modal-header border-0 pb-2 px-4 pt-4">
              <div>
                <small class="eyebrow-label d-block mb-1" style="font-size: 0.7rem;">ExpoSphere Portal</small>
                <h5 class="modal-title font-heading fw-bold" id="expoAuthModalTitle">Account Sign In</h5>
              </div>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body px-4 pb-4">
              <div class="d-flex gap-2 mb-4" id="expoAuthTabs">
                <button type="button" class="expo-pill-tab active flex-grow-1" data-auth-tab="login">Login</button>
                <button type="button" class="expo-pill-tab flex-grow-1" data-auth-tab="register">Register</button>
              </div>
              <form id="expoAuthForm" class="needs-validation" novalidate>
                <div class="mb-3 d-none" id="expoAuthNameGroup">
                  <label class="form-label small fw-bold">Full Name *</label>
                  <input type="text" class="form-control" id="expoAuthName" placeholder="Elena Rostova">
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-bold">Work Email *</label>
                  <input type="email" class="form-control" id="expoAuthEmail" placeholder="name@company.com" required>
                </div>
                <div class="mb-3">
                  <label class="form-label small fw-bold">Password *</label>
                  <input type="password" class="form-control" id="expoAuthPass" placeholder="••••••••" minlength="6" required>
                </div>
                <button type="submit" class="btn-expo-primary w-100 mb-3" id="expoAuthSubmitBtn">Sign In to ExpoSphere</button>
                <div class="text-center small text-muted pt-2 border-top" style="border-color: var(--border-subtle) !important;">
                  Registering an exhibition booth or visitor pass?
                  <div class="d-flex justify-content-center gap-3 mt-1">
                    <a href="exhibitor-registration.html" class="fw-bold" style="color: #5B21B6;">Exhibitor Registration</a>
                    <a href="visitor-registration.html" class="fw-bold" style="color: #5B21B6;">Visitor Registration</a>
                  </div>
                </div>
              </form>
              <div id="expoAuthSuccess" class="text-center py-4 d-none">
                <i class="bi bi-check-circle-fill fs-1 mb-2 d-block" style="color: #5B21B6;"></i>
                <h6 class="font-heading fw-bold mb-1" id="expoAuthSuccessTitle">Signed In (Demo Preview)</h6>
                <p class="small text-secondary mb-0">Account credentials validated cleanly for this static portal preview.</p>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
  }

  const modalEl = document.getElementById('expoAuthModal');
  const modal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;
  const authForm = document.getElementById('expoAuthForm');
  const authSuccess = document.getElementById('expoAuthSuccess');
  const nameGroup = document.getElementById('expoAuthNameGroup');
  const nameInput = document.getElementById('expoAuthName');
  const titleEl = document.getElementById('expoAuthModalTitle');
  const submitBtn = document.getElementById('expoAuthSubmitBtn');
  const successTitle = document.getElementById('expoAuthSuccessTitle');
  let activeMode = 'login';

  const setAuthMode = (mode) => {
    activeMode = mode;
    authForm?.classList.remove('d-none', 'was-validated');
    authSuccess?.classList.add('d-none');
    document.querySelectorAll('[data-auth-tab]').forEach((t) => t.classList.toggle('active', t.dataset.authTab === mode));
    const isReg = mode === 'register';
    if (nameGroup) nameGroup.classList.toggle('d-none', !isReg);
    if (nameInput) nameInput.required = isReg;
    if (titleEl) titleEl.textContent = isReg ? 'Create ExpoSphere Account' : 'Account Sign In';
    if (submitBtn) submitBtn.textContent = isReg ? 'Create Account' : 'Sign In to ExpoSphere';
    if (successTitle) successTitle.textContent = isReg ? 'Account Created (Demo Preview)' : 'Signed In (Demo Preview)';
  };

  authLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      setAuthMode(link.dataset.expoAuth === 'register' ? 'register' : 'login');
      modal?.show();
    });
  });

  document.querySelectorAll('[data-auth-tab]').forEach((tab) => {
    tab.addEventListener('click', () => setAuthMode(tab.dataset.authTab));
  });

  authForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!authForm.checkValidity()) {
      authForm.classList.add('was-validated');
      return;
    }
    authForm.classList.add('d-none');
    authSuccess?.classList.remove('d-none');
  });

  // Global Exhibition Spheres Interactive Rolling Selector (Homepage Section 06B)
  const sphereItems = document.querySelectorAll('#expoSpheresRow .expo-sphere-item');
  if (sphereItems.length) {
    const sphereCatalog = [
      {
        cat: 'TECHNOLOGY & AI',
        meta: 'Frankfurt Messe, Germany • March 18–21, 2027',
        title: 'Global Tech Expo 2027 — Main Computing & AI Halls',
        desc: '1,200+ robotics, semiconductor, and cloud enterprise exhibitors showcasing autonomous factories across Halls A–C with 48,000+ buyers.',
        booths: '38 Booths Open',
        href: 'event-detail.html?id=global-tech-2027'
      },
      {
        cat: 'MANUFACTURING',
        meta: 'McCormick Place, Chicago • April 09–12, 2027',
        title: 'Smart Manufacturing Summit 2027 — Robotics & Tooling',
        desc: '850+ heavy precision engineering, CNC machinery, and automated logistics showcases uniting North American industrial supply chains.',
        booths: '24 Booths Open',
        href: 'event-detail.html?id=smart-mfg-2027'
      },
      {
        cat: 'HEALTHCARE & MEDTECH',
        meta: 'Marina Bay Sands, Singapore • May 14–17, 2027',
        title: 'MedTech World 2027 — Surgical & Biotech Pavilion',
        desc: '740+ clinical diagnostics, hospital robotics, and medical device leaders welcoming APAC institutional procurement delegations.',
        booths: '19 Booths Open',
        href: 'event-detail.html?id=medtech-2027'
      },
      {
        cat: 'AGRICULTURE & AGRITECH',
        meta: 'World Trade Centre, Dubai • June 22–25, 2027',
        title: 'AgriWorld Global 2027 — Smart Farming & Cold Chain',
        desc: '620+ vertical farming, autonomous irrigation, and arid-climate agribusiness innovators across MENA & Asia trade corridors.',
        booths: '31 Booths Open',
        href: 'event-detail.html?id=agriworld-2027'
      },
      {
        cat: 'ENERGY & INFRASTRUCTURE',
        meta: 'ExCeL London, UK • July 10–13, 2027',
        title: 'CleanGrid Expo 2027 — Battery Storage & Smart Grids',
        desc: '910+ utility-scale storage, hydrogen transmission, and zero-emission fleet builders connecting with European energy ministers.',
        booths: '27 Booths Open',
        href: 'floor-plan.html'
      }
    ];

    const spCat = document.getElementById('spOrbitCat');
    const spMeta = document.getElementById('spOrbitMeta');
    const spTitle = document.getElementById('spOrbitTitle');
    const spDesc = document.getElementById('spOrbitDesc');
    const spBooths = document.getElementById('spOrbitBooths');
    const spLink = document.getElementById('spOrbitLink');
    let activeSphereIdx = 0;

    const activateSphere = (idx) => {
      activeSphereIdx = idx;
      const d = sphereCatalog[idx];
      sphereItems.forEach((btn, i) => btn.classList.toggle('active', i === idx));
      if (spCat) spCat.textContent = d.cat;
      if (spMeta) spMeta.textContent = d.meta;
      if (spTitle) spTitle.textContent = d.title;
      if (spDesc) spDesc.textContent = d.desc;
      if (spBooths) spBooths.textContent = d.booths;
      if (spLink) spLink.setAttribute('href', d.href);
    };

    let autoSphereTimer = setInterval(() => {
      activateSphere((activeSphereIdx + 1) % sphereCatalog.length);
    }, 4500);

    sphereItems.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        activateSphere(i);
        clearInterval(autoSphereTimer);
        autoSphereTimer = setInterval(() => {
          activateSphere((activeSphereIdx + 1) % sphereCatalog.length);
        }, 5500);
      });
    });
  }
});
