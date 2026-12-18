/* ==========================================================================
   ExpoSphere — Curated Gallery, Lightbox & LocalStorage Favourites
   ========================================================================== */

const GALLERY_PHOTOS = [
  { id: 'g1', cat: 'Exhibition Halls', title: 'Frankfurt Atrium Pavilion', event: 'Global Tech Expo 2027 • Frankfurt', img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80' },
  { id: 'g2', cat: 'Technology & Innovation', title: 'AI Neural Computing Stage', event: 'Global Tech Expo 2027 • Frankfurt', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80' },
  { id: 'g3', cat: 'Automotive & Mobility', title: 'Autonomous EV Chassis Zone', event: 'Global Automotive Expo • Tokyo', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80' },
  { id: 'g4', cat: 'Manufacturing', title: 'Precision CNC & Robotics Bay', event: 'Manufacturing Summit • Chicago', img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=900&q=80' },
  { id: 'g5', cat: 'Healthcare', title: 'Surgical Imaging & MedTech Suite', event: 'MedTech Fair • Singapore', img: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=900&q=80' },
  { id: 'g6', cat: 'Business Networking', title: 'Delegation Roundtables', event: 'World Infrastructure • Dubai', img: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80' },
  { id: 'g7', cat: 'Conferences', title: 'Global Policy Keynote Forum', event: 'Future Energy Forum • Berlin', img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80' },
  { id: 'g8', cat: 'Exhibition Halls', title: 'Multi-Deck Island Architecture', event: 'Smart Cities Expo • London', img: 'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=900&q=80' },
  { id: 'g9', cat: 'Technology & Innovation', title: 'Hardware Prototyping Pod', event: 'Global Tech Expo 2027 • Frankfurt', img: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=900&q=80' },
  { id: 'g10', cat: 'Healthcare', title: 'Clinical Biotech Showcase', event: 'MedTech Fair • Singapore', img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80' },
  { id: 'g11', cat: 'Business Networking', title: 'Investor Connect Lounge', event: 'FinTech & Enterprise Expo • London', img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80' },
  { id: 'g12', cat: 'Conferences', title: 'Trade Summit Plenary Panel', event: 'International Trade Summit • Geneva', img: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80' }
];

document.addEventListener('DOMContentLoaded', () => {
  const FAV_KEY = 'exposphere-gallery-favs';
  let favIds = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  let activeCat = 'all';
  let currentLightboxIdx = 0;

  const gridEl = document.getElementById('galleryCollectionGrid');
  const emptyEl = document.getElementById('galleryEmptyState');
  const searchEl = document.getElementById('gallerySearchInput');
  const countEl = document.getElementById('galleryResultCount');
  const catTabs = document.querySelectorAll('#galleryCatTabs .expo-pill-tab');

  const lbModalEl = document.getElementById('galleryLightboxModal');
  const lbImg = document.getElementById('glbImg');
  const lbTitle = document.getElementById('glbTitle');
  const lbMeta = document.getElementById('glbMeta');
  const lbModal = lbModalEl && window.bootstrap ? new bootstrap.Modal(lbModalEl) : null;

  // Section 2: Clickable Center-Focus Moment Deck
  const momentCards = Array.from(document.querySelectorAll('.moment-deck-card'));
  const momentTitleEl = document.getElementById('momentActiveTitle');
  const momentSubEl = document.getElementById('momentActiveSub');
  const momentLightboxBtn = document.getElementById('momentActiveLightboxBtn');
  let centerIdx = 2; // Start with middle card centered

  const updateMomentDeck = () => {
    if (!momentCards.length) return;
    const total = momentCards.length;
    momentCards.forEach((card, i) => {
      let diff = (i - centerIdx + total) % total;
      if (diff > total / 2) diff -= total;
      let pos = 'far-right';
      if (diff === 0) pos = 'center';
      else if (diff === -1) pos = 'left';
      else if (diff === 1) pos = 'right';
      else if (diff <= -2) pos = 'far-left';
      card.setAttribute('data-pos', pos);
    });
    const activeCard = momentCards[centerIdx];
    if (activeCard) {
      if (momentTitleEl) momentTitleEl.textContent = activeCard.dataset.momentTitle || '';
      if (momentSubEl) momentSubEl.textContent = activeCard.dataset.momentMeta || '';
    }
  };

  momentCards.forEach((card, idx) => {
    card.addEventListener('click', () => {
      if (centerIdx === idx) {
        openLightbox({
          img: card.querySelector('img')?.src || '',
          title: card.dataset.momentTitle || 'Exhibition Moment',
          cat: 'Featured Moment',
          event: card.dataset.momentMeta || 'ExpoSphere Archive'
        });
      } else {
        centerIdx = idx;
        updateMomentDeck();
      }
    });
  });

  document.getElementById('momentPrevBtn')?.addEventListener('click', () => {
    if (!momentCards.length) return;
    centerIdx = (centerIdx - 1 + momentCards.length) % momentCards.length;
    updateMomentDeck();
  });

  document.getElementById('momentNextBtn')?.addEventListener('click', () => {
    if (!momentCards.length) return;
    centerIdx = (centerIdx + 1) % momentCards.length;
    updateMomentDeck();
  });

  momentLightboxBtn?.addEventListener('click', () => {
    const activeCard = momentCards[centerIdx];
    if (!activeCard) return;
    openLightbox({
      img: activeCard.querySelector('img')?.src || '',
      title: activeCard.dataset.momentTitle || 'Exhibition Moment',
      cat: 'Featured Moment',
      event: activeCard.dataset.momentMeta || 'ExpoSphere Archive'
    });
  });

  const getFiltered = () => {
    const q = (searchEl?.value || '').trim().toLowerCase();
    return GALLERY_PHOTOS.filter((p) => {
      const mCat =
        activeCat === 'all' ||
        (activeCat === 'favs' && favIds.includes(p.id)) ||
        p.cat === activeCat;
      const mQ = !q || p.title.toLowerCase().includes(q) || p.event.toLowerCase().includes(q) || p.cat.toLowerCase().includes(q);
      return mCat && mQ;
    });
  };

  const renderGallery = () => {
    if (!gridEl) return;
    const list = getFiltered();
    if (countEl) countEl.textContent = `Showing ${list.length} exhibition photograph${list.length === 1 ? '' : 's'}`;
    if (list.length === 0) {
      gridEl.innerHTML = '';
      emptyEl?.classList.remove('d-none');
      return;
    }
    emptyEl?.classList.add('d-none');

    gridEl.innerHTML = list
      .map((p, idx) => {
        const isFav = favIds.includes(p.id);
        return `
        <div class="col-md-6 col-lg-4 col-xl-3">
          <div class="gallery-archive-card">
            <div>
              <div class="gallery-archive-thumb">
                <img src="${p.img}" alt="${p.title}" class="glb-open" data-idx="${idx}" style="cursor: pointer;">
                <button type="button" class="btn btn-sm rounded-circle position-absolute top-0 end-0 m-2 shadow-sm fav-toggle-btn"
                  data-fav-id="${p.id}" aria-label="Save to favourites" style="width: 34px; height: 34px; background: #FFFFFF; color: ${isFav ? '#DC2626' : '#0D1117'};">
                  <i class="bi ${isFav ? 'bi-heart-fill' : 'bi-heart'}"></i>
                </button>
              </div>
              <div class="pt-3 px-1">
                <span class="badge rounded-pill mb-2" style="background: #EDE9FE; color: #5B21B6;">${p.cat}</span>
                <h6 class="font-heading fw-bold mb-1">${p.title}</h6>
                <small class="text-muted d-block">${p.event}</small>
              </div>
            </div>
            <div class="pt-3 mt-3 px-1 border-top d-flex justify-content-between align-items-center" style="border-color: var(--border-subtle) !important;">
              <small class="text-muted">Click image to enlarge</small>
              <button type="button" class="btn btn-sm p-0 fw-bold glb-open-btn" data-idx="${idx}" style="color: #5B21B6; background: none; border: 0;"><i class="bi bi-arrows-angle-expand"></i></button>
            </div>
          </div>
        </div>`;
      })
      .join('');

    gridEl.querySelectorAll('.fav-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.favId;
        if (favIds.includes(id)) favIds = favIds.filter((x) => x !== id);
        else favIds.push(id);
        localStorage.setItem(FAV_KEY, JSON.stringify(favIds));
        renderGallery();
      });
    });

    gridEl.querySelectorAll('.glb-open, .glb-open-btn').forEach((el) => {
      el.addEventListener('click', () => {
        currentLightboxIdx = Number(el.dataset.idx);
        openLightbox(list[currentLightboxIdx]);
      });
    });
  };

  const openLightbox = (photo) => {
    if (!photo || !lbModal) return;
    if (lbImg) lbImg.src = photo.img;
    if (lbTitle) lbTitle.textContent = photo.title;
    if (lbMeta) lbMeta.textContent = `${photo.cat} • ${photo.event}`;
    lbModal.show();
  };

  document.getElementById('glbPrevBtn')?.addEventListener('click', () => {
    const list = getFiltered();
    if (!list.length) return;
    currentLightboxIdx = (currentLightboxIdx - 1 + list.length) % list.length;
    openLightbox(list[currentLightboxIdx]);
  });

  document.getElementById('glbNextBtn')?.addEventListener('click', () => {
    const list = getFiltered();
    if (!list.length) return;
    currentLightboxIdx = (currentLightboxIdx + 1) % list.length;
    openLightbox(list[currentLightboxIdx]);
  });

  catTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      catTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeCat = tab.dataset.cat;
      renderGallery();
    });
  });

  searchEl?.addEventListener('input', renderGallery);

  // Perspective / Spotlight quick lightbox buttons
  document.querySelectorAll('[data-quick-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox({
        img: btn.dataset.img,
        title: btn.dataset.title,
        cat: btn.dataset.cat || 'Architectural Perspective',
        event: btn.dataset.event || 'ExpoSphere Visual Archive'
      });
    });
  });

  // Share Experience Demo Form
  const shareForm = document.getElementById('shareMomentForm');
  const shareSuccess = document.getElementById('shareMomentSuccess');
  if (shareForm) {
    shareForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!shareForm.checkValidity()) {
        shareForm.classList.add('was-validated');
        return;
      }
      shareForm.classList.add('d-none');
      shareSuccess?.classList.remove('d-none');
    });
  }

  updateMomentDeck();
  renderGallery();
});
