/* ==========================================================================
   ExpoSphere — Interactive Floor Plan, Booth Selection & Search Engine
   ========================================================================== */

const FP_EVENTS = {
  tech2027: {
    name: 'Global Tech Expo 2027',
    industry: 'Technology & Innovation',
    venue: 'Frankfurt Messe',
    city: 'Frankfurt, Germany',
    dates: 'Mar 18–21, 2027',
    halls: 4
  },
  mfg2027: {
    name: 'International Manufacturing Summit',
    industry: 'Manufacturing & Engineering',
    venue: 'McCormick Place',
    city: 'Chicago, USA',
    dates: 'Apr 09–12, 2027',
    halls: 4
  },
  med2027: {
    name: 'MedTech Innovation Fair',
    industry: 'Healthcare & Medical',
    venue: 'Marina Bay Sands',
    city: 'Singapore',
    dates: 'May 14–17, 2027',
    halls: 4
  }
};

const FP_BOOTHS = [
  // Hall A
  { id: 'A-101', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Large', dims: '8m × 8m (64 sqm)', type: 'Island', status: 'Available', nearby: 'Main Entrance, Keynote Stage', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80' },
  { id: 'A-102', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Medium', dims: '6m × 6m (36 sqm)', type: 'Corner', status: 'Available', nearby: 'Main Aisle, Networking Lounge', img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80' },
  { id: 'A-103', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Large', dims: '8m × 8m (64 sqm)', type: 'Premium', status: 'Reserved', nearby: 'Registration Desk', img: 'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=600&q=80' },
  { id: 'A-104', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Small', dims: '3m × 3m (9 sqm)', type: 'Standard', status: 'Available', nearby: 'East Aisle, Cafeteria', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80' },
  { id: 'A-105', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Medium', dims: '6m × 4m (24 sqm)', type: 'Corner', status: 'Occupied', nearby: 'Conference Room 1', img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=600&q=80' },
  { id: 'A-106', hall: 'A', hallName: 'Hall A – Technology & Innovation', size: 'Small', dims: '3m × 3m (9 sqm)', type: 'Standard', status: 'Available', nearby: 'Restrooms, Exit North', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80' },
  // Hall B
  { id: 'B-201', hall: 'B', hallName: 'Hall B – Automotive & Mobility', size: 'Large', dims: '10m × 8m (80 sqm)', type: 'Island', status: 'Available', nearby: 'EV Demo Track, Main Aisle', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80' },
  { id: 'B-202', hall: 'B', hallName: 'Hall B – Automotive & Mobility', size: 'Medium', dims: '6m × 6m (36 sqm)', type: 'Corner', status: 'Reserved', nearby: 'Food Court', img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=600&q=80' },
  { id: 'B-203', hall: 'B', hallName: 'Hall B – Automotive & Mobility', size: 'Small', dims: '4m × 3m (12 sqm)', type: 'Standard', status: 'Available', nearby: 'Service Bay', img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=600&q=80' },
  { id: 'B-204', hall: 'B', hallName: 'Hall B – Automotive & Mobility', size: 'Large', dims: '8m × 6m (48 sqm)', type: 'Premium', status: 'Occupied', nearby: 'Central Concourse', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80' },
  // Hall C
  { id: 'C-301', hall: 'C', hallName: 'Hall C – Manufacturing & Engineering', size: 'Large', dims: '9m × 8m (72 sqm)', type: 'Island', status: 'Available', nearby: 'Heavy Freight Gate', img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=600&q=80' },
  { id: 'C-302', hall: 'C', hallName: 'Hall C – Manufacturing & Engineering', size: 'Medium', dims: '6m × 5m (30 sqm)', type: 'Corner', status: 'Available', nearby: 'Conference Room 2', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80' },
  { id: 'C-303', hall: 'C', hallName: 'Hall C – Manufacturing & Engineering', size: 'Small', dims: '3m × 3m (9 sqm)', type: 'Standard', status: 'Reserved', nearby: 'Restrooms', img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80' },
  // Hall D
  { id: 'D-401', hall: 'D', hallName: 'Hall D – Healthcare & Medical', size: 'Medium', dims: '6m × 6m (36 sqm)', type: 'Corner', status: 'Available', nearby: 'VIP Networking Lounge', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=600&q=80' },
  { id: 'D-402', hall: 'D', hallName: 'Hall D – Healthcare & Medical', size: 'Large', dims: '8m × 6m (48 sqm)', type: 'Premium', status: 'Available', nearby: 'Main Plenary Hall', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=600&q=80' },
  { id: 'D-403', hall: 'D', hallName: 'Hall D – Healthcare & Medical', size: 'Small', dims: '3m × 3m (9 sqm)', type: 'Standard', status: 'Occupied', nearby: 'Info Desk', img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80' }
];

document.addEventListener('DOMContentLoaded', () => {
  let activeHall = 'all';
  let selectedBoothId = 'A-101';
  let zoomLevel = 1;

  const eventSelect = document.getElementById('fpEventSelect');
  const eventBanner = document.getElementById('fpSelectedEventBanner');
  const hallTabs = document.querySelectorAll('#fpHallTabs .expo-pill-tab');
  const blueprintCanvas = document.getElementById('fpBlueprintCanvas');
  const viewportWrap = document.getElementById('fpViewportWrap');

  // Detail Panel Elements
  const dId = document.getElementById('fpDetailId');
  const dImg = document.getElementById('fpDetailImg');
  const dHall = document.getElementById('fpDetailHall');
  const dDims = document.getElementById('fpDetailDims');
  const dType = document.getElementById('fpDetailType');
  const dStatus = document.getElementById('fpDetailStatus');
  const dNearby = document.getElementById('fpDetailNearby');
  const dReserveBtn = document.getElementById('fpReserveBtn');
  const dNote = document.getElementById('fpDetailNote');

  const updateEventBanner = (keyOverride) => {
    const selectedKey = keyOverride || eventSelect?.value || 'tech2027';
    if (eventSelect && keyOverride) eventSelect.value = keyOverride;
    const ev = FP_EVENTS[selectedKey];
    if (ev && eventBanner) {
      eventBanner.innerHTML = `<strong>${ev.name}</strong> • ${ev.industry} • ${ev.venue}, ${ev.city} (${ev.dates}) <span class="badge rounded-pill ms-2" style="background:#EDE9FE;color:#5B21B6;">${ev.halls} Halls Active</span>`;
    }
    document.querySelectorAll('[data-fp-event-card]').forEach((card) => {
      const active = card.dataset.fpEventCard === selectedKey;
      card.style.outline = active ? '3px solid #C6FF00' : 'none';
      const statusBadge = card.querySelector('.fp-active-pill');
      if (statusBadge) {
        statusBadge.textContent = active ? 'Active Blueprint' : 'Switch Event';
        statusBadge.style.background = active ? '#C6FF00' : '#5B21B6';
        statusBadge.style.color = active ? '#0D1117' : '#FFFFFF';
      }
    });
  };

  const updateDetailPanel = (booth) => {
    if (!booth) return;
    if (dImg && booth.img) {
      dImg.src = booth.img;
      dImg.alt = `Booth ${booth.id} — ${booth.nearby}`;
    }
    if (dId) dId.textContent = `Booth ${booth.id}`;
    if (dHall) dHall.textContent = booth.hallName;
    if (dDims) dDims.textContent = `${booth.size} • ${booth.dims}`;
    if (dType) dType.textContent = `${booth.type} Booth`;
    if (dStatus) dStatus.textContent = booth.status;
    if (dNearby) dNearby.textContent = booth.nearby;
    if (dReserveBtn && dNote) {
      if (booth.status === 'Available') {
        dReserveBtn.classList.remove('disabled');
        dReserveBtn.href = `exhibitor-registration.html?booth=${booth.id}`;
        dNote.textContent = 'This booth is available for exhibitor reservation.';
      } else {
        dReserveBtn.classList.add('disabled');
        dReserveBtn.href = '#';
        dNote.textContent = `Booth ${booth.id} is currently ${booth.status.toLowerCase()} and cannot be reserved.`;
      }
    }
  };

  const renderBlueprint = () => {
    if (!blueprintCanvas) return;
    const boothsToShow = activeHall === 'all' ? FP_BOOTHS : FP_BOOTHS.filter((b) => b.hall === activeHall);

    blueprintCanvas.innerHTML = boothsToShow
      .map((b) => {
        const isSelected = b.id === selectedBoothId;
        let bg = 'rgba(91, 33, 182, 0.25)';
        let border = 'rgba(196, 181, 253, 0.45)';
        let icon = 'bi-check-circle';
        if (b.status === 'Reserved') {
          bg = 'rgba(255, 255, 255, 0.08)';
          border = 'rgba(255, 255, 255, 0.2)';
          icon = 'bi-lock';
        } else if (b.status === 'Occupied') {
          bg = 'rgba(255, 255, 255, 0.04)';
          border = 'rgba(255, 255, 255, 0.12)';
          icon = 'bi-person-check';
        }
        if (isSelected) {
          bg = '#C6FF00';
          border = '#C6FF00';
        }
        const textColor = isSelected ? '#0D1117' : '#FFFFFF';
        return `
        <button type="button" class="bp-booth ${isSelected ? 'selected' : ''}"
          data-booth-id="${b.id}"
          title="Booth ${b.id} | ${b.dims} | ${b.status} | ${b.type}"
          style="background:${bg}; border-color:${border}; color:${textColor};">
          <i class="bi ${icon} small"></i>
          <span>${b.id}</span>
          <small>${b.status}</small>
        </button>`;
      })
      .join('');

    blueprintCanvas.querySelectorAll('button[data-booth-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBoothId = btn.dataset.boothId;
        const found = FP_BOOTHS.find((b) => b.id === selectedBoothId);
        renderBlueprint();
        updateDetailPanel(found);
      });
    });
  };

  hallTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      hallTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeHall = tab.dataset.hall;
      renderBlueprint();
    });
  });

  eventSelect?.addEventListener('change', () => {
    // Section 07 Architectural Booth Type Quick Filter
  document.querySelectorAll('[data-filter-booth-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (bType) bType.value = btn.dataset.filterBoothType;
      renderBoothSearch();
      document.getElementById('find-booths')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  updateEventBanner();
    renderBlueprint();
  });

  document.querySelectorAll('[data-fp-event-card]').forEach((card) => {
    card.addEventListener('click', () => {
      updateEventBanner(card.dataset.fpEventCard);
      renderBlueprint();
      document.getElementById('interactive-floor-plan')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Zoom Controls
  const applyZoom = () => {
    if (blueprintCanvas) blueprintCanvas.style.transform = `scale(${zoomLevel})`;
  };
  document.getElementById('fpZoomIn')?.addEventListener('click', () => {
    zoomLevel = Math.min(1.4, zoomLevel + 0.15);
    applyZoom();
  });
  document.getElementById('fpZoomOut')?.addEventListener('click', () => {
    zoomLevel = Math.max(0.75, zoomLevel - 0.15);
    applyZoom();
  });
  document.getElementById('fpZoomReset')?.addEventListener('click', () => {
    zoomLevel = 1;
    applyZoom();
  });
  document.getElementById('fpFullscreenBtn')?.addEventListener('click', () => {
    if (viewportWrap?.requestFullscreen) viewportWrap.requestFullscreen();
  });

  // Section 5: Find Available Booths Search & Filters
  const bSearch = document.getElementById('fpBoothSearch');
  const bHall = document.getElementById('fpFilterHall');
  const bSize = document.getElementById('fpFilterSize');
  const bAvail = document.getElementById('fpFilterAvail');
  const bType = document.getElementById('fpFilterType');
  const bResults = document.getElementById('fpSearchResults');
  const bCount = document.getElementById('fpSearchCount');

  const renderBoothSearch = () => {
    if (!bResults) return;
    const q = (bSearch?.value || '').trim().toLowerCase();
    const h = bHall?.value || 'all';
    const s = bSize?.value || 'all';
    const a = bAvail?.value || 'all';
    const t = bType?.value || 'all';

    const matches = FP_BOOTHS.filter((b) => {
      const mQ = !q || b.id.toLowerCase().includes(q) || b.hallName.toLowerCase().includes(q) || b.type.toLowerCase().includes(q);
      const mH = h === 'all' || b.hall === h;
      const mS = s === 'all' || b.size === s;
      const mA = a === 'all' || b.status === a;
      const mT = t === 'all' || b.type === t;
      return mQ && mH && mS && mA && mT;
    });

    if (bCount) bCount.textContent = `${matches.length} Booths Found`;
    const boothCardImgs = [
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=400&q=80'
    ];
    bResults.innerHTML = matches
      .map(
        (b, idx) => `
      <div class="col-md-6 col-lg-3">
        <div class="p-3 rounded-4 h-100 d-flex flex-column justify-content-between" style="background: var(--bg-surface); border: 1px solid var(--border-subtle);">
          <div>
            <img src="${b.img || boothCardImgs[idx % boothCardImgs.length]}" alt="Booth ${b.id} — ${b.nearby}" class="w-100 rounded-3 mb-2" style="height: 110px; object-fit: cover;">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <strong class="font-heading fs-5">${b.id}</strong>
              <span class="badge rounded-pill" style="background: #EDE9FE; color: #5B21B6;">${b.status}</span>
            </div>
            <div class="small text-secondary mb-1">Hall ${b.hall} • ${b.type}</div>
            <div class="small text-muted mb-1">${b.dims}</div>
            <div class="small text-muted mb-3"><i class="bi bi-geo-alt me-1"></i>${b.nearby}</div>
          </div>
          <button type="button" class="btn-expo-primary btn-sm py-2 w-100" data-locate-booth="${b.id}" data-locate-hall="${b.hall}">Locate on Map</button>
        </div>
      </div>`
      )
      .join('');

    bResults.querySelectorAll('button[data-locate-booth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeHall = btn.dataset.locateHall;
        selectedBoothId = btn.dataset.locateBooth;
        hallTabs.forEach((t) => t.classList.toggle('active', t.dataset.hall === activeHall));
        renderBlueprint();
        updateDetailPanel(FP_BOOTHS.find((b) => b.id === selectedBoothId));
        document.getElementById('interactive-floor-plan')?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  };

  [bSearch, bHall, bSize, bAvail, bType].forEach((el) => {
    el?.addEventListener('input', renderBoothSearch);
    el?.addEventListener('change', renderBoothSearch);
  });
  document.getElementById('fpClearFilters')?.addEventListener('click', () => {
    if (bSearch) bSearch.value = '';
    if (bHall) bHall.value = 'all';
    if (bSize) bSize.value = 'all';
    if (bAvail) bAvail.value = 'all';
    if (bType) bType.value = 'all';
    renderBoothSearch();
  });

  // Hall Explorer quick buttons
  document.querySelectorAll('[data-explore-hall]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeHall = btn.dataset.exploreHall;
      hallTabs.forEach((t) => t.classList.toggle('active', t.dataset.hall === activeHall));
      renderBlueprint();
      document.getElementById('interactive-floor-plan')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Section 07 Architectural Booth Type Quick Filter
  document.querySelectorAll('[data-filter-booth-type]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (bType) bType.value = btn.dataset.filterBoothType;
      renderBoothSearch();
      document.getElementById('find-booths')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  updateEventBanner();
  renderBlueprint();
  updateDetailPanel(FP_BOOTHS[0]);
  renderBoothSearch();
});
