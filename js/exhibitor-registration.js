/* ==========================================================================
   ExpoSphere — Exhibitor Registration Interactive Engine
   ========================================================================== */

const REG_EXHIBITIONS = [
  { id: 'global-tech-2027', title: 'Global Tech Expo 2027', venue: 'Frankfurt Messe', city: 'Frankfurt, Germany', dates: 'Mar 18–21, 2027', industry: 'Technology & AI' },
  { id: 'smart-mfg-2027', title: 'International Manufacturing Summit', venue: 'McCormick Place', city: 'Chicago, USA', dates: 'Apr 09–12, 2027', industry: 'Manufacturing' },
  { id: 'medtech-2027', title: 'MedTech Innovation Fair', venue: 'Marina Bay Sands', city: 'Singapore', dates: 'May 14–17, 2027', industry: 'Healthcare' },
  { id: 'agriworld-2027', title: 'AgriWorld Trade Exhibition', venue: 'Dubai World Trade Centre', city: 'Dubai, UAE', dates: 'Jun 22–25, 2027', industry: 'Agriculture' },
  { id: 'ev-mobility-2027', title: 'Global Automotive & EV Mobility Expo', venue: 'Tokyo Big Sight', city: 'Tokyo, Japan', dates: 'Aug 19–22, 2027', industry: 'Automotive' },
  { id: 'clean-energy-2027', title: 'Future Energy & Sustainability Forum', venue: 'Messe Berlin', city: 'Berlin, Germany', dates: 'Sep 08–10, 2027', industry: 'Energy' },
  { id: 'edtech-summit-2027', title: 'International EdTech & Research Expo', venue: 'Jio World Convention Centre', city: 'Mumbai, India', dates: 'Oct 14–16, 2027', industry: 'Education' }
];

const BOOTH_META = {
  Standard: { label: 'Standard Booth', dims: '3m × 3m (9 sqm)', type: 'Single Aisle' },
  Premium: { label: 'Premium Booth', dims: '6m × 4m (24 sqm)', type: 'Dual-Aisle Corner' },
  Island: { label: 'Island Booth', dims: '8m × 8m (64 sqm)', type: '360° Open Pavilion' }
};

document.addEventListener('DOMContentLoaded', () => {
  // 1. Section 02: Why Exhibit Interactive Editorial Rows
  const whyRows = document.querySelectorAll('.why-exhibit-row');
  const whyImg = document.getElementById('whyExhibitImg');
  const whyEyebrow = document.getElementById('whyExhibitEyebrow');
  const whyTitle = document.getElementById('whyExhibitCaptionTitle');
  const whyMeta = document.getElementById('whyExhibitCaptionMeta');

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

  // 2. Section 03 & Step 02: Interactive Booth Selection Sync
  const boothCards = document.querySelectorAll('.booth-option-card');
  const boothSelect = document.getElementById('regBoothTypeSelect');

  const syncBoothSelection = (boothKey) => {
    if (!BOOTH_META[boothKey]) return;
    if (boothSelect) boothSelect.value = boothKey;

    boothCards.forEach((card) => {
      const isMatch = card.dataset.boothOption === boothKey;
      card.classList.toggle('selected', isMatch);

      const badge = card.querySelector('.booth-selected-badge');
      const btn = card.querySelector('.booth-select-trigger');
      if (badge) badge.classList.toggle('d-none', !isMatch);
      if (btn) {
        btn.classList.toggle('btn-expo-primary', isMatch);
        btn.classList.toggle('btn-expo-outline', !isMatch);
        btn.textContent = isMatch
          ? `Selected: ${BOOTH_META[card.dataset.boothOption].label}`
          : `Select ${BOOTH_META[card.dataset.boothOption].label}`;
      }
    });
  };

  boothCards.forEach((card) => {
    const handlePick = () => syncBoothSelection(card.dataset.boothOption);
    card.addEventListener('click', handlePick);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handlePick();
      }
    });
  });

  boothSelect?.addEventListener('change', () => {
    syncBoothSelection(boothSelect.value);
  });

  // 3. Connect Available Exhibitions Dropdown & URL Query Prefills
  const expoSelect = document.getElementById('regExhibitionSelect');
  const eventSummary = document.getElementById('regEventSummary');
  const boothIdInput = document.getElementById('regBoothIdInput');

  if (expoSelect) {
    expoSelect.innerHTML = REG_EXHIBITIONS.map(
      (ev) => `<option value="${ev.id}">${ev.title} (${ev.city})</option>`
    ).join('');
  }

  const updateExpoSummary = () => {
    const selected = REG_EXHIBITIONS.find((e) => e.id === expoSelect?.value) || REG_EXHIBITIONS[0];
    if (selected && eventSummary) {
      eventSummary.innerHTML = `
        <div><strong>${selected.venue}</strong> • ${selected.city}</div>
        <div><span class="badge rounded-pill" style="background: #EDE9FE; color: #5B21B6;">${selected.industry}</span> <span class="ms-2 fw-bold">${selected.dates}</span></div>
      `;
    }
  };

  expoSelect?.addEventListener('change', updateExpoSummary);

  // Check URL parameters (?event=...&booth=...)
  const params = new URLSearchParams(window.location.search);
  const qEvent = params.get('event');
  const qBooth = params.get('booth');
  if (qEvent && expoSelect) {
    const foundEv = REG_EXHIBITIONS.find((e) => e.id === qEvent);
    if (foundEv) expoSelect.value = foundEv.id;
  }
  if (qBooth && boothIdInput) {
    boothIdInput.value = qBooth;
    // Match Island / Premium / Standard heuristic by prefix/num if helpful
    if (qBooth.startsWith('A-101') || qBooth.startsWith('B-201') || qBooth.startsWith('C-301')) {
      syncBoothSelection('Island');
    } else if (qBooth.endsWith('02') || qBooth.endsWith('03') || qBooth.endsWith('05')) {
      syncBoothSelection('Premium');
    } else {
      syncBoothSelection('Standard');
    }
  } else {
    syncBoothSelection('Premium');
  }
  updateExpoSummary();

  // 4. Four-Step Form Wizard with Preservation & Validation
  const formEl = document.getElementById('exhibitorRegForm');
  const panes = Array.from(document.querySelectorAll('[data-step-pane]'));
  const stepPills = Array.from(document.querySelectorAll('[data-step-indicator]'));
  const stepLabel = document.getElementById('regStepLabel');
  const progressPct = document.getElementById('regProgressPct');
  const progressBar = document.getElementById('regProgressBar');
  const confPanel = document.getElementById('regConfirmationPanel');
  const progressWrapper = document.getElementById('regProgressWrapper');

  const STEP_TITLES = [
    '',
    'Step 01 of 04 — Company Information',
    'Step 02 of 04 — Exhibition Details',
    'Step 03 of 04 — Representative Details',
    'Step 04 of 04 — Review & Submit'
  ];

  let currentStep = 1;

  const isEmailValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
  const isPhoneValid = (val) => {
    const digits = val.replace(/\D/g, '');
    return digits.length >= 7 && /^[+\d\s().-]+$/.test(val.trim());
  };

  const validatePane = (stepNum) => {
    const pane = panes.find((p) => Number(p.dataset.stepPane) === stepNum);
    if (!pane) return true;

    let valid = true;
    const fields = pane.querySelectorAll('input, select, textarea');

    fields.forEach((field) => {
      field.classList.remove('is-invalid');
      const val = field.value.trim();

      if (field.type === 'checkbox' && field.hasAttribute('required') && !field.checked) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.hasAttribute('required') && !val) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.id === 'regRepEmail' && val && !isEmailValid(val)) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.id === 'regRepPhone' && val && !isPhoneValid(val)) {
        field.classList.add('is-invalid');
        valid = false;
      } else if (field.id === 'regWebsite' && val && !/^https?:\/\/.+\..+/i.test(val)) {
        field.classList.add('is-invalid');
        valid = false;
      }
    });

    if (!valid) {
      const firstBad = pane.querySelector('.is-invalid');
      firstBad?.focus();
    }
    return valid;
  };

  // Clear invalid outline on live input
  formEl?.querySelectorAll('input, select, textarea').forEach((el) => {
    el.addEventListener('input', () => el.classList.remove('is-invalid'));
    el.addEventListener('change', () => el.classList.remove('is-invalid'));
  });

  const escapeHtml = (str) =>
    String(str || '—')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const populateReview = () => {

    const company = document.getElementById('regCompanyName')?.value.trim();
    const industry = document.getElementById('regIndustry')?.value;
    const country = document.getElementById('regCountry')?.value.trim();
    const website = document.getElementById('regWebsite')?.value.trim();

    const selectedExpo = REG_EXHIBITIONS.find((e) => e.id === expoSelect?.value) || REG_EXHIBITIONS[0];
    const boothKey = boothSelect?.value || 'Premium';
    const boothInfo = BOOTH_META[boothKey];
    const prefId = boothIdInput?.value.trim() || 'Assign best available in hall';
    const objective = document.getElementById('regObjective')?.value;
    const utilities = Array.from(document.querySelectorAll('.reg-utility-chk:checked')).map((c) => c.value);

    const repName = document.getElementById('regRepName')?.value.trim();
    const repRole = document.getElementById('regRepRole')?.value.trim();
    const repEmail = document.getElementById('regRepEmail')?.value.trim();
    const repPhone = document.getElementById('regRepPhone')?.value.trim();

    const compEl = document.getElementById('reviewCompanyBlock');
    if (compEl) {
      compEl.innerHTML = `
        <div><strong>Company:</strong> ${escapeHtml(company)}</div>
        <div><strong>Industry:</strong> ${escapeHtml(industry)}</div>
        <div><strong>Country:</strong> ${escapeHtml(country)}</div>
        <div><strong>Website:</strong> ${escapeHtml(website || 'Not provided')}</div>
      `;
    }

    const expoEl = document.getElementById('reviewExpoBlock');
    if (expoEl) {
      expoEl.innerHTML = `
        <div><strong>Exhibition:</strong> ${escapeHtml(selectedExpo.title)} (${escapeHtml(selectedExpo.dates)})</div>
        <div><strong>Booth Format:</strong> ${escapeHtml(boothInfo.label)} • ${escapeHtml(boothInfo.dims)}</div>
        <div><strong>Preferred Booth ID:</strong> ${escapeHtml(prefId)}</div>
        <div><strong>Objective:</strong> ${escapeHtml(objective)}</div>
        <div><strong>Utilities:</strong> ${utilities.length ? escapeHtml(utilities.join(', ')) : 'Standard package utilities'}</div>
      `;
    }

    const repEl = document.getElementById('reviewRepBlock');
    if (repEl) {
      repEl.innerHTML = `
        <div class="col-md-6"><strong>Contact:</strong> ${escapeHtml(repName)} (${escapeHtml(repRole)})</div>
        <div class="col-md-3"><strong>Email:</strong> ${escapeHtml(repEmail)}</div>
        <div class="col-md-3"><strong>Phone:</strong> ${escapeHtml(repPhone)}</div>
      `;
    }
  };

  const goToStep = (targetStep) => {
    currentStep = targetStep;
    panes.forEach((pane) => {
      pane.classList.toggle('d-none', Number(pane.dataset.stepPane) !== currentStep);
    });

    stepPills.forEach((pill) => {
      const n = Number(pill.dataset.stepIndicator);
      pill.classList.toggle('active', n === currentStep);
      pill.classList.toggle('completed', n < currentStep);
    });

    const pct = currentStep * 25;
    if (stepLabel) stepLabel.textContent = STEP_TITLES[currentStep];
    if (progressPct) progressPct.textContent = `${pct}% Complete`;
    if (progressBar) progressBar.style.width = `${pct}%`;

    if (currentStep === 4) populateReview();
  };

  document.querySelectorAll('[data-next-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!validatePane(currentStep)) return;
      goToStep(Number(btn.dataset.nextStep));
    });
  });

  document.querySelectorAll('[data-prev-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToStep(Number(btn.dataset.prevStep));
    });
  });

  document.querySelectorAll('[data-jump-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      goToStep(Number(btn.dataset.jumpStep));
    });
  });

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    // Double check all 3 prior steps before final submission
    if (!validatePane(1)) { goToStep(1); return; }
    if (!validatePane(2)) { goToStep(2); return; }
    if (!validatePane(3)) { goToStep(3); return; }

    const selectedExpo = REG_EXHIBITIONS.find((ev) => ev.id === expoSelect?.value) || REG_EXHIBITIONS[0];
    const boothInfo = BOOTH_META[boothSelect?.value || 'Premium'];
    const refCode = `EXP-2027-${Math.floor(1000 + Math.random() * 9000)}`;

    const confRef = document.getElementById('confRefId');
    const confSummary = document.getElementById('confSummaryBox');
    if (confRef) confRef.textContent = `APPLICATION REF: ${refCode}`;
    if (confSummary) {
      const repEmail = document.getElementById('regRepEmail')?.value.trim();
      const company = document.getElementById('regCompanyName')?.value.trim();
      confSummary.innerHTML = `
        <div class="row g-2 small">
          <div class="col-md-6"><strong>Exhibiting Organization:</strong> ${escapeHtml(company)}</div>
          <div class="col-md-6"><strong>Selected Exhibition:</strong> ${escapeHtml(selectedExpo.title)}</div>
          <div class="col-md-6"><strong>Venue &amp; Dates:</strong> ${escapeHtml(selectedExpo.venue)}, ${escapeHtml(selectedExpo.city)} • ${escapeHtml(selectedExpo.dates)}</div>
          <div class="col-md-6"><strong>Booth Allocation Tier:</strong> ${escapeHtml(boothInfo.label)} (${escapeHtml(boothInfo.dims)})</div>
          <div class="col-12"><strong>Primary Representative Email:</strong> ${escapeHtml(repEmail)}</div>
        </div>
      `;
    }

    formEl.classList.add('d-none');
    progressWrapper?.classList.add('d-none');
    confPanel?.classList.remove('d-none');
    confPanel?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  document.getElementById('regResetNewBtn')?.addEventListener('click', () => {
    formEl?.reset();
    syncBoothSelection('Premium');
    updateExpoSummary();
    goToStep(1);
    confPanel?.classList.add('d-none');
    progressWrapper?.classList.remove('d-none');
    formEl?.classList.remove('d-none');
  });
});
