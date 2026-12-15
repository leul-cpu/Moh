(() => {
  'use strict';

  const THEMES = ['cream', 'bordeaux', 'black'];
  const THEME_HEX = {
    cream: '#F5E6B8',
    bordeaux: '#5F0B1F',
    black: '#131211'
  };

  const REEL_ITEMS = [
    {
      id: 'portrait',
      key: 'portrait',
      isPortrait: true,
      shortName: 'Mohammed',
      title: 'I edit short videos and run social accounts for brands in Ethiopia.',
      client: '',
      category: '',
      url: '',
      isDark: false
    },
    {
      id: 'v1',
      key: 'ZSXDvSJfA',
      shortName: 'Madiga',
      title: 'Eat Healthy. Feel Great. Relax in Comfort.',
      client: 'Madiga Cafe',
      category: 'cafes',
      url: 'https://vt.tiktok.com/ZSXDvSJfA/',
      isDark: false
    },
    {
      id: 'v2',
      key: 'ZSHKjf5Wv',
      shortName: 'Viral',
      title: 'Top Performing Video',
      client: 'Atlantic Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSHKjf5Wv/',
      isDark: false
    },
    {
      id: 'v3',
      key: 'ZSQJv829J',
      shortName: 'Teaser',
      title: 'Coming Soon Teaser',
      client: 'Sheva Toys',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSQJv829J/',
      isDark: true
    },
    {
      id: 'v4',
      key: 'ZSx2BBGY1',
      shortName: 'Chairs',
      title: 'Chairs & Table Set',
      client: 'Atlantic Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSx2BBGY1/',
      isDark: false
    },
    {
      id: 'v5',
      key: 'ZSx2B2XWW',
      shortName: 'Umbrella',
      title: 'Lighted Umbrellas (3x3)',
      client: 'Atlantic Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSx2B2XWW/',
      isDark: false
    },
    {
      id: 'v6',
      key: 'ZSxWE7E5y',
      shortName: 'Patio',
      title: '4 Set Chair With One Table',
      client: 'Atlantic Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSxWE7E5y/',
      isDark: false
    },
    {
      id: 'v7',
      key: 'ZSHKjD3KA',
      shortName: 'Park',
      title: 'Friendship Park Project',
      client: 'Yidenkachew Gardening',
      category: 'gardens',
      url: 'https://vt.tiktok.com/ZSHKjD3KA/',
      isDark: false
    },
    {
      id: 'v8',
      key: 'ZSQmko8rN',
      shortName: 'Washer',
      title: 'Washing Machine',
      client: 'Perfect Electronics',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSQmko8rN/',
      isDark: false
    },
    {
      id: 'v9',
      key: 'ZSHKj6q91',
      shortName: 'Garden',
      title: 'Gardening Services',
      client: 'Yidenkachew Gardening',
      category: 'gardens',
      url: 'https://vt.tiktok.com/ZSHKj6q91/',
      isDark: false
    },
    {
      id: 'v10',
      key: 'ZSmYVKx3j',
      shortName: 'Skills',
      title: 'Highlight Reel 1',
      client: 'Football',
      category: 'football',
      url: 'https://vt.tiktok.com/ZSmYVKx3j/',
      isDark: true
    },
    {
      id: 'v11',
      key: 'ZSmYqJ3sB',
      shortName: 'Match',
      title: 'Match Summary',
      client: 'Football',
      category: 'football',
      url: 'https://vt.tiktok.com/ZSmYqJ3sB/',
      isDark: false
    },
    {
      id: 'v12',
      key: 'ZSmYVP952',
      shortName: 'Apparel',
      title: 'Brand Showcase',
      client: 'NUR Men\'s Wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVP952/',
      isDark: false
    },
    {
      id: 'v13',
      key: 'ZSmYVG9yv',
      shortName: 'Style',
      title: 'Highlight Reel',
      client: 'NUR Men\'s Wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVG9yv/',
      isDark: false
    },
    {
      id: 'v14',
      key: 'ZSmYVbfnR',
      shortName: 'Studio',
      title: 'Styling BTS',
      client: 'NUR Men\'s Wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVbfnR/',
      isDark: false
    },
    {
      id: 'v15',
      key: 'ZSmYV9oPs',
      shortName: 'Outfits',
      title: 'Creative Transition',
      client: 'NUR Men\'s Wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYV9oPs/',
      isDark: false
    },
    {
      id: 'v16',
      key: 'ZSmYqyRFw',
      shortName: 'Cafe',
      title: 'Cafe Vibe Reel',
      client: 'Cafe Promo',
      category: 'cafes',
      url: 'https://vt.tiktok.com/ZSmYqyRFw/',
      isDark: true
    },
    {
      id: 'v17',
      key: 'ZSmYqBkUd',
      shortName: 'Event',
      title: 'Religious Institution',
      client: 'Community Coverage',
      category: 'community',
      url: 'https://vt.tiktok.com/ZSmYqBkUd/',
      isDark: false
    },
    {
      id: 'v18',
      key: 'ZSmYq8Fhv',
      shortName: 'Tutors',
      title: 'Wabi Tutors',
      client: 'Education Promotion',
      category: 'community',
      url: 'https://vt.tiktok.com/ZSmYq8Fhv/',
      isDark: false
    },
    {
      id: 'v19',
      key: 'ZSmYqBh9S',
      shortName: 'Stitch',
      title: 'Embroidery Trading',
      client: 'Embroidery Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSmYqBh9S/',
      isDark: false
    },
    {
      id: 'v20',
      key: 'ZSCks3jRY',
      shortName: 'Toys',
      title: 'Toys Showcase',
      client: 'Sheva Toys',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSCks3jRY/',
      isDark: false
    },
    {
      id: 'v21',
      key: 'ZSCkGrwpT',
      shortName: 'Nesbir',
      title: 'Nesbir Trading PLC',
      client: 'Nesbir Trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSCkGrwpT/',
      isDark: false
    }
  ];

  const SERVICES = [
    {
      name: 'Video editing',
      desc: 'Short cuts for TikTok and Reels that hold people in the first three seconds.',
      covers: ['ZSHKjf5Wv', 'ZSmYV9oPs', 'ZSmYVKx3j']
    },
    {
      name: 'Social media',
      desc: 'I run your profiles: posting, replies and organic growth.',
      covers: ['ZSx2B2XWW', 'ZSCks3jRY', 'ZSXDvSJfA']
    },
    {
      name: 'Content',
      desc: 'Ideas and visuals made around your brand.',
      covers: ['ZSmYVP952', 'ZSQmko8rN', 'ZSCkGrwpT']
    },
    {
      name: 'Strategy',
      desc: 'Campaign plans based on data.',
      covers: ['ZSHKjD3KA', 'ZSmYq8Fhv', 'ZSx2BBGY1']
    },
    {
      name: 'Graphic design',
      desc: 'Banners, visuals and branded assets.',
      covers: ['ZSQJv829J', 'ZSmYqBh9S', 'ZSmYVG9yv']
    },
    {
      name: 'Event filming',
      desc: 'Filmed on site, cut to the highlights.',
      covers: ['ZSmYqBkUd', 'ZSmYqJ3sB', 'ZSHKj6q91']
    }
  ];

  const BRANDS = [
    { name: 'Atlantic Trading', url: 'https://www.tiktok.com/@atlantic.trading', cover: 'ZSx2B2XWW' },
    { name: "NUR Men's Wear", url: 'https://www.tiktok.com/@nur_mens_wear3', cover: 'ZSmYVP952' },
    { name: 'Sheva Toys', url: 'https://www.tiktok.com/@sheva.toys', cover: 'ZSCks3jRY' },
    { name: 'Yidenkachew Gardening', url: 'https://www.tiktok.com/@yidenkachew.gardening', cover: 'ZSHKjD3KA' },
    { name: 'Perfect Electronics', url: 'https://www.tiktok.com/@perfectelectronicsss', cover: 'ZSQmko8rN' },
    { name: 'Wabi Tutors', url: 'https://www.tiktok.com/@wabi.tutors', cover: 'ZSmYq8Fhv' },
    { name: 'College Adama Academy', url: 'https://www.tiktok.com/@collegeadama_academy', cover: 'ZSmYqJ3sB' },
    { name: 'Embroidery Trading', url: 'https://www.tiktok.com/@embroidery.trading', cover: 'ZSmYqBh9S' },
    { name: 'Nesbir Trading', url: 'https://vt.tiktok.com/ZSCkGrwpT/', cover: 'ZSCkGrwpT' }
  ];

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopQuery = window.matchMedia('(min-width: 1024px)');

  const stageEl = document.getElementById('videos');
  const wordTopEl = document.getElementById('hero-word-top');
  const wordBottomEl = document.getElementById('hero-word-bottom');
  const reelViewport = document.getElementById('reel-viewport');
  const reelTrack = document.getElementById('reel-track');
  const reelPrevBtn = document.getElementById('reel-prev');
  const reelNextBtn = document.getElementById('reel-next');
  const reelCaptionEl = document.getElementById('reel-caption');
  const reelMainBtn = document.getElementById('reel-main-btn');
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileDrawer = document.getElementById('mobile-drawer');

  const seeAllBtn = null;
  const allVideosPanel = document.getElementById('all-videos-panel');
  const videosGrid = document.getElementById('videos-grid');
  const filterPills = document.querySelectorAll('.filter-pill');

  const servicesList = document.getElementById('services-list');
  const brandsParagraph = document.getElementById('brands-paragraph');

  // Create real anchor for "Watch on TikTok" alongside the "Spin the reel" button
  const watchLink = document.createElement('a');
  watchLink.className = 'btn btn-main';
  watchLink.target = '_blank';
  watchLink.rel = 'noopener noreferrer';
  watchLink.textContent = 'Watch on TikTok';
  watchLink.hidden = true;
  reelMainBtn.insertAdjacentElement('afterend', watchLink);

  // =========================================================
  // HELPERS
  // =========================================================

  function wrapIndex(i) {
    const len = REEL_ITEMS.length;
    return ((i % len) + len) % len;
  }

  function applyImageSources(img, key, isHighPriority) {
    const src240 = `assets/webp/${key}-240.webp`;
    const src400 = `assets/webp/${key}-400.webp`;
    const src540 = `assets/webp/${key}-540.webp`;

    img.src = src400;
    img.srcset = `${src240} 240w, ${src400} 400w, ${src540} 540w`;
    img.sizes = '(max-width: 767px) 236px, 262px';
    img.width = 400;
    img.height = 711;
    img.decoding = 'async';
    if (isHighPriority) {
      img.setAttribute('fetchpriority', 'high');
    } else {
      img.removeAttribute('fetchpriority');
    }
  }

  function prefetchNeighbors(centerIdx) {
    [-1, 1, -2, 2].forEach((offset) => {
      const item = REEL_ITEMS[wrapIndex(centerIdx + offset)];
      const preloadImg = new Image();
      preloadImg.src = `assets/webp/${item.key}-400.webp`;
    });
  }

  // =========================================================
  // 3D REEL (DOM Pool: 5 on phones, 9 on desktop)
  // =========================================================

  let currentIndex = 0;
  let themeStep = 0;
  let pool = [];

  function getPoolSize() {
    return desktopQuery.matches ? 9 : 5;
  }

  function buildPool() {
    const size = getPoolSize();
    reelTrack.innerHTML = '';
    pool = [];

    for (let i = 0; i < size; i++) {
      const card = document.createElement('div');
      card.className = 'reel-card';
      card.setAttribute('role', 'group');

      const img = document.createElement('img');
      card.appendChild(img);

      card.addEventListener('click', () => {
        if (justDragged) return;
        const idx = Number(card.dataset.itemIndex);
        if (idx === currentIndex) {
          const item = REEL_ITEMS[idx];
          if (!item.isPortrait && item.url) {
            window.open(item.url, '_blank', 'noopener,noreferrer');
          } else {
            goTo(currentIndex + 1, 1);
          }
        } else {
          const delta = Number(card.dataset.offset);
          goTo(currentIndex + delta, delta >= 0 ? 1 : -1);
        }
      });

      reelTrack.appendChild(card);
      pool.push({ el: card, img, itemIndex: -1 });
    }
  }

  function getCardTransform(offset, isDesktop, dragFrac = 0) {
    const shifted = offset + dragFrac;
    const abs = Math.abs(shifted);
    if (isDesktop) {
      const x = shifted * 182;
      const z = abs < 0.5 ? 64 - abs * 40 : -abs * 95;
      const ry = shifted * -14;
      const scale = Math.max(0.76, 1.06 - abs * 0.08);
      const opacity = abs <= 3.3 ? 1 : 0;
      const zIndex = Math.round(20 - abs);
      return {
        transform: `translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg) scale(${scale})`,
        opacity,
        zIndex
      };
    }

    const x = shifted * 172;
    const z = abs < 0.5 ? 40 - abs * 40 : -abs * 115;
    const ry = shifted * -18;
    const scale = Math.max(0.78, 1.02 - abs * 0.08);
    const opacity = abs <= 1.45 ? 1 : 0;
    const zIndex = Math.round(20 - abs);
    return {
      transform: `translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg) scale(${scale})`,
      opacity,
      zIndex
    };
  }

  function renderReel(instant = false, dragFrac = 0) {
    const isDesktop = desktopQuery.matches;
    const half = Math.floor(pool.length / 2);

    // Assign each pool slot to an offset [-half .. +half] based on itemIndex mod pool.length
    // so existing DOM nodes keep their identity when shifting by 1.
    const assignments = new Map();
    for (let offset = -half; offset <= half; offset++) {
      const idx = wrapIndex(currentIndex + offset);
      const slotIndex = ((currentIndex + offset) % pool.length + pool.length) % pool.length;
      assignments.set(slotIndex, { offset, idx });
    }

    pool.forEach((slot, sIdx) => {
      const target = assignments.get(sIdx);
      if (!target) return;

      const { offset, idx } = target;
      const item = REEL_ITEMS[idx];
      const recycled = slot.itemIndex !== idx;

      if (recycled) {
        if (!instant) {
          slot.el.classList.add('is-instant');
        }
        slot.itemIndex = idx;
        slot.el.dataset.itemIndex = String(idx);
        applyImageSources(slot.img, item.key, idx === 0);
        slot.img.alt = item.isPortrait
          ? 'Portrait of Mohammed Alewi'
          : `${item.title} — ${item.client}`;
      }

      slot.el.dataset.offset = String(offset);
      slot.el.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');

      const { transform, opacity, zIndex } = getCardTransform(offset, isDesktop, dragFrac);
      slot.el.style.zIndex = String(zIndex);
      slot.el.style.opacity = String(opacity);
      slot.el.style.transform = transform;

      if (recycled && !instant) {
        // Force reflow so the instant teleport applies before re-enabling transition
        void slot.el.offsetWidth;
        slot.el.classList.remove('is-instant');
      }

      if (prefersReducedMotion || instant) {
        slot.el.classList.add('is-instant');
      } else if (!recycled) {
        slot.el.classList.remove('is-instant');
      }
    });

    if (dragFrac === 0) {
      updateStageMeta();
    }
  }

  function updateStageMeta() {
    const item = REEL_ITEMS[currentIndex];
    const isDesktop = desktopQuery.matches;

    let nextTheme = 'cream';
    if (!item.isPortrait) {
      nextTheme = item.isDark ? 'cream' : THEMES[themeStep % THEMES.length];
    }
    stageEl.dataset.theme = nextTheme;
    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_HEX[nextTheme]);
    }

    if (item.isPortrait) {
      stageEl.classList.remove('is-video-active');
      wordTopEl.textContent = 'Mohammed';
      wordBottomEl.textContent = 'Alewi';
      reelCaptionEl.textContent = item.title;
      reelMainBtn.hidden = false;
      watchLink.hidden = true;
    } else {
      stageEl.classList.add('is-video-active');
      if (isDesktop) {
        wordTopEl.textContent = 'Mohammed';
        wordBottomEl.textContent = 'Alewi';
      } else {
        wordTopEl.textContent = item.shortName;
        wordBottomEl.textContent = '';
      }
      reelCaptionEl.textContent = item.client ? `${item.title} — ${item.client}` : item.title;
      reelMainBtn.hidden = true;
      watchLink.hidden = false;
      watchLink.href = item.url;
    }
  }

  function goTo(newIndex, direction = 1) {
    const nextIdx = wrapIndex(newIndex);
    if (nextIdx === currentIndex) return;

    currentIndex = nextIdx;
    if (REEL_ITEMS[currentIndex].isPortrait) {
      themeStep = 0;
    } else {
      themeStep = (themeStep + (direction >= 0 ? 1 : 2)) % THEMES.length;
    }

    renderReel(prefersReducedMotion);
    prefetchNeighbors(currentIndex);
  }

  // Opening animation: turns in from the side once and stops on the portrait (<900ms)
  function playOpeningSpin() {
    if (prefersReducedMotion) return;
    reelTrack.style.transition = 'none';
    reelTrack.style.transform = 'translate3d(72px, 0, -40px) rotateY(-20deg)';
    void reelTrack.offsetWidth;
    reelTrack.style.transition = 'transform 760ms cubic-bezier(0.22, 1.1, 0.36, 1)';
    reelTrack.style.transform = 'translate3d(0, 0, 0) rotateY(0deg)';
  }

  // Controls
  reelMainBtn.addEventListener('click', () => goTo(currentIndex + 1, 1));
  reelPrevBtn.addEventListener('click', () => goTo(currentIndex - 1, -1));
  reelNextBtn.addEventListener('click', () => goTo(currentIndex + 1, 1));

  reelViewport.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goTo(currentIndex + 1, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goTo(currentIndex - 1, -1);
    }
  });

  // Live touch & mouse horizontal scrolling/dragging (never blocks vertical page scroll)
  let dragStartX = 0;
  let dragStartY = 0;
  let dragDeltaX = 0;
  let dragMode = null; // null | 'horizontal' | 'vertical'
  let justDragged = false;
  let wheelLockUntil = 0;

  function startDrag(x, y) {
    dragStartX = x;
    dragStartY = y;
    dragDeltaX = 0;
    dragMode = null;
  }

  function moveDrag(x, y) {
    const dx = x - dragStartX;
    const dy = y - dragStartY;

    if (dragMode === null) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) >= Math.abs(dy)) {
        dragMode = 'horizontal';
        reelTrack.classList.add('is-dragging');
      } else {
        dragMode = 'vertical';
        return;
      }
    }

    if (dragMode !== 'horizontal') return;
    dragDeltaX = dx;
    const stepPx = desktopQuery.matches ? 182 : 172;
    const frac = Math.max(-0.9, Math.min(0.9, dx / stepPx));
    renderReel(true, frac);
  }

  function endDrag() {
    if (dragMode !== 'horizontal') {
      dragMode = null;
      return;
    }

    reelTrack.classList.remove('is-dragging');
    const threshold = 28;
    const dx = dragDeltaX;
    dragMode = null;
    dragDeltaX = 0;

    if (Math.abs(dx) >= threshold) {
      justDragged = true;
      setTimeout(() => { justDragged = false; }, 120);
      goTo(currentIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    } else {
      renderReel(prefersReducedMotion, 0);
    }
  }

  reelViewport.addEventListener('touchstart', (e) => {
    if (e.target.closest('button, a') || e.touches.length !== 1) return;
    startDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  reelViewport.addEventListener('touchmove', (e) => {
    if (e.touches.length !== 1) return;
    moveDrag(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  reelViewport.addEventListener('touchend', endDrag, { passive: true });
  reelViewport.addEventListener('touchcancel', endDrag, { passive: true });

  reelViewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.target.closest('button, a')) return;
    startDrag(e.clientX, e.clientY);
    reelViewport.setPointerCapture(e.pointerId);
  });

  reelViewport.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || (e.buttons & 1) === 0) return;
    moveDrag(e.clientX, e.clientY);
  });

  reelViewport.addEventListener('pointerup', (e) => {
    if (e.pointerType === 'touch') return;
    endDrag();
  });

  reelViewport.addEventListener('pointercancel', (e) => {
    if (e.pointerType === 'touch') return;
    endDrag();
  });

  reelViewport.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
    const now = Date.now();
    if (now < wheelLockUntil) return;
    wheelLockUntil = now + 320;
    goTo(currentIndex + (e.deltaX > 0 ? 1 : -1), e.deltaX > 0 ? 1 : -1);
  }, { passive: true });

  desktopQuery.addEventListener('change', () => {
    buildPool();
    renderReel(true);
  });

  // =========================================================
  // MOBILE MENU DRAWER
  // =========================================================

  function setDrawerOpen(open) {
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      menuClose.focus();
    } else {
      menuToggle.focus();
    }
  }

  menuToggle.addEventListener('click', () => setDrawerOpen(true));
  menuClose.addEventListener('click', () => setDrawerOpen(false));
  mobileDrawer.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mobileDrawer.hidden) {
      setDrawerOpen(false);
    }
  });

  // =========================================================
  // ALL 21 VIDEOS GRID + FILTERS
  // =========================================================

  let gridBuilt = false;

  function buildGrid() {
    if (gridBuilt) return;
    gridBuilt = true;

    const videos = REEL_ITEMS.filter((item) => !item.isPortrait);
    const frag = document.createDocumentFragment();

    videos.forEach((v) => {
      const card = document.createElement('a');
      card.className = 'grid-card';
      card.href = v.url;
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.dataset.category = v.category;

      const wrap = document.createElement('div');
      wrap.className = 'grid-thumb-wrap';

      const img = document.createElement('img');
      img.src = `assets/webp/${v.key}-240.webp`;
      img.srcset = `assets/webp/${v.key}-240.webp 240w, assets/webp/${v.key}-400.webp 400w`;
      img.sizes = '(max-width: 767px) 45vw, 240px';
      img.width = 240;
      img.height = 427;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = `${v.title} — ${v.client}`;
      wrap.appendChild(img);

      const meta = document.createElement('div');
      meta.className = 'grid-meta';

      const title = document.createElement('span');
      title.className = 'grid-title';
      title.textContent = v.title;

      const client = document.createElement('span');
      client.className = 'grid-client';
      client.textContent = v.client;

      meta.append(title, client);
      card.append(wrap, meta);
      frag.appendChild(card);
    });

    videosGrid.appendChild(frag);
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const filter = pill.dataset.filter;
      filterPills.forEach((p) => {
        const active = p === pill;
        p.classList.toggle('is-selected', active);
        p.setAttribute('aria-selected', String(active));
      });

      videosGrid.querySelectorAll('.grid-card').forEach((card) => {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      });
    });
  });

  // =========================================================
  // SERVICES (6 stacked strips, first open)
  // =========================================================

  function buildServices() {
    const frag = document.createDocumentFragment();

    SERVICES.forEach((srv, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `service-strip${idx === 0 ? ' is-open' : ''}`;
      btn.setAttribute('aria-expanded', idx === 0 ? 'true' : 'false');

      const inner = document.createElement('span');
      inner.className = 'service-strip-inner';

      const name = document.createElement('span');
      name.className = 'service-name';
      name.textContent = srv.name;

      const desc = document.createElement('span');
      desc.className = 'service-desc';
      desc.textContent = srv.desc;

      const covers = document.createElement('span');
      covers.className = 'service-covers';
      covers.setAttribute('aria-hidden', 'true');

      srv.covers.forEach((key) => {
        const pop = document.createElement('span');
        pop.className = 'service-pop-card';
        const img = document.createElement('img');
        img.src = `assets/webp/${key}-240.webp`;
        img.width = 240;
        img.height = 427;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = '';
        pop.appendChild(img);
        covers.appendChild(pop);
      });

      inner.append(name, desc, covers);
      btn.appendChild(inner);

      btn.addEventListener('click', () => {
        servicesList.querySelectorAll('.service-strip').forEach((strip) => {
          const isThis = strip === btn;
          strip.classList.toggle('is-open', isThis);
          strip.setAttribute('aria-expanded', isThis ? 'true' : 'false');
        });
      });

      frag.appendChild(btn);
    });

    servicesList.appendChild(frag);
  }

  // =========================================================
  // BRANDS (running paragraph with inline rounded squares)
  // =========================================================

  function buildBrands() {
    const frag = document.createDocumentFragment();

    BRANDS.forEach((brand, idx) => {
      const link = document.createElement('a');
      link.className = 'brand-link';
      link.href = brand.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';

      const [firstWord, ...restWords] = brand.name.split(' ');
      const lead = document.createElement('span');
      lead.className = 'brand-lead';

      const img = document.createElement('img');
      img.className = 'brand-square';
      img.src = `assets/webp/${brand.cover}-240.webp`;
      img.width = 96;
      img.height = 96;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = '';

      lead.append(img, document.createTextNode(firstWord));
      link.appendChild(lead);

      if (restWords.length > 0) {
        link.appendChild(document.createTextNode(` ${restWords.join(' ')}`));
      }

      frag.appendChild(link);

      const sep = document.createElement('span');
      sep.className = 'brand-comma';
      sep.textContent = idx < BRANDS.length - 1 ? ', ' : '.';
      frag.appendChild(sep);
    });

    brandsParagraph.appendChild(frag);
  }

  // =========================================================
  // INIT
  // =========================================================

  buildPool();
  renderReel(true);
  prefetchNeighbors(0);
  playOpeningSpin();
  buildServices();
  buildGrid();
  buildBrands();
})();
