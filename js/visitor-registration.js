/* ==========================================================================
   ExpoSphere — Visitor Registration & Digital Pass Engine
   ========================================================================== */

const VR_EXHIBITIONS = [
  { id: 'global-tech-2027', title: 'Global Tech Expo 2027', venue: 'Frankfurt Messe', city: 'Frankfurt, Germany', dates: 'Mar 18–21, 2027', industry: 'Technology & AI' },
  { id: 'smart-mfg-2027', title: 'International Manufacturing Summit', venue: 'McCormick Place', city: 'Chicago, USA', dates: 'Apr 09–12, 2027', industry: 'Manufacturing' },
  { id: 'medtech-2027', title: 'MedTech Innovation Fair', venue: 'Marina Bay Sands', city: 'Singapore', dates: 'May 14–17, 2027', industry: 'Healthcare' },
  { id: 'agriworld-2027', title: 'AgriWorld Trade Exhibition', venue: 'Dubai World Trade Centre', city: 'Dubai, UAE', dates: 'Jun 22–25, 2027', industry: 'Agriculture' },
  { id: 'urban-build-2027', title: 'World Infrastructure & Smart Cities', venue: 'ExCeL London', city: 'London, UK', dates: 'Jul 10–13, 2027', industry: 'Construction' },
  { id: 'ev-mobility-2027', title: 'Global Automotive & EV Mobility Expo', venue: 'Tokyo Big Sight', city: 'Tokyo, Japan', dates: 'Aug 19–22, 2027', industry: 'Automotive' },
  { id: 'clean-energy-2027', title: 'Future Energy & Sustainability Forum', venue: 'Messe Berlin', city: 'Berlin, Germany', dates: 'Sep 08–10, 2027', industry: 'Energy' },
  { id: 'edtech-summit-2027', title: 'International EdTech & Research Expo', venue: 'Jio World Convention Centre', city: 'Mumbai, India', dates: 'Oct 14–16, 2027', industry: 'Education' }
];

const VR_PASS_META = {
  'Day Visitor': { label: 'Day Visitor Pass', scope: 'Single-Day Exhibition Floor Access' },
  'Business Pass': { label: 'Full Business Pass', scope: 'All Show Days + Plenaries' },
  'VIP Delegate': { label: 'Executive VIP Delegate', scope: 'Priority Express + VIP Lounges' }
};

document.addEventListener('DOMContentLoaded', () => {
  const escapeHtml = (str) =>
    String(str || '—')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  // 1. Section 02: Why Attend Interactive Rows
  const whyRows = document.querySelectorAll('#whyVisitList .why-exhibit-row');
  const whyImg = document.getElementById('whyVisitImg');
  const whyEyebrow = document.getElementById('whyVisitEyebrow');
  const whyTitle = document.getElementById('whyVisitCaptionTitle');
  const whyMeta = document.getElementById('whyVisitCaptionMeta');

  whyRows.forEach((row) => {
    const activateRow = () => {
      whyRows.forEach((r) => r.classList.remove('active'));
      row.classList.add('active');
      if (whyImg && row.dataset.img) whyImg.src = row.dataset.img;
      if (whyEyebrow) whyEyebrow.textContent = row.dataset.eyebrow || '';
      if (whyTitle) whyTitle.textContent = row.dataset.title || '';
      if (whyMeta) whyMeta.textContent = row.dataset.meta || '';
    };
    row.addEventListener('mouseenter', activateRow);
    row.addEventListener('click', activateRow);
  });

  // 2. Section 03 & Step 02: Interactive Pass Tier Selection Sync
  const passCards = document.querySelectorAll('[data-pass-option]');
  const passSelect = document.getElementById('vrPassTypeSelect');

  const syncPassSelection = (passKey) => {
    if (!VR_PASS_META[passKey]) return;
    if (passSelect) passSelect.value = passKey;

    passCards.forEach((card) => {
      const isMatch = card.dataset.passOption === passKey;
      card.classList.toggle('selected', isMatch);

      const badge = card.querySelector('.pass-selected-badge');
      const btn = card.querySelector('.pass-select-trigger');
      if (badge) badge.classList.toggle('d-none', !isMatch);
      if (btn) {
        btn.classList.toggle('btn-expo-primary', isMatch);
        btn.classList.toggle('btn-expo-outline', !isMatch);
        btn.textContent = isMatch
          ? `Selected: ${passKey}`
          : `Select ${VR_PASS_META[card.dataset.passOption].label}`;
      }
    });
  };

  passCards.forEach((card) => {
    const pickPass = () => syncPassSelection(card.dataset.passOption);
    card.addEventListener('click', pickPass);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        pickPass();
      }
    });
  });

  passSelect?.addEventListener('change', () => {
    syncPassSelection(passSelect.value);
  });

  // 3. Populate Exhibition Dropdown + URL Param Support (?event=...)
  const eventSelect = document.getElementById('vrEventSelect');
  const eventSummary = document.getElementById('vrEventSummary');

  if (eventSelect) {
    eventSelect.innerHTML = VR_EXHIBITIONS.map(
      (ev) => `<option value="${ev.id}">${ev.title} (${ev.city})</option>`
    ).join('');
  }

  const updateEventSummary = () => {
    const ev = VR_EXHIBITIONS.find((x) => x.id === eventSelect?.value) || VR_EXHIBITIONS[0];
    if (ev && eventSummary) {
      eventSummary.innerHTML = `
        <div><strong>${escapeHtml(ev.venue)}</strong> • ${escapeHtml(ev.city)}</div>
        <div><span class="badge rounded-pill" style="background: #EDE9FE; color: #5B21B6;">${escapeHtml(ev.industry)}</span> <span class="ms-2 fw-bold">${escapeHtml(ev.dates)}</span></div>
      `;
    }
  };

  eventSelect?.addEventListener('change', updateEventSummary);

  const params = new URLSearchParams(window.location.search);
  const qEvent = params.get('event');
  if (qEvent && eventSelect) {
    const match = VR_EXHIBITIONS.find((x) => x.id === qEvent);
    if (match) eventSelect.value = match.id;
  }
  syncPassSelection('Business Pass');
  updateEventSummary();

  // 4. Three-Step Visitor Registration Wizard
  const formEl = document.getElementById('visitorRegForm');
  const panes = Array.from(document.querySelectorAll('[data-vr-pane]'));
  const stepPills = Array.from(document.querySelectorAll('[data-vr-indicator]'));
  const stepLabel = document.getElementById('vrStepLabel');
  const progressPct = document.getElementById('vrProgressPct');
  const progressBar = document.getElementById('vrProgressBar');
  const progressWrap = document.getElementById('vrProgressWrapper');
  const confPanel = document.getElementById('vrConfirmationPanel');

  const STEP_TITLES = [
    '',
    'Step 01 of 03 — Delegate Profile',
    'Step 02 of 03 — Exhibition & Pass',
    'Step 03 of 03 — Review & Issue Pass'
  ];

  let currentStep = 1;

  const isEmailValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  const isPhoneValid = (val) => {
    const digits = val.replace(/\D/g, '');
    return digits.length >= 7 && /^[+\d\s().-]+$/.test(val.trim());
  };

  const validatePane = (stepNum) => {
    const pane = panes.find((p) => Number(p.dataset.vrPane) === stepNum);
    if (!pane) return true;

    let valid = true;
    pane.querySelectorAll('input, select, textarea').forEach((field) => {
      field.classList.remove('is-invalid');
      const val = field.value.trim();

      if (field.type === 'checkbox' && field.hasAttribute('required') && !field.checked) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.hasAttribute('required') && !val) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.id === 'vrEmail' && val && !isEmailValid(val)) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.id === 'vrPhone' && val && !isPhoneValid(val)) {
        field.classList.add('is-invalid');
        valid = false;
      }
    });

    if (!valid) pane.querySelector('.is-invalid')?.focus();
    return valid;
  };

  formEl?.querySelectorAll('input, select').forEach((el) => {
    el.addEventListener('input', () => el.classList.remove('is-invalid'));
    el.addEventListener('change', () => el.classList.remove('is-invalid'));
  });

  const populateReview = () => {
    const fullName = document.getElementById('vrFullName')?.value.trim();
    const jobTitle = document.getElementById('vrJobTitle')?.value.trim();
    const email = document.getElementById('vrEmail')?.value.trim();
    const phone = document.getElementById('vrPhone')?.value.trim();
    const company = document.getElementById('vrCompany')?.value.trim();
    const country = document.getElementById('vrCountry')?.value.trim();

    const selectedEv = VR_EXHIBITIONS.find((e) => e.id === eventSelect?.value) || VR_EXHIBITIONS[0];
    const passKey = passSelect?.value || 'Business Pass';
    const passInfo = VR_PASS_META[passKey];
    const schedule = document.getElementById('vrVisitWindow')?.value;
    const groupSize = document.getElementById('vrGroupSize')?.value;
    const interests = Array.from(document.querySelectorAll('.vr-interest-chk:checked')).map((c) => c.value);

    const vBlock = document.getElementById('vrReviewVisitorBlock');
    if (vBlock) {
      vBlock.innerHTML = `
        <div><strong>Delegate:</strong> ${escapeHtml(fullName)} (${escapeHtml(jobTitle)})</div>
        <div><strong>Company:</strong> ${escapeHtml(company)} • ${escapeHtml(country)}</div>
        <div><strong>Email:</strong> ${escapeHtml(email)}</div>
        <div><strong>Phone:</strong> ${escapeHtml(phone)}</div>
      `;
    }

    const pBlock = document.getElementById('vrReviewPassBlock');
    if (pBlock) {
      pBlock.innerHTML = `
        <div><strong>Exhibition:</strong> ${escapeHtml(selectedEv.title)}</div>
        <div><strong>Venue &amp; Dates:</strong> ${escapeHtml(selectedEv.venue)} (${escapeHtml(selectedEv.dates)})</div>
        <div><strong>Pass Tier:</strong> ${escapeHtml(passInfo.label)}</div>
        <div><strong>Schedule:</strong> ${escapeHtml(schedule)} • ${escapeHtml(groupSize)}</div>
        <div><strong>Tracks:</strong> ${interests.length ? escapeHtml(interests.join(', ')) : 'All Industries'}</div>
      `;
    }
  };

  const goToStep = (targetStep) => {
    currentStep = targetStep;
    panes.forEach((pane) => pane.classList.toggle('d-none', Number(pane.dataset.vrPane) !== currentStep));
    stepPills.forEach((pill) => {
      const n = Number(pill.dataset.vrIndicator);
      pill.classList.toggle('active', n === currentStep);
      pill.classList.toggle('completed', n < currentStep);
    });

    const pct = Math.min(100, currentStep * 33 + (currentStep === 3 ? 1 : 0));
    if (stepLabel) stepLabel.textContent = STEP_TITLES[currentStep];
    if (progressPct) progressPct.textContent = `${pct}% Complete`;
    if (progressBar) progressBar.style.width = `${pct}%`;

    if (currentStep === 3) populateReview();
  };

  document.querySelectorAll('[data-vr-next]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!validatePane(currentStep)) return;
      goToStep(Number(btn.dataset.vrNext));
    });
  });

  document.querySelectorAll('[data-vr-prev]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.vrPrev)));
  });

  document.querySelectorAll('[data-vr-jump]').forEach((btn) => {
    btn.addEventListener('click', () => goToStep(Number(btn.dataset.vrJump)));
  });

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validatePane(1)) { goToStep(1); return; }
    if (!validatePane(2)) { goToStep(2); return; }
    if (!validatePane(3)) return;

    const fullName = document.getElementById('vrFullName')?.value.trim();
    const jobTitle = document.getElementById('vrJobTitle')?.value.trim();
    const company = document.getElementById('vrCompany')?.value.trim();
    const email = document.getElementById('vrEmail')?.value.trim();
    const schedule = document.getElementById('vrVisitWindow')?.value;
    const selectedEv = VR_EXHIBITIONS.find((x) => x.id === eventSelect?.value) || VR_EXHIBITIONS[0];
    const passInfo = VR_PASS_META[passSelect?.value || 'Business Pass'];
    const refId = `EXP-VIS-${Math.floor(1000 + Math.random() * 9000)}`;

    const setT = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    setT('vrTicketTierBadge', passInfo.label.toUpperCase());
    setT('vrTicketEvent', selectedEv.title);
    setT('vrTicketVenue', `${selectedEv.venue}, ${selectedEv.city} • ${selectedEv.dates}`);
    setT('vrTicketRef', refId);

    const detailsEl = document.getElementById('vrTicketDetails');
    if (detailsEl) {
      detailsEl.innerHTML = `
        <div class="col-sm-6"><small class="text-white-50 d-block">Delegate Name</small><strong>${escapeHtml(fullName)}</strong></div>
        <div class="col-sm-6"><small class="text-white-50 d-block">Organization &amp; Title</small><strong>${escapeHtml(company)} • ${escapeHtml(jobTitle)}</strong></div>
        <div class="col-sm-6"><small class="text-white-50 d-block">Credential Access</small><strong>${escapeHtml(schedule)}</strong></div>
        <div class="col-sm-6"><small class="text-white-50 d-block">Pass Email</small><strong>${escapeHtml(email)}</strong></div>
      `;
    }

    formEl.classList.add('d-none');
    progressWrap?.classList.add('d-none');
    confPanel?.classList.remove('d-none');
    confPanel?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('vrPrintPassBtn')?.addEventListener('click', () => {
    window.print();
  });

  document.getElementById('vrResetNewBtn')?.addEventListener('click', () => {
    formEl?.reset();
    syncPassSelection('Business Pass');
    updateEventSummary();
    goToStep(1);
    confPanel?.classList.add('d-none');
    progressWrap?.classList.remove('d-none');
    formEl?.classList.remove('d-none');
  });
});
