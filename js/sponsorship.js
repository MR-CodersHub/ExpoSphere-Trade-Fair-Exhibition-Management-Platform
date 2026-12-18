/* ==========================================================================
   ExpoSphere — Sponsorship Placement Explorer, Map & Enquiry Form
   ========================================================================== */

const SP_OPPORTUNITIES = {
  stage: {
    title: 'Main Stage Sponsorship',
    desc: 'Command the plenary auditorium with full stage backdrop branding, keynote title recognition, and opening remarks.',
    where: 'Main Plenary Auditorium & Keynote Stage',
    img: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80'
  },
  hall: {
    title: 'Exhibition Hall Sponsorship',
    desc: 'Own an entire industry hall with overhead hanging banners, aisle totems, and title naming rights.',
    where: 'Halls A–D Overhead & Aisle Signage',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80'
  },
  entrance: {
    title: 'Entrance & Welcome Branding',
    desc: 'Greet 100% of international delegates and exhibitors as they arrive through the grand concourse.',
    where: 'Main Arrival Plaza & Entrance Archways',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80'
  },
  digital: {
    title: 'Digital Screen Sponsorship',
    desc: 'Synchronized 4K LED walls and digital wayfinding totems positioned at high-traffic intersections.',
    where: 'Central Concourse & Hall Intersections',
    img: 'https://images.unsplash.com/photo-1560439514-4e9645039924?auto=format&fit=crop&w=900&q=80'
  },
  lounge: {
    title: 'Networking Lounge Sponsorship',
    desc: 'Host C-suite buyers, speakers, and institutional investors in a dedicated branded hospitality suite.',
    where: 'Executive B2B & VIP Networking Lounge',
    img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80'
  },
  reg: {
    title: 'Registration Area Sponsorship',
    desc: 'Co-brand visitor badges, lanyards, and check-in counters for continuous all-day brand recall.',
    where: 'Main Registration & Badge Pick-Up Zone',
    img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80'
  },
  pub: {
    title: 'Event Publication Sponsorship',
    desc: 'Feature your brand inside the official printed & digital exhibition directory distributed to every attendee.',
    where: 'Official Show Guide & Digital App',
    img: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80'
  },
  session: {
    title: 'Conference Session Sponsorship',
    desc: 'Align your brand with specialized industry panels, technical workshops, and executive roundtables.',
    where: 'Conference Theatres 1–4',
    img: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=900&q=80'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Section 3: Placement Explorer
  const oppBtns = document.querySelectorAll('[data-sp-opp]');
  const oppImg = document.getElementById('spOppImg');
  const oppTitle = document.getElementById('spOppTitle');
  const oppDesc = document.getElementById('spOppDesc');
  const oppWhere = document.getElementById('spOppWhere');

  oppBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      oppBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const d = SP_OPPORTUNITIES[btn.dataset.spOpp];
      if (d) {
        if (oppImg) oppImg.src = d.img;
        if (oppTitle) oppTitle.textContent = d.title;
        if (oppDesc) oppDesc.textContent = d.desc;
        if (oppWhere) oppWhere.textContent = d.where;
      }
    });
  });

  // Section 4: Interactive Venue Map Markers
  const mapMarkers = document.querySelectorAll('[data-map-loc]');
  const mapTitle = document.getElementById('spMapTitle');
  const mapDesc = document.getElementById('spMapDesc');
  const mapReach = document.getElementById('spMapReach');
  const mapHighlights = document.getElementById('spMapHighlights');

  const MAP_SPECS = {
    'Main Stage': {
      reach: '2,500+ Plenary Delegates / Session',
      points: [
        'Full-width 4K LED plenary stage backdrop',
        'Opening keynote introduction & speaking slot',
        'Reserved front-row VIP executive seating',
        'Post-event highlight reel logo placement'
      ]
    },
    'Main Entrance': {
      reach: '100% Daily Venue Foot Traffic',
      points: [
        'Monumental outdoor & atrium arrival archways',
        'Branded digital check-in welcome totems',
        'Custom escalator & concourse glass wraps',
        'Opening-day press wall logo prominence'
      ]
    },
    'Hall Banners': {
      reach: '45,000+ Unique Hall Impressions',
      points: [
        'Double-sided 6m overhead rigging banners',
        'Primary central concourse aisle suspension',
        'Category directional signage integration',
        'Continuous visibility across all 4 show days'
      ]
    },
    'Digital Displays': {
      reach: '180,000+ Daily Loop Views',
      points: [
        'Synchronized 4K LED walls across concourses',
        'High-frequency motion graphics rotation',
        'Wayfinding screen idle-state brand takeovers',
        'Live QR scan engagement tracking'
      ]
    },
    'Networking Lounge': {
      reach: '850+ Pre-Qualified C-Suite Buyers',
      points: [
        'Private branded VIP meeting cabanas & hospitality',
        'Exclusively curated buyer-seller matchmaking',
        'Barista & executive concierge branding',
        'Dedicated badge-scan lead capture export'
      ]
    }
  };

  mapMarkers.forEach((m) => {
    m.addEventListener('click', () => {
      mapMarkers.forEach((x) => x.classList.remove('active'));
      m.classList.add('active');
      const loc = m.dataset.mapLoc;
      if (mapTitle) mapTitle.textContent = loc;
      if (mapDesc) mapDesc.textContent = m.dataset.mapDesc;
      const spec = MAP_SPECS[loc];
      if (spec) {
        if (mapReach) mapReach.textContent = spec.reach;
        if (mapHighlights) {
          mapHighlights.innerHTML = spec.points
            .map((pt) => `<li><i class="bi bi-check2 me-1" style="color: #5B21B6;"></i>${pt}</li>`)
            .join('');
        }
      }
    });
  });

  // Section 10: Sponsorship Enquiry Form (Demo Validation)
  const spForm = document.getElementById('sponsorshipEnquiryForm');
  const spSuccess = document.getElementById('spFormSuccess');
  if (spForm) {
    spForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!spForm.checkValidity()) {
        spForm.classList.add('was-validated');
        return;
      }
      spForm.classList.add('d-none');
      if (spSuccess) spSuccess.classList.remove('d-none');
    });
  }
});
