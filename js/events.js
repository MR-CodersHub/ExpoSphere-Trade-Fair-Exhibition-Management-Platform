/* ==========================================================================
   ExpoSphere — Upcoming Events Directory, Calendar & Filtering Engine
   ========================================================================== */

const EXPOSPHERE_EVENTS = [
  {
    id: 'global-tech-2027',
    title: 'Global Tech Expo 2027',
    industry: 'Technology',
    type: 'Trade Fair',
    startDate: '2027-03-18',
    endDate: '2027-03-21',
    dateLabel: 'Mar 18–21, 2027',
    duration: '4 Days',
    venue: 'Frankfurt Messe',
    city: 'Frankfurt',
    country: 'Germany',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80',
    desc: 'Europe’s flagship convergence for industrial robotics, enterprise AI, cloud infrastructure, and semiconductor manufacturing.',
    highlights: ['Keynote AI Plenary', 'Robotics Live Arena', '200+ Semiconductor Pavilions']
  },
  {
    id: 'smart-mfg-2027',
    title: 'International Manufacturing Summit',
    industry: 'Manufacturing',
    type: 'Industry Exhibition',
    startDate: '2027-04-09',
    endDate: '2027-04-12',
    dateLabel: 'Apr 09–12, 2027',
    duration: '4 Days',
    venue: 'McCormick Place',
    city: 'Chicago',
    country: 'USA',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80',
    desc: 'Live precision machinery demonstrations, sustainable supply-chain solutions, and Industry 4.0 leadership keynotes.',
    highlights: ['CNC Live Demos', 'Smart Factory Twins', 'OEM Buyer Matchmaking']
  },
  {
    id: 'medtech-2027',
    title: 'MedTech Innovation Fair',
    industry: 'Healthcare',
    type: 'Trade Fair',
    startDate: '2027-05-14',
    endDate: '2027-05-17',
    dateLabel: 'May 14–17, 2027',
    duration: '4 Days',
    venue: 'Marina Bay Sands',
    city: 'Singapore',
    country: 'Singapore',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80',
    desc: 'Connecting hospital networks, biotech innovators, and medical device manufacturers across 65 countries.',
    highlights: ['Surgical Robotics Zone', 'Clinical Diagnostics Forum', 'Regulatory Workshops']
  },
  {
    id: 'agriworld-2027',
    title: 'AgriWorld Trade Exhibition',
    industry: 'Agriculture',
    type: 'Business Expo',
    startDate: '2027-06-22',
    endDate: '2027-06-25',
    dateLabel: 'Jun 22–25, 2027',
    duration: '4 Days',
    venue: 'Dubai World Trade Centre',
    city: 'Dubai',
    country: 'UAE',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=900&q=80',
    desc: 'Precision farming, autonomous harvesters, vertical agriculture, and sustainable global food systems.',
    highlights: ['Autonomous Fleet Track', 'Hydroponics Pavilion', 'Agri-Finance Summit']
  },
  {
    id: 'urban-build-2027',
    title: 'World Infrastructure & Smart Cities',
    industry: 'Construction',
    type: 'Industry Exhibition',
    startDate: '2027-07-10',
    endDate: '2027-07-13',
    dateLabel: 'Jul 10–13, 2027',
    duration: '4 Days',
    venue: 'ExCeL London',
    city: 'London',
    country: 'UK',
    visitorOpen: true,
    exhibitorOpen: false,
    img: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
    desc: 'Architectural engineering, green building materials, and sovereign urban development projects on a global stage.',
    highlights: ['Net-Zero Materials', 'Smart Grid Pavilion', 'City Planners Forum']
  },
  {
    id: 'ev-mobility-2027',
    title: 'Global Automotive & EV Mobility Expo',
    industry: 'Automotive',
    type: 'Product Showcase',
    startDate: '2027-08-19',
    endDate: '2027-08-22',
    dateLabel: 'Aug 19–22, 2027',
    duration: '4 Days',
    venue: 'Tokyo Big Sight',
    city: 'Tokyo',
    country: 'Japan',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80',
    desc: 'Electric powertrains, autonomous vehicle fleets, solid-state battery breakthroughs, and mobility infrastructure.',
    highlights: ['EV Test Track', 'Battery Tech Summit', 'Tier-1 Supplier Hall']
  },
  {
    id: 'clean-energy-2027',
    title: 'Future Energy & Sustainability Forum',
    industry: 'Energy',
    type: 'Conference',
    startDate: '2027-09-08',
    endDate: '2027-09-10',
    dateLabel: 'Sep 08–10, 2027',
    duration: '3 Days',
    venue: 'Messe Berlin',
    city: 'Berlin',
    country: 'Germany',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80',
    desc: 'Renewable grid storage, green hydrogen, and industrial decarbonization technologies.',
    highlights: ['Hydrogen Valley', 'Grid Storage Demos', 'Policy Roundtables']
  },
  {
    id: 'edtech-summit-2027',
    title: 'International EdTech & Research Expo',
    industry: 'Education',
    type: 'Business Expo',
    startDate: '2027-10-14',
    endDate: '2027-10-16',
    dateLabel: 'Oct 14–16, 2027',
    duration: '3 Days',
    venue: 'Jio World Convention Centre',
    city: 'Mumbai',
    country: 'India',
    visitorOpen: true,
    exhibitorOpen: true,
    img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    desc: 'Higher education partnerships, AI learning platforms, and global university research showcases.',
    highlights: ['University Pavilions', 'AI Classroom Labs', 'EdTech Investor Pitch']
  }
];

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const searchInput = document.getElementById('dirSearchInput');
  const industrySelect = document.getElementById('dirIndustrySelect');
  const locationSelect = document.getElementById('dirLocationSelect');
  const typeSelect = document.getElementById('dirTypeSelect');
  const partSelect = document.getElementById('dirPartSelect');
  const sortSelect = document.getElementById('dirSortSelect');
  const resetBtn = document.getElementById('dirResetBtn');
  const resultsCountEl = document.getElementById('dirResultsCount');
  const activeChipsEl = document.getElementById('dirActiveChips');
  const directoryGrid = document.getElementById('directoryGrid');
  const emptyStateEl = document.getElementById('dirEmptyState');
  const loadMoreBtn = document.getElementById('dirLoadMoreBtn');

  let visibleLimit = 6;
  let viewMode = 'grid';

  const getFilteredEvents = () => {
    const q = (searchInput?.value || '').trim().toLowerCase();
    const ind = industrySelect?.value || 'all';
    const loc = locationSelect?.value || 'all';
    const typ = typeSelect?.value || 'all';
    const part = partSelect?.value || 'all';
    const sort = sortSelect?.value || 'soonest';

    let list = EXPOSPHERE_EVENTS.filter((ev) => {
      const matchQ =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.industry.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.country.toLowerCase().includes(q);
      const matchInd = ind === 'all' || ev.industry === ind;
      const matchLoc = loc === 'all' || ev.city === loc;
      const matchTyp = typ === 'all' || ev.type === typ;
      const matchPart =
        part === 'all' ||
        (part === 'visitor' && ev.visitorOpen) ||
        (part === 'exhibitor' && ev.exhibitorOpen);
      return matchQ && matchInd && matchLoc && matchTyp && matchPart;
    });

    if (sort === 'soonest') list.sort((a, b) => a.startDate.localeCompare(b.startDate));
    if (sort === 'latest') list.sort((a, b) => b.startDate.localeCompare(a.startDate));
    if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  };

  const renderDirectory = () => {
    if (!directoryGrid) return;
    const filtered = getFilteredEvents();
    if (resultsCountEl) resultsCountEl.textContent = `${filtered.length} Exhibitions Found`;

    // Render active chips
    if (activeChipsEl) {
      const chips = [];
      if (industrySelect?.value !== 'all') chips.push({ label: industrySelect.value, clear: () => (industrySelect.value = 'all') });
      if (locationSelect?.value !== 'all') chips.push({ label: locationSelect.value, clear: () => (locationSelect.value = 'all') });
      if (typeSelect?.value !== 'all') chips.push({ label: typeSelect.value, clear: () => (typeSelect.value = 'all') });
      activeChipsEl.innerHTML = '';
      chips.forEach((c) => {
        const btn = document.createElement('button');
        btn.className = 'badge rounded-pill px-3 py-2 border-0';
        btn.style.cssText = 'background: #EDE9FE; color: #5B21B6; cursor: pointer;';
        btn.innerHTML = `${c.label} <i class="bi bi-x ms-1"></i>`;
        btn.onclick = () => {
          c.clear();
          renderDirectory();
        };
        activeChipsEl.appendChild(btn);
      });
    }

    if (filtered.length === 0) {
      directoryGrid.innerHTML = '';
      if (emptyStateEl) emptyStateEl.classList.remove('d-none');
      if (loadMoreBtn) loadMoreBtn.classList.add('d-none');
      return;
    }

    if (emptyStateEl) emptyStateEl.classList.add('d-none');
    const slice = filtered.slice(0, visibleLimit);
    if (loadMoreBtn) loadMoreBtn.classList.toggle('d-none', filtered.length <= visibleLimit);

    directoryGrid.innerHTML = slice
      .map((ev) => {
        const colClass = viewMode === 'list' ? 'col-12' : 'col-md-6 col-lg-4';
        return `
        <div class="${colClass}">
          <article class="event-editorial-card">
            <div class="event-img-wrap compact">
              <img src="${ev.img}" alt="${ev.title}">
              <span class="event-cat-badge">${ev.industry}</span>
            </div>
            <div class="event-body">
              <div class="event-meta">
                <span><i class="bi bi-calendar-event me-1"></i>${ev.dateLabel}</span>
                <span><i class="bi bi-geo-alt me-1"></i>${ev.city}, ${ev.country}</span>
              </div>
              <h5 class="event-title">${ev.title}</h5>
              <p class="event-desc small">${ev.desc}</p>
              <div class="d-flex justify-content-between align-items-center pt-2 border-top" style="border-color: var(--border-subtle) !important;">
                <small class="text-muted">${ev.visitorOpen ? 'Visitor Pass Open' : 'Invite Only'}</small>
                <a href="event-detail.html?id=${ev.id}" class="event-link">View Details <i class="bi bi-arrow-right"></i></a>
              </div>
            </div>
          </article>
        </div>`;
      })
      .join('');
  };

  [searchInput, industrySelect, locationSelect, typeSelect, partSelect, sortSelect].forEach((el) => {
    if (el) el.addEventListener('input', renderDirectory);
    if (el) el.addEventListener('change', renderDirectory);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      if (industrySelect) industrySelect.value = 'all';
      if (locationSelect) locationSelect.value = 'all';
      if (typeSelect) typeSelect.value = 'all';
      if (partSelect) partSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'soonest';
      visibleLimit = 6;
      renderDirectory();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      visibleLimit += 6;
      renderDirectory();
    });
  }

  document.getElementById('dirGridViewBtn')?.addEventListener('click', () => {
    viewMode = 'grid';
    renderDirectory();
  });
  document.getElementById('dirListViewBtn')?.addEventListener('click', () => {
    viewMode = 'list';
    renderDirectory();
  });

  // Industry & Destination quick-filter triggers
  document.querySelectorAll('[data-filter-industry]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (industrySelect) industrySelect.value = btn.dataset.filterIndustry;
      renderDirectory();
      document.getElementById('all-exhibitions')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const destSphere = document.getElementById('destSphere');
  const sphereCityBadge = document.getElementById('sphereCityBadge');
  const sphereCityTitle = document.getElementById('sphereCityTitle');

  document.querySelectorAll('[data-filter-city]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (destSphere && sphereCityBadge && sphereCityTitle) {
        destSphere.style.transform = `scale(1.04) rotate(${btn.dataset.deg || 0}deg)`;
        setTimeout(() => (destSphere.style.transform = 'scale(1) rotate(0deg)'), 450);
        sphereCityBadge.textContent = btn.dataset.filterCity.toUpperCase();
        sphereCityTitle.textContent = btn.dataset.venue || btn.dataset.filterCity;
      }
      if (locationSelect) locationSelect.value = btn.dataset.filterCity;
      renderDirectory();
    });
  });

  renderDirectory();

  // ========================================================================
  // SECTION 4: INTERACTIVE EXHIBITION CALENDAR
  // ========================================================================
  let calYear = 2027;
  let calMonth = 2; // March 2027 (0-indexed)
  const calMonthLabel = document.getElementById('calMonthLabel');
  const calGridEl = document.getElementById('calGrid');
  const calAgendaEl = document.getElementById('calAgendaPanel');
  const calMonthViewWrap = document.getElementById('calMonthViewWrap');
  const calListViewWrap = document.getElementById('calListViewWrap');

  const renderCalendar = () => {
    if (!calGridEl || !calMonthLabel) return;
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    calMonthLabel.textContent = `${monthNames[calMonth]} ${calYear}`;

    const firstDay = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    let html = '';
    for (let i = 0; i < firstDay; i++) {
      html += `<div class="p-2"></div>`;
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const dayEvents = EXPOSPHERE_EVENTS.filter((ev) => dateStr >= ev.startDate && dateStr <= ev.endDate);
      const hasEvent = dayEvents.length > 0;
      html += `
        <button type="button" class="btn p-2 rounded-3 text-center ${hasEvent ? 'fw-bold text-white' : 'text-secondary'}"
          style="background: ${hasEvent ? '#5B21B6' : 'var(--bg-surface-alt)'}; border: 1px solid var(--border-subtle);"
          data-date="${dateStr}">
          ${d}
        </button>`;
    }
    calGridEl.innerHTML = html;

    calGridEl.querySelectorAll('button[data-date]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dStr = btn.dataset.date;
        const matches = EXPOSPHERE_EVENTS.filter((ev) => dStr >= ev.startDate && dStr <= ev.endDate);
        if (!calAgendaEl) return;
        if (matches.length === 0) {
          calAgendaEl.innerHTML = `<p class="text-secondary mb-0">No exhibitions scheduled on <strong>${dStr}</strong>. Select a highlighted purple date to view scheduled trade fairs.</p>`;
        } else {
          calAgendaEl.innerHTML = matches
            .map(
              (ev) => `
            <div class="mb-2">
              <img src="${ev.img}" alt="${ev.title}" class="w-100 rounded-3 mb-2" style="height: 110px; object-fit: cover;">
              <span class="badge rounded-pill mb-2" style="background: #EDE9FE; color: #5B21B6;">${ev.industry}</span>
              <h5 class="font-heading fw-bold mb-1">${ev.title}</h5>
              <p class="small text-secondary mb-2">${ev.dateLabel} • ${ev.venue}, ${ev.city}</p>
              <a href="event-detail.html?id=${ev.id}" class="event-link">View Details <i class="bi bi-arrow-right"></i></a>
            </div>`
            )
            .join('');
        }
      });
    });
  };

  document.getElementById('calPrevBtn')?.addEventListener('click', () => {
    calMonth--;
    if (calMonth < 0) {
      calMonth = 11;
      calYear--;
    }
    renderCalendar();
  });
  document.getElementById('calNextBtn')?.addEventListener('click', () => {
    calMonth++;
    if (calMonth > 11) {
      calMonth = 0;
      calYear++;
    }
    renderCalendar();
  });
  document.getElementById('calTodayBtn')?.addEventListener('click', () => {
    calYear = 2027;
    calMonth = 2;
    renderCalendar();
  });

  document.getElementById('calMonthViewBtn')?.addEventListener('click', () => {
    calMonthViewWrap?.classList.remove('d-none');
    calListViewWrap?.classList.add('d-none');
  });
  document.getElementById('calListViewBtn')?.addEventListener('click', () => {
    calMonthViewWrap?.classList.add('d-none');
    calListViewWrap?.classList.remove('d-none');
    if (calListViewWrap) {
      calListViewWrap.innerHTML = EXPOSPHERE_EVENTS.map(
        (ev) => `
        <div class="p-3 mb-3 rounded-3 d-flex flex-wrap justify-content-between align-items-center gap-3" style="background: var(--bg-surface); border: 1px solid var(--border-subtle);">
          <div>
            <small class="fw-bold" style="color: #5B21B6;">${ev.dateLabel}</small>
            <h6 class="font-heading fw-bold mb-0">${ev.title}</h6>
            <small class="text-secondary">${ev.industry} • ${ev.venue}, ${ev.city}</small>
          </div>
          <a href="event-detail.html?id=${ev.id}" class="btn-expo-primary btn-sm py-2 px-3">View Details</a>
        </div>`
      ).join('');
    }
  });

  renderCalendar();

  // Pre-populate agenda with March 18 flagship event
  if (calAgendaEl) {
    const firstEv = EXPOSPHERE_EVENTS[0];
    calAgendaEl.innerHTML = `
      <img src="${firstEv.img}" alt="${firstEv.title}" class="w-100 rounded-3 mb-3" style="height: 115px; object-fit: cover;">
      <span class="badge rounded-pill mb-2" style="background: #EDE9FE; color: #5B21B6;">${firstEv.industry}</span>
      <h5 class="font-heading fw-bold mb-1">${firstEv.title}</h5>
      <p class="small text-secondary mb-2">${firstEv.dateLabel} • ${firstEv.venue}, ${firstEv.city}</p>
      <p class="small text-secondary mb-3">${firstEv.desc}</p>
      <a href="event-detail.html?id=${firstEv.id}" class="event-link">View Details <i class="bi bi-arrow-right"></i></a>`;
  }
});
