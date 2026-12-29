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
      clientId: 'madiga-cafe',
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
      clientId: 'atlantic-trading',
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
      clientId: 'sheva-toys',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSQJv829J/',
      isDark: false
    },
    {
      id: 'v4',
      key: 'ZSx2BBGY1',
      shortName: 'Chairs',
      title: 'Chairs & Table Set',
      client: 'Atlantic Trading',
      clientId: 'atlantic-trading',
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
      clientId: 'atlantic-trading',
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
      clientId: 'atlantic-trading',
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
      clientId: 'yidenkachew-gardening',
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
      clientId: 'perfect-electronics',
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
      clientId: 'yidenkachew-gardening',
      category: 'gardens',
      url: 'https://vt.tiktok.com/ZSHKj6q91/',
      isDark: false
    },
    {
      id: 'v10',
      key: 'ZSmYVKx3j',
      shortName: 'Skills',
      title: 'Highlight Reel 1',
      client: 'College Adama Academy',
      clientId: 'college-adama-academy',
      category: 'football',
      url: 'https://vt.tiktok.com/ZSmYVKx3j/',
      isDark: true
    },
    {
      id: 'v11',
      key: 'ZSmYqJ3sB',
      shortName: 'Match',
      title: 'Match Summary',
      client: 'College Adama Academy',
      clientId: 'college-adama-academy',
      category: 'football',
      url: 'https://vt.tiktok.com/ZSmYqJ3sB/',
      isDark: false
    },
    {
      id: 'v12',
      key: 'ZSmYVP952',
      shortName: 'Apparel',
      title: 'Brand Showcase',
      client: "NUR Men's Wear",
      clientId: 'nur-mens-wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVP952/',
      isDark: false
    },
    {
      id: 'v13',
      key: 'ZSmYVG9yv',
      shortName: 'Style',
      title: 'Highlight Reel',
      client: "NUR Men's Wear",
      clientId: 'nur-mens-wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVG9yv/',
      isDark: false
    },
    {
      id: 'v14',
      key: 'ZSmYVbfnR',
      shortName: 'Studio',
      title: 'Styling BTS',
      client: "NUR Men's Wear",
      clientId: 'nur-mens-wear',
      category: 'fashion',
      url: 'https://vt.tiktok.com/ZSmYVbfnR/',
      isDark: false
    },
    {
      id: 'v15',
      key: 'ZSmYV9oPs',
      shortName: 'Outfits',
      title: 'Creative Transition',
      client: "NUR Men's Wear",
      clientId: 'nur-mens-wear',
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
      clientId: '',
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
      clientId: '',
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
      clientId: 'wabi-tutors',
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
      clientId: 'embroidery-trading',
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
      clientId: 'sheva-toys',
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
      clientId: 'nesbir-trading',
      category: 'products',
      url: 'https://vt.tiktok.com/ZSCkGrwpT/',
      isDark: false
    }
  ];

  const SERVICES = [
    {
      id: 'video-editing',
      name: 'Video editing',
      desc: 'Short cuts for TikTok and Reels that hold people in the first three seconds.',
      cover: 'ZSHKjf5Wv',
      coverAlt: 'Top Performing Video — Atlantic Trading'
    },
    {
      id: 'social-media',
      name: 'Social media',
      desc: 'I run your profiles: posting, replies and organic growth.',
      cover: 'ZSx2B2XWW',
      coverAlt: 'Lighted Umbrellas (3x3) — Atlantic Trading'
    },
    {
      id: 'content',
      name: 'Content',
      desc: 'Ideas and visuals made around your brand.',
      cover: 'ZSmYVbfnR',
      coverAlt: "Styling BTS — NUR Men's Wear"
    },
    {
      id: 'strategy',
      name: 'Strategy',
      desc: 'Campaign plans based on data.',
      cover: null,
      coverAlt: ''
    },
    {
      id: 'graphic-design',
      name: 'Graphic design',
      desc: 'Banners, visuals and branded assets.',
      cover: null,
      coverAlt: ''
    },
    {
      id: 'event-filming',
      name: 'Event filming',
      desc: 'Filmed on site, cut to the highlights.',
      cover: 'ZSmYqBkUd',
      coverAlt: 'Religious Institution — Community Coverage'
    }
  ];

  const BRANDS = [
    { id: 'atlantic-trading', name: 'Atlantic Trading', url: 'https://www.tiktok.com/@atlantic.trading', cover: 'ZSx2B2XWW' },
    { id: 'nur-mens-wear', name: "NUR Men's Wear", url: 'https://www.tiktok.com/@nur_mens_wear3', cover: 'ZSmYVP952' },
    { id: 'sheva-toys', name: 'Sheva Toys', url: 'https://www.tiktok.com/@sheva.toys', cover: 'ZSCks3jRY' },
    { id: 'yidenkachew-gardening', name: 'Yidenkachew Gardening', url: 'https://www.tiktok.com/@yidenkachew.gardening', cover: 'ZSHKjD3KA' },
    { id: 'perfect-electronics', name: 'Perfect Electronics', url: 'https://www.tiktok.com/@perfectelectronicsss', cover: 'ZSQmko8rN' },
    { id: 'wabi-tutors', name: 'Wabi Tutors', url: 'https://www.tiktok.com/@wabi.tutors', cover: 'ZSmYq8Fhv' },
    { id: 'college-adama-academy', name: 'College Adama Academy', url: 'https://www.tiktok.com/@collegeadama_academy', cover: 'ZSmYqJ3sB' },
    { id: 'embroidery-trading', name: 'Embroidery Trading', url: 'https://www.tiktok.com/@embroidery.trading', cover: 'ZSmYqBh9S' },
    { id: 'nesbir-trading', name: 'Nesbir Trading', url: 'https://vt.tiktok.com/ZSCkGrwpT/', cover: 'ZSCkGrwpT' },
    { id: 'madiga-cafe', name: 'Madiga Cafe', url: 'https://vt.tiktok.com/ZSXDvSJfA/', cover: 'ZSXDvSJfA' }
  ];

  const VIDEO_PARTS = [
    { id: 'products', label: 'Products', categories: ['products'] },
    { id: 'fashion-cafes', label: 'Fashion & cafes', categories: ['fashion', 'cafes'] },
    { id: 'community-outdoors', label: 'Community & outdoors', categories: ['football', 'gardens', 'community'] }
  ];

  const CHAT_REPLIES = [
    { label: 'Products', text: "Hi Mohammed, I sell products and I'd like a video." },
    { label: 'Fashion', text: "Hi Mohammed, I have a fashion brand and I'd like a video." },
    { label: 'Football', text: 'Hi Mohammed, I need a football video.' },
    { label: 'Cafe', text: "Hi Mohammed, I run a cafe and I'd like a video." },
    { label: 'Garden', text: "Hi Mohammed, I do garden work and I'd like a video." },
    { label: 'Something else', text: "Hi Mohammed, I'd like to talk about a video." }
  ];

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktopQuery = window.matchMedia('(min-width: 1024px)');
  const isReducedMotion = () => reducedMotionQuery.matches;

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

  const clientsGrid = document.getElementById('clients-grid');
  const activeClientBar = document.getElementById('active-client-bar');
  const activeClientStatus = document.getElementById('active-client-status');
  const clearHighlightBtn = document.getElementById('clear-highlight-btn');

  const servicesList = document.getElementById('services-list');
  const previewTitleEl = document.getElementById('preview-title');
  const previewDescEl = document.getElementById('preview-desc');
  const previewFrameWrap = document.getElementById('preview-frame-wrap');
  const previewImgEl = document.getElementById('preview-img');

  const categoryShortcuts = document.getElementById('category-shortcuts');
  const categoryRows = document.getElementById('category-rows');
  const chatReplies = document.getElementById('chat-replies');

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

  function wrapIndexFor(i, len) {
    return ((i % len) + len) % len;
  }

  function applyImageSources(img, key, { eager = false, highPriority = false, sizes = '(max-width: 767px) 236px, 262px' } = {}) {
    const src240 = `assets/webp/${key}-240.webp`;
    const src400 = `assets/webp/${key}-400.webp`;
    const src540 = `assets/webp/${key}-540.webp`;

    img.src = src400;
    img.srcset = `${src240} 240w, ${src400} 400w, ${src540} 540w`;
    img.sizes = sizes;
    img.width = 400;
    img.height = 711;
    img.decoding = 'async';
    img.loading = eager ? 'eager' : 'lazy';
    if (highPriority) {
      img.setAttribute('fetchpriority', 'high');
    } else {
      img.removeAttribute('fetchpriority');
    }
  }

  const prefetchedKeys = new Set();

  function prefetchCover(key) {
    if (!key || prefetchedKeys.has(key)) return;
    prefetchedKeys.add(key);
    const preloadImg = new Image();
    preloadImg.decoding = 'async';
    preloadImg.src = `assets/webp/${key}-400.webp`;
  }

  // =========================================================
  // SHARED 3D REEL CAROUSEL (used by Hero + 3 Video Parts)
  // =========================================================

  function createReelCarousel({
    items,
    viewport,
    track,
    prevBtn,
    nextBtn,
    poolSizeDesktop = 9,
    poolSizePhone = 5,
    visibleDesktop = 7,
    visiblePhone = 3,
    stepDesktop = 182,
    stepPhone = 172,
    scaleDesktop = 1.06,
    scalePhone = 1.02,
    scaleDrop = 0.08,
    minScaleDesktop = 0.76,
    minScalePhone = 0.78,
    sizes = '(max-width: 767px) 236px, 262px',
    deferInitialLoad = false,
    highPriorityFirst = false,
    onCenterClick = null,
    onChange = null,
    getHighlightInfo = null
  }) {
    let currentIndex = 0;
    let pool = [];
    let isActivated = !deferInitialLoad;

    let dragStartX = 0;
    let dragStartY = 0;
    let dragDeltaX = 0;
    let dragMode = null; // null | 'horizontal' | 'vertical'
    let justDragged = false;
    let wheelLockUntil = 0;

    function getPoolSize() {
      const desired = desktopQuery.matches ? poolSizeDesktop : poolSizePhone;
      const clamped = Math.min(desired, items.length);
      return clamped % 2 === 0 ? Math.max(1, clamped - 1) : clamped;
    }

    function getVisibleHalf() {
      const maxVis = Math.min(desktopQuery.matches ? visibleDesktop : visiblePhone, items.length);
      return Math.floor((maxVis - 1) / 2);
    }

    function prefetchNeighbors(centerIdx) {
      if (!isActivated) return;
      const half = getVisibleHalf();
      for (let d = 1; d <= half + 1; d++) {
        prefetchCover(items[wrapIndexFor(centerIdx + d, items.length)].key);
        prefetchCover(items[wrapIndexFor(centerIdx - d, items.length)].key);
      }
    }

    function buildPool() {
      const size = getPoolSize();
      track.innerHTML = '';
      pool = [];

      for (let i = 0; i < size; i++) {
        const card = document.createElement('div');
        card.className = 'reel-card';
        card.setAttribute('role', 'group');
        card.tabIndex = -1;

        const img = document.createElement('img');
        card.appendChild(img);

        const badge = document.createElement('span');
        badge.className = 'reel-card-badge';
        badge.setAttribute('aria-hidden', 'true');
        card.appendChild(badge);

        card.addEventListener('click', () => {
          if (justDragged || card.classList.contains('is-hidden')) return;
          const idx = Number(card.dataset.itemIndex);
          if (idx === currentIndex) {
            if (onCenterClick) {
              onCenterClick(items[idx], idx, api);
            } else {
              const item = items[idx];
              if (!item.isPortrait && item.url) {
                window.open(item.url, '_blank', 'noopener,noreferrer');
              } else {
                api.goTo(currentIndex + 1, 1);
              }
            }
          } else {
            const delta = Number(card.dataset.offset);
            api.goTo(currentIndex + delta, delta >= 0 ? 1 : -1);
          }
        });

        track.appendChild(card);
        pool.push({ el: card, img, badge, itemIndex: -1 });
      }
    }

    function getCardTransform(offset, isDesktop, dragFrac = 0) {
      const shifted = offset + dragFrac;
      const abs = Math.abs(shifted);
      const visHalf = getVisibleHalf();

      if (isDesktop) {
        const x = shifted * stepDesktop;
        const z = abs < 0.5 ? 64 - abs * 40 : -abs * 95;
        const ry = shifted * -14;
        const scale = Math.max(minScaleDesktop, scaleDesktop - abs * scaleDrop);
        const opacity = abs <= visHalf + 0.3 ? 1 : 0;
        const zIndex = Math.round(20 - abs);
        return {
          transform: `translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg) scale(${scale})`,
          opacity,
          zIndex
        };
      }

      const x = shifted * stepPhone;
      const z = abs < 0.5 ? 40 - abs * 40 : -abs * 115;
      const ry = shifted * -18;
      const scale = Math.max(minScalePhone, scalePhone - abs * scaleDrop);
      const opacity = abs <= visHalf + 0.45 ? 1 : 0;
      const zIndex = Math.round(20 - abs);
      return {
        transform: `translate3d(${x}px, 0, ${z}px) rotateY(${ry}deg) scale(${scale})`,
        opacity,
        zIndex
      };
    }

    function applyHighlightToSlot(slot, item) {
      const info = getHighlightInfo ? getHighlightInfo(item) : null;
      const isMatch = Boolean(info);
      slot.el.classList.toggle('is-highlighted', isMatch);
      slot.badge.textContent = isMatch ? info : '';
    }

    function render(instant = false, dragFrac = 0) {
      const isDesktop = desktopQuery.matches;
      const half = Math.floor(pool.length / 2);
      const visHalf = getVisibleHalf();
      const reduce = isReducedMotion();

      const assignments = new Map();
      for (let offset = -half; offset <= half; offset++) {
        const idx = wrapIndexFor(currentIndex + offset, items.length);
        const slotIndex = ((currentIndex + offset) % pool.length + pool.length) % pool.length;
        assignments.set(slotIndex, { offset, idx });
      }

      pool.forEach((slot, sIdx) => {
        const target = assignments.get(sIdx);
        if (!target) return;

        const { offset, idx } = target;
        const item = items[idx];
        const isVisible = Math.abs(offset) <= visHalf;
        const isNear = Math.abs(offset) <= Math.max(1, visHalf);
        const recycled = slot.itemIndex !== idx;

        if (recycled) {
          if (!instant && !reduce) {
            slot.el.classList.add('is-instant');
          }
          slot.itemIndex = idx;
          slot.el.dataset.itemIndex = String(idx);
          applyImageSources(slot.img, item.key, {
            eager: isActivated && isNear,
            highPriority: highPriorityFirst && idx === 0,
            sizes
          });
          slot.img.alt = item.isPortrait
            ? 'Portrait of Mohammed Alewi'
            : `${item.title} — ${item.client}`;
        } else if (isActivated && isNear && slot.img.loading === 'lazy') {
          slot.img.loading = 'eager';
        }

        applyHighlightToSlot(slot, item);

        slot.el.dataset.offset = String(offset);
        slot.el.setAttribute('aria-hidden', offset === 0 ? 'false' : 'true');
        slot.el.classList.toggle('is-hidden', !isVisible);
        slot.el.classList.toggle('is-center', offset === 0);
        slot.el.inert = !isVisible;
        slot.el.tabIndex = -1;

        const { transform, opacity, zIndex } = getCardTransform(offset, isDesktop, dragFrac);
        slot.el.style.zIndex = String(zIndex);
        slot.el.style.opacity = String(opacity);
        slot.el.style.transform = transform;

        if (recycled && !instant && !reduce) {
          void slot.el.offsetWidth;
          slot.el.classList.remove('is-instant');
        }

        if (reduce || instant) {
          slot.el.classList.add('is-instant');
        } else if (!recycled) {
          slot.el.classList.remove('is-instant');
        }
      });

      if (dragFrac === 0 && onChange) {
        onChange(items[currentIndex], currentIndex);
      }
    }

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
          track.classList.add('is-dragging');
        } else {
          dragMode = 'vertical';
          return;
        }
      }

      if (dragMode !== 'horizontal') return;
      dragDeltaX = dx;
      const stepPx = desktopQuery.matches ? stepDesktop : stepPhone;
      const frac = Math.max(-0.9, Math.min(0.9, dx / stepPx));
      render(true, frac);
    }

    function endDrag() {
      if (dragMode !== 'horizontal') {
        dragMode = null;
        return;
      }

      track.classList.remove('is-dragging');
      const threshold = 28;
      const dx = dragDeltaX;
      dragMode = null;
      dragDeltaX = 0;

      if (Math.abs(dx) >= threshold) {
        justDragged = true;
        setTimeout(() => { justDragged = false; }, 120);
        api.goTo(currentIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
      } else {
        render(isReducedMotion(), 0);
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', () => api.goTo(currentIndex - 1, -1));
    if (nextBtn) nextBtn.addEventListener('click', () => api.goTo(currentIndex + 1, 1));

    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        api.goTo(currentIndex + 1, 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        api.goTo(currentIndex - 1, -1);
      }
    });

    viewport.addEventListener('touchstart', (e) => {
      if (e.target.closest('button, a') || e.touches.length !== 1) return;
      startDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    viewport.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 1) return;
      moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });

    viewport.addEventListener('touchend', endDrag, { passive: true });
    viewport.addEventListener('touchcancel', endDrag, { passive: true });

    viewport.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.target.closest('button, a')) return;
      startDrag(e.clientX, e.clientY);
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch' || (e.buttons & 1) === 0) return;
      moveDrag(e.clientX, e.clientY);
    });

    viewport.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      endDrag();
    });

    viewport.addEventListener('pointercancel', (e) => {
      if (e.pointerType === 'touch') return;
      endDrag();
    });

    viewport.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 12) return;
      const now = Date.now();
      if (now < wheelLockUntil) return;
      wheelLockUntil = now + 320;
      api.goTo(currentIndex + (e.deltaX > 0 ? 1 : -1), e.deltaX > 0 ? 1 : -1);
    }, { passive: true });

    const api = {
      getIndex: () => currentIndex,
      getItems: () => items,
      goTo(newIndex, direction = 1, forceInstant = false) {
        const nextIdx = wrapIndexFor(newIndex, items.length);
        if (nextIdx === currentIndex && !forceInstant) return false;
        isActivated = true;
        currentIndex = nextIdx;
        render(isReducedMotion() || forceInstant);
        prefetchNeighbors(currentIndex);
        return true;
      },
      activate() {
        if (isActivated) return;
        isActivated = true;
        pool.forEach((slot) => {
          const offset = Math.abs(Number(slot.el.dataset.offset));
          if (offset <= Math.max(1, getVisibleHalf())) {
            slot.img.loading = 'eager';
          }
        });
        prefetchNeighbors(currentIndex);
      },
      refreshHighlights() {
        pool.forEach((slot) => {
          if (slot.itemIndex >= 0) {
            applyHighlightToSlot(slot, items[slot.itemIndex]);
          }
        });
        if (onChange) {
          onChange(items[currentIndex], currentIndex);
        }
      },
      rebuild() {
        buildPool();
        render(true);
      }
    };

    desktopQuery.addEventListener('change', () => {
      api.rebuild();
    });

    buildPool();
    render(true);
    if (isActivated) {
      prefetchNeighbors(0);
    }

    return api;
  }

  // =========================================================
  // HERO REEL
  // =========================================================

  let themeStep = 0;

  function updateStageMeta(item) {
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

  let lastHeroIdx = 0;

  const heroCarousel = createReelCarousel({
    items: REEL_ITEMS,
    viewport: reelViewport,
    track: reelTrack,
    prevBtn: reelPrevBtn,
    nextBtn: reelNextBtn,
    poolSizeDesktop: 9,
    poolSizePhone: 5,
    visibleDesktop: 7,
    visiblePhone: 3,
    stepDesktop: 182,
    stepPhone: 172,
    highPriorityFirst: true,
    deferInitialLoad: false,
    onChange: (item, idx) => {
      if (item.isPortrait) {
        themeStep = 0;
      } else if (idx !== lastHeroIdx) {
        const len = REEL_ITEMS.length;
        const fwd = wrapIndexFor(idx - lastHeroIdx, len);
        const dir = fwd <= len / 2 ? 1 : -1;
        themeStep = (themeStep + (dir >= 0 ? 1 : 2)) % THEMES.length;
      }
      lastHeroIdx = idx;
      updateStageMeta(item);
    }
  });

  // Opening animation: turns in from the side once and stops on the portrait (<900ms)
  function playOpeningSpin() {
    if (isReducedMotion()) return;
    reelTrack.style.transition = 'none';
    reelTrack.style.transform = 'translate3d(72px, 0, -40px) rotateY(-20deg)';
    void reelTrack.offsetWidth;
    reelTrack.style.transition = 'transform 760ms cubic-bezier(0.22, 1.1, 0.36, 1)';
    reelTrack.style.transform = 'translate3d(0, 0, 0) rotateY(0deg)';
  }

  reelMainBtn.addEventListener('click', () => heroCarousel.goTo(heroCarousel.getIndex() + 1, 1));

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
  // SECTION 1: CLIENTS — CONTACT SHEET
  // =========================================================

  let activeClientId = null;

  function setClientHighlight(clientId, shouldScroll = false) {
    activeClientId = clientId;
    const brand = BRANDS.find((b) => b.id === clientId);

    document.querySelectorAll('.client-tile.is-interactive').forEach((btn) => {
      const isActive = clientId !== null && btn.dataset.clientId === clientId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    let matchCount = 0;
    let firstMatch = null;

    partControllers.forEach((ctrl) => {
      const items = ctrl.carousel.getItems();
      const idx = clientId ? items.findIndex((v) => v.clientId === clientId) : -1;
      matchCount += clientId ? items.filter((v) => v.clientId === clientId).length : 0;
      if (idx !== -1 && !firstMatch) {
        firstMatch = { ctrl, idx };
      }
      ctrl.carousel.refreshHighlights();
    });

    if (clientId && brand && matchCount > 0) {
      activeClientStatus.textContent = `Showing ${matchCount} ${matchCount === 1 ? 'video' : 'videos'} for ${brand.name}`;
      activeClientBar.hidden = false;

      if (shouldScroll && firstMatch) {
        firstMatch.ctrl.carousel.activate();
        firstMatch.ctrl.carousel.goTo(firstMatch.idx, 1, isReducedMotion());
        const behavior = isReducedMotion() ? 'auto' : 'smooth';
        firstMatch.ctrl.el.scrollIntoView({ behavior, block: 'start' });
      }
    } else {
      activeClientStatus.textContent = '';
      activeClientBar.hidden = true;
    }
  }

  function buildClients() {
    const frag = document.createDocumentFragment();
    const videos = REEL_ITEMS.filter((item) => !item.isPortrait);

    BRANDS.forEach((brand) => {
      const matchCount = videos.filter((v) => v.clientId === brand.id).length;
      const isInteractive = matchCount > 0;

      const el = document.createElement(isInteractive ? 'button' : 'div');
      el.className = `client-tile ${isInteractive ? 'is-interactive' : 'is-static'}`;
      if (isInteractive) {
        el.type = 'button';
        el.dataset.clientId = brand.id;
        el.setAttribute('aria-pressed', 'false');
        el.setAttribute('aria-label', `${brand.name} — jump to ${matchCount} ${matchCount === 1 ? 'video' : 'videos'}`);
      }

      const wrap = document.createElement('span');
      wrap.className = 'client-thumb-wrap';

      const img = document.createElement('img');
      img.className = `client-thumb${brand.cover === 'ZSmYq8Fhv' ? ' is-centered' : ''}`;
      img.src = `assets/webp/${brand.cover}-240.webp`;
      img.width = 240;
      img.height = 240;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = isInteractive ? '' : brand.name;
      wrap.appendChild(img);

      const name = document.createElement('span');
      name.className = 'client-name';
      name.textContent = brand.name;

      el.append(wrap, name);

      if (isInteractive) {
        const mark = document.createElement('span');
        mark.className = 'client-active-mark';
        mark.setAttribute('aria-hidden', 'true');
        mark.textContent = 'Selected';
        el.appendChild(mark);

        el.addEventListener('click', () => {
          if (activeClientId === brand.id) {
            setClientHighlight(null, false);
          } else {
            setClientHighlight(brand.id, true);
          }
        });
      }

      frag.appendChild(el);
    });

    clientsGrid.appendChild(frag);
    clearHighlightBtn.addEventListener('click', () => setClientHighlight(null, false));
  }

  // =========================================================
  // SECTION 2: SERVICES — EDITING TIMELINE
  // =========================================================

  function updateDesktopPreview(srv) {
    previewTitleEl.textContent = srv.name;
    previewDescEl.textContent = srv.desc;
    if (srv.cover) {
      previewImgEl.src = `assets/webp/${srv.cover}-400.webp`;
      previewImgEl.srcset = `assets/webp/${srv.cover}-240.webp 240w, assets/webp/${srv.cover}-400.webp 400w`;
      previewImgEl.sizes = '158px';
      previewImgEl.alt = srv.coverAlt;
      previewFrameWrap.hidden = false;
    } else {
      previewImgEl.removeAttribute('src');
      previewImgEl.removeAttribute('srcset');
      previewImgEl.alt = '';
      previewFrameWrap.hidden = true;
    }
  }

  function createSvgIcon(pathD, className) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '20');
    svg.setAttribute('height', '20');
    svg.setAttribute('viewBox', '0 0 20 20');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('aria-hidden', 'true');
    svg.classList.add(className);
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', pathD);
    path.setAttribute('stroke', 'currentColor');
    path.setAttribute('stroke-width', '2.2');
    path.setAttribute('stroke-linecap', 'round');
    svg.appendChild(path);
    return svg;
  }

  function buildServices() {
    const frag = document.createDocumentFragment();

    SERVICES.forEach((srv, idx) => {
      const isOpen = idx === 0;
      const item = document.createElement('div');
      item.className = `track-item${isOpen ? ' is-open' : ''}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'track-btn';
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.setAttribute('aria-controls', `track-panel-${srv.id}`);

      const name = document.createElement('span');
      name.className = 'track-name';
      name.textContent = srv.name;

      const iconWrap = document.createElement('span');
      iconWrap.className = 'track-toggle-icon';
      iconWrap.append(
        createSvgIcon('M10 4.5V15.5M4.5 10H15.5', 'icon-plus'),
        createSvgIcon('M4.5 10H15.5', 'icon-minus')
      );

      btn.append(name, iconWrap);

      const panel = document.createElement('div');
      panel.className = 'track-panel';
      panel.id = `track-panel-${srv.id}`;
      panel.hidden = !isOpen;

      const desc = document.createElement('p');
      desc.className = 'track-desc';
      desc.textContent = srv.desc;
      panel.appendChild(desc);

      if (srv.cover) {
        const thumb = document.createElement('div');
        thumb.className = 'track-thumb';
        const img = document.createElement('img');
        img.src = `assets/webp/${srv.cover}-240.webp`;
        img.width = 240;
        img.height = 427;
        img.loading = 'lazy';
        img.decoding = 'async';
        img.alt = srv.coverAlt;
        thumb.appendChild(img);
        panel.appendChild(thumb);
      }

      btn.addEventListener('click', () => {
        servicesList.querySelectorAll('.track-item').forEach((otherItem) => {
          const isThis = otherItem === item;
          otherItem.classList.toggle('is-open', isThis);
          const otherBtn = otherItem.querySelector('.track-btn');
          const otherPanel = otherItem.querySelector('.track-panel');
          if (otherBtn) otherBtn.setAttribute('aria-expanded', String(isThis));
          if (otherPanel) otherPanel.hidden = !isThis;
        });
        updateDesktopPreview(srv);
      });

      item.append(btn, panel);
      frag.appendChild(item);
    });

    servicesList.appendChild(frag);
    updateDesktopPreview(SERVICES[0]);
  }

  // =========================================================
  // SECTION 3: VIDEOS — THREE REEL CAROUSELS
  // =========================================================

  const partControllers = [];

  function createPartBlock(part, videos) {
    const block = document.createElement('section');
    block.className = 'video-part';
    block.id = `part-${part.id}`;
    block.setAttribute('aria-labelledby', `part-heading-${part.id}`);

    const header = document.createElement('div');
    header.className = 'part-header';

    const heading = document.createElement('h3');
    heading.className = 'row-heading';
    heading.id = `part-heading-${part.id}`;
    heading.appendChild(document.createTextNode(part.label));

    const countSpan = document.createElement('span');
    countSpan.className = 'row-count';
    countSpan.textContent = `(${videos.length})`;
    heading.appendChild(countSpan);

    header.appendChild(heading);

    const viewport = document.createElement('div');
    viewport.className = 'reel-viewport part-viewport';
    viewport.tabIndex = 0;
    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-roledescription', 'carousel');
    viewport.setAttribute('aria-label', `${part.label} videos`);

    const tilt = document.createElement('div');
    tilt.className = 'reel-tilt part-tilt';

    const track = document.createElement('div');
    track.className = 'reel-track part-track';
    tilt.appendChild(track);

    const arrows = document.createElement('div');
    arrows.className = 'reel-arrows part-arrows';

    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'reel-arrow part-arrow';
    prevBtn.setAttribute('aria-label', `Previous ${part.label} video`);
    prevBtn.appendChild(createSvgIcon('M12.5 4.5L7 10L12.5 15.5', 'arrow-svg'));

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'reel-arrow part-arrow';
    nextBtn.setAttribute('aria-label', `Next ${part.label} video`);
    nextBtn.appendChild(createSvgIcon('M7.5 4.5L13 10L7.5 15.5', 'arrow-svg'));

    arrows.append(prevBtn, nextBtn);
    viewport.append(tilt, arrows);

    const footer = document.createElement('div');
    footer.className = 'part-footer';

    const meta = document.createElement('div');
    meta.className = 'part-meta';
    meta.setAttribute('aria-live', 'polite');

    const titleEl = document.createElement('p');
    titleEl.className = 'part-video-title';

    const clientEl = document.createElement('p');
    clientEl.className = 'part-video-client';

    meta.append(titleEl, clientEl);

    const watchBtn = document.createElement('a');
    watchBtn.className = 'btn btn-main part-watch-btn';
    watchBtn.target = '_blank';
    watchBtn.rel = 'noopener noreferrer';
    watchBtn.textContent = 'Watch on TikTok';

    footer.append(meta, watchBtn);
    block.append(header, viewport, footer);

    const carousel = createReelCarousel({
      items: videos,
      viewport,
      track,
      prevBtn,
      nextBtn,
      poolSizeDesktop: 5,
      poolSizePhone: 5,
      visibleDesktop: 5,
      visiblePhone: 3,
      stepDesktop: 205,
      stepPhone: 146,
      scaleDesktop: 1.04,
      scalePhone: 1.0,
      scaleDrop: 0.12,
      minScaleDesktop: 0.76,
      minScalePhone: 0.76,
      sizes: '(max-width: 767px) 204px, 240px',
      deferInitialLoad: true,
      getHighlightInfo: (item) => {
        if (!activeClientId || item.clientId !== activeClientId) return null;
        return item.client || 'Selected';
      },
      onChange: (item) => {
        const isMatch = Boolean(activeClientId && item.clientId === activeClientId);
        titleEl.textContent = item.title;
        clientEl.textContent = item.client;
        meta.classList.toggle('is-highlighted', isMatch);
        watchBtn.href = item.url;
        watchBtn.setAttribute('aria-label', `Watch ${item.title} by ${item.client} on TikTok`);
      }
    });

    partControllers.push({ id: part.id, el: block, carousel });
    return block;
  }

  function buildVideoRows() {
    const videos = REEL_ITEMS.filter((item) => !item.isPortrait);

    // 3 jump filter buttons
    const shortcutFrag = document.createDocumentFragment();
    VIDEO_PARTS.forEach((part) => {
      const partVideos = videos.filter((v) => part.categories.includes(v.category));
      const link = document.createElement('a');
      link.className = 'filter-pill';
      link.href = `#part-${part.id}`;
      link.textContent = `${part.label} ${partVideos.length}`;
      shortcutFrag.appendChild(link);
    });
    categoryShortcuts.appendChild(shortcutFrag);

    // 3 stacked full-width carousel parts
    const partsFrag = document.createDocumentFragment();
    VIDEO_PARTS.forEach((part) => {
      const partVideos = videos.filter((v) => part.categories.includes(v.category));
      partsFrag.appendChild(createPartBlock(part, partVideos));
    });
    categoryRows.appendChild(partsFrag);

    // Eager-load covers adjacent to centre card as soon as each carousel approaches view
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const ctrl = partControllers.find((c) => c.el === entry.target);
          if (ctrl) ctrl.carousel.activate();
          io.unobserve(entry.target);
        });
      }, { rootMargin: '320px 0px' });

      partControllers.forEach((ctrl) => io.observe(ctrl.el));
    } else {
      partControllers.forEach((ctrl) => ctrl.carousel.activate());
    }
  }

  // =========================================================
  // SECTION 4: CONTACT — START THE CHAT
  // =========================================================

  function buildChatReplies() {
    const frag = document.createDocumentFragment();
    CHAT_REPLIES.forEach((reply) => {
      const link = document.createElement('a');
      link.className = 'chat-reply-btn';
      link.href = `https://t.me/Mo_square?text=${encodeURIComponent(reply.text)}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = reply.label;
      frag.appendChild(link);
    });
    chatReplies.appendChild(frag);
  }

  // =========================================================
  // INIT
  // =========================================================

  playOpeningSpin();
  buildClients();
  buildServices();
  buildVideoRows();
  buildChatReplies();
})();
