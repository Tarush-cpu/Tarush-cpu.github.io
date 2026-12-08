/**
 * INKDROP HERITAGE COLLECTION
 * Hero Product Slider + Complete Client Specifications PDP + Continuous Video/Showcase Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Authentic Product Catalog Data (Client Specifications)
  // --------------------------------------------------------------------------
  const PRODUCTS = {
    prachin: {
      id: 'prachin',
      title: 'PRACHIN NAKASHI EDITION',
      subtitle: 'Cultural, Heritage, Nakashi Craft • Traditional Indian Art',
      image: 'assets/prachin-nakashi.jpg',
      videoSrc: 'assets/prachin-nakashi.mp4',
      motto: 'INCLUDES 1 ROLLER PEN, 1 BOOKMARK & 1 NOTE CARD',
      included: '1 Roller Pen, 1 Bookmark, 1 Note Card',
      highlights: ['Roller Ball Pen', '0.7mm Super Fine', 'Blue Liquid Ink', '32g Metal Body'],
      description:
        'The INKDROP Prachin Nakashi Edition Premium Roller Ball Pen is a writing instrument that beautifully blends traditional artistry with modern functionality. Featuring smooth-flowing blue ink and a precision German roller refill, this pen delivers a consistently fluid and effortless writing experience with every stroke. Inspired by ancient Indian art forms, it includes a thoughtfully designed bookmark and note card—an ideal keepsake for professionals, students, and art enthusiasts.',
      capGradient: 'linear-gradient(180deg, #9f673b 0%, #3d2111 45%, #7d4a26 100%)',
      barrelGradient: 'linear-gradient(180deg, #a86f42 0%, #3d2111 48%, #83502b 100%)',
      gallery: [
        { local: 'assets/prachin-nakashi.jpg', driveId: '', label: 'Studio Packaging' },
        { local: 'assets/gallery/nakashi-1.jpg', driveId: '1-9HiIly5j91fq3nvp6fyhUDWB01vcJ_h', label: 'Nakashi View 1' },
        { local: 'assets/gallery/nakashi-2.jpg', driveId: '15bw1n9wbRWg4O-nRC7mu2u2QcQvxGMkv', label: 'Nakashi View 2' },
        { local: 'assets/gallery/nakashi-3.jpg', driveId: '1g9BefeV5CcDrVYkWvNzWDl0qPl4dPZHN', label: 'Nakashi View 3' },
        { local: 'assets/gallery/nakashi-4.jpg', driveId: '1F8l1Y_6LCtjRSuDDvWrBWxm6YXuvGNju', label: 'Nakashi View 4' },
        { local: 'assets/gallery/nakashi-5.jpg', driveId: '1W8pAE6JxYnWBtkt1HFz372lMWgTI1x3b', label: 'Nakashi View 5' },
        { local: 'assets/gallery/nakashi-6.jpg', driveId: '1REgHnq7Gafizaz1d9EQEL70C70OWaF_u', label: 'Nakashi View 6' },
        { local: 'assets/gallery/nakashi-7.jpg', driveId: '1Xpoe--ZoPqT5Wh93kjfTyTOarMMGgKVR', label: 'Nakashi View 7' }
      ]
    },
    viraasat: {
      id: 'viraasat',
      title: 'VIRAASAT EDITION',
      subtitle: 'Traditional Indian Heritage • Vintage, Royal & Artistic Design',
      image: 'assets/viraasat.jpg',
      videoSrc: '',
      motto: 'VIRAASAT • INCLUDES 1 ROLLER PEN, 1 BOOKMARK & 1 NOTE CARD',
      included: '1 Roller Pen, 1 Bookmark, 1 Note Card',
      highlights: ['Roller Ball Pen', '0.7mm Super Fine', 'Blue Liquid Ink', '32g Metal Body'],
      description:
        'The INKDROP Viraasat Edition Premium Roller Pen is a writing instrument that beautifully blends India’s rich cultural heritage with modern craftsmanship. Inspired by India’s timeless artistic traditions, this exclusive edition features traditional artwork, sophisticated gift packaging, and German ink technology to deliver consistent, effortless writing with every stroke. Proudly made in India and accompanied by a matching bookmark and note card.',
      capGradient: 'linear-gradient(180deg, #6e3d26 0%, #2f170c 50%, #572e1b 100%)',
      barrelGradient: 'linear-gradient(180deg, #754229 0%, #33190d 50%, #5e321d 100%)',
      gallery: [
        { local: 'assets/viraasat.jpg', driveId: '', label: 'Studio Packaging' },
        { local: 'assets/gallery/viraasat-1.jpg', driveId: '1UvwPkwYv8DGqnkYfkIWDFJREVP8pFHXb', label: 'Viraasat View 1' },
        { local: 'assets/gallery/viraasat-2.jpg', driveId: '1t8lLtSj406Rdv6eREzWUWnY0tdaOfgmn', label: 'Viraasat View 2' },
        { local: 'assets/gallery/viraasat-3.jpg', driveId: '1vYNHCjjKY4pkYUgzpiWKZ02hKxy3BB5a', label: 'Viraasat View 3' },
        { local: 'assets/gallery/viraasat-4.jpg', driveId: '13XOcnswPZ--bB9CdLNiDKYDsAc3mBT2f', label: 'Viraasat View 4' }
      ]
    }
  };

  let activeProductId = 'prachin';
  let currentSlide = 0;
  let cart = [];
  let targetProgress = 0;
  let currentProgress = 0;
  let isAutoPlaying = false;
  let autoTimer = null;

  // --------------------------------------------------------------------------
  // 2. DOM Elements
  // --------------------------------------------------------------------------
  const collectionView = document.getElementById('collectionView');
  const productDetailView = document.getElementById('productDetailView');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const navHomeLink = document.getElementById('navHomeLink');
  const navCollectionLink = document.getElementById('navCollectionLink');
  const backToCollectionBtn = document.getElementById('backToCollectionBtn');

  // Slider Elements
  const heroSlidesTrack = document.getElementById('heroSlidesTrack');
  const heroSlidesViewport = document.getElementById('heroSlidesViewport');
  const sliderPrevBtn = document.getElementById('sliderPrevBtn');
  const sliderNextBtn = document.getElementById('sliderNextBtn');
  const sliderDots = document.querySelectorAll('.slider-dot');
  const slideCounterLabel = document.getElementById('slideCounterLabel');
  const heroPillar1Title = document.getElementById('heroPillar1Title');
  const heroPillar1Text = document.getElementById('heroPillar1Text');

  // Drawers & Search
  const menuDrawer = document.getElementById('menuDrawer');
  const menuBackdrop = document.getElementById('menuBackdrop');
  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const menuCloseBtn = document.getElementById('menuCloseBtn');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartOpenBtn = document.getElementById('cartOpenBtn');
  const cartCloseBtn = document.getElementById('cartCloseBtn');
  const cartExploreBtn = document.getElementById('cartExploreBtn');
  const cartCount = document.getElementById('cartCount');
  const drawerBagCount = document.getElementById('drawerBagCount');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartEmptyState = document.getElementById('cartEmptyState');
  const cartFooter = document.getElementById('cartFooter');
  const checkoutMockBtn = document.getElementById('checkoutMockBtn');

  const searchInput = document.getElementById('searchInput');
  const productsGrid = document.getElementById('productsGrid');

  // PDP Elements
  const pdpFormBadge = document.getElementById('pdpFormBadge');
  const pdpTitle = document.getElementById('pdpTitle');
  const pdpSubtitle = document.getElementById('pdpSubtitle');
  const pdpHighlightChips = document.getElementById('pdpHighlightChips');
  const pdpDescription = document.getElementById('pdpDescription');
  const pdpMainImage = document.getElementById('pdpMainImage');
  const pdpEditionName = document.getElementById('pdpEditionName');
  const pdpIncludedText = document.getElementById('pdpIncludedText');
  const pdpAddToBagBtn = document.getElementById('pdpAddToBagBtn');

  // Media Tabs (Studio Packaging vs Edition Images)
  const tabPhotoBtn = document.getElementById('tabPhotoBtn');
  const tabImagesBtn = document.getElementById('tabImagesBtn');
  const pdpPhotoStage = document.getElementById('pdpPhotoStage');
  const pdpImagesStage = document.getElementById('pdpImagesStage');
  const pdpGalleryMainImage = document.getElementById('pdpGalleryMainImage');
  const pdpGalleryThumbs = document.getElementById('pdpGalleryThumbs');

  // Theatre Showcase Elements
  const unboxTrack = document.getElementById('pdpUnboxingTrack');
  const theatreProductTitle = document.getElementById('theatreProductTitle');
  const theatreVideoModeBadge = document.getElementById('theatreVideoModeBadge');
  const theatreVideoScrubLayer = document.getElementById('theatreVideoScrubLayer');
  const scrollScrubVideo = document.getElementById('scrollScrubVideo');
  const theatreInteractiveLayer = document.getElementById('theatreInteractiveLayer');
  const theatreAutoPlayBtn = document.getElementById('theatreAutoPlayBtn');
  const theatreSoundBtn = document.getElementById('theatreSoundBtn');
  const soundBtnLabel = document.getElementById('soundBtnLabel');
  const autoPlayIcon = document.getElementById('autoPlayIcon');
  const autoPlayLabel = document.getElementById('autoPlayLabel');

  const unboxPackageFrame = document.getElementById('unboxPackageFrame');
  const packageFrontCover = document.getElementById('packageFrontCover');
  const packageCoverImage = document.getElementById('packageCoverImage');
  const packageSealRibbon = document.getElementById('packageSealRibbon');
  const trayMottoText = document.getElementById('trayMottoText');

  const unboxPenShowcase = document.getElementById('unboxPenShowcase');
  const compCrown = document.getElementById('compCrown');
  const compCap = document.getElementById('compCap');
  const compNib = document.getElementById('compNib');
  const compChamber = document.getElementById('compChamber');
  const compBarrel = document.getElementById('compBarrel');
  const theatreCapShell = document.getElementById('theatreCapShell');
  const theatreBarrelBody = document.getElementById('theatreBarrelBody');

  const theatreCallouts = document.getElementById('theatreCallouts');
  const theatreParchment = document.getElementById('theatreParchment');
  const theatrePhaseCaption = document.getElementById('theatrePhaseCaption');
  const theatreScrubberFill = document.getElementById('theatreScrubberFill');
  const tPhaseBtns = document.querySelectorAll('.t-phase-btn');

  // --------------------------------------------------------------------------
  // 3. Hero Slider (Slide Between the 2 Products)
  // --------------------------------------------------------------------------
  function goToSlide(index) {
    currentSlide = (index + 2) % 2;
    if (heroSlidesTrack) {
      heroSlidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }
    sliderDots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentSlide));

    if (slideCounterLabel) {
      slideCounterLabel.textContent =
        currentSlide === 0
          ? '01 / 02 — Prachin Nakashi Edition (Click to view full details)'
          : '02 / 02 — Viraasat Edition (Click to view full details)';
    }

    if (heroPillar1Title && heroPillar1Text) {
      if (currentSlide === 0) {
        heroPillar1Title.textContent = 'THE CRAFTSMANSHIP';
        heroPillar1Text.textContent = 'Metal body inspired by traditional Indian Nakashi art';
      } else {
        heroPillar1Title.textContent = 'THE HERITAGE';
        heroPillar1Text.textContent = 'Traditional motifs inspired by Indian classical art & heritage';
      }
    }
  }

  sliderPrevBtn?.addEventListener('click', () => goToSlide(currentSlide - 1));
  sliderNextBtn?.addEventListener('click', () => goToSlide(currentSlide + 1));
  sliderDots.forEach((dot) => {
    dot.addEventListener('click', () => goToSlide(Number(dot.dataset.goto)));
  });

  // Mobile Touch Swipe on Hero Slider
  let touchStartX = 0;
  heroSlidesViewport?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  heroSlidesViewport?.addEventListener(
    'touchend',
    (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 45) {
        goToSlide(diff > 0 ? currentSlide + 1 : currentSlide - 1);
      }
    },
    { passive: true }
  );

  // --------------------------------------------------------------------------
  // 4. Drawers & Search
  // --------------------------------------------------------------------------
  function toggleDrawer(drawer, backdrop, open) {
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
  }

  menuOpenBtn?.addEventListener('click', () => toggleDrawer(menuDrawer, menuBackdrop, true));
  menuCloseBtn?.addEventListener('click', () => toggleDrawer(menuDrawer, menuBackdrop, false));
  menuBackdrop?.addEventListener('click', () => toggleDrawer(menuDrawer, menuBackdrop, false));

  cartOpenBtn?.addEventListener('click', () => toggleDrawer(cartDrawer, cartBackdrop, true));
  cartCloseBtn?.addEventListener('click', () => toggleDrawer(cartDrawer, cartBackdrop, false));
  cartBackdrop?.addEventListener('click', () => toggleDrawer(cartDrawer, cartBackdrop, false));
  cartExploreBtn?.addEventListener('click', () => {
    toggleDrawer(cartDrawer, cartBackdrop, false);
    showCollectionView();
  });

  document.querySelectorAll('.drawer-nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      toggleDrawer(menuDrawer, menuBackdrop, false);
      showCollectionView(false);
    });
  });

  searchInput?.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    if (productDetailView.style.display !== 'none') {
      showCollectionView(false);
    }
    productsGrid?.querySelectorAll('.collection-card').forEach((card) => {
      const match = !query || card.textContent.toLowerCase().includes(query);
      card.style.display = match ? 'flex' : 'none';
    });
  });

  // --------------------------------------------------------------------------
  // 5. View Routing (Home <-> Product Detail + Images Gallery + Showcase)
  // --------------------------------------------------------------------------
  let hasAvailableScrubVideo = false;

  function renderGallery(prod) {
    if (!pdpGalleryMainImage || !pdpGalleryThumbs) return;
    const items = prod.gallery || [{ local: prod.image, driveId: '', label: prod.title }];

    pdpGalleryMainImage.src = items[0].local;
    pdpGalleryMainImage.alt = prod.title;
    pdpGalleryThumbs.innerHTML = '';

    items.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gallery-thumb-btn${idx === 0 ? ' active' : ''}`;
      btn.setAttribute('aria-label', item.label || `Image ${idx + 1}`);

      const img = document.createElement('img');
      img.src = item.local;
      img.alt = item.label || prod.title;

      let triedDrive = false;
      img.addEventListener('error', () => {
        if (!triedDrive && item.driveId) {
          triedDrive = true;
          img.src = `https://lh3.googleusercontent.com/d/${item.driveId}=w1600`;
        } else {
          btn.remove();
        }
      });

      btn.addEventListener('click', () => {
        pdpGalleryThumbs.querySelectorAll('.gallery-thumb-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        pdpGalleryMainImage.src = img.currentSrc || img.src;
      });

      btn.appendChild(img);
      pdpGalleryThumbs.appendChild(btn);
    });
  }

  function configureProductVideo(prod) {
    hasAvailableScrubVideo = false;
    unboxTrack?.classList.remove('video-active-compact');
    if (theatreVideoModeBadge) theatreVideoModeBadge.style.display = 'none';
    if (theatreSoundBtn) theatreSoundBtn.style.display = 'none';
    if (theatreVideoScrubLayer) theatreVideoScrubLayer.style.display = 'none';
    if (theatreInteractiveLayer) theatreInteractiveLayer.style.display = 'flex';

    if (!prod.videoSrc) {
      if (scrollScrubVideo) {
        scrollScrubVideo.pause();
        scrollScrubVideo.removeAttribute('src');
      }
      return;
    }

    if (scrollScrubVideo) {
      scrollScrubVideo.src = prod.videoSrc;
      scrollScrubVideo.poster = prod.image;
      scrollScrubVideo.loop = true;
      scrollScrubVideo.muted = true;
      scrollScrubVideo.load();
    }
  }

  scrollScrubVideo?.addEventListener('loadedmetadata', () => {
    if (scrollScrubVideo.duration && !Number.isNaN(scrollScrubVideo.duration)) {
      hasAvailableScrubVideo = true;
      unboxTrack?.classList.add('video-active-compact');
      if (theatreVideoModeBadge) theatreVideoModeBadge.style.display = 'inline-flex';
      if (theatreSoundBtn) theatreSoundBtn.style.display = 'inline-flex';
      if (theatreVideoScrubLayer) theatreVideoScrubLayer.style.display = 'block';
      if (theatreInteractiveLayer) theatreInteractiveLayer.style.display = 'none';
      scrollScrubVideo.play().catch(() => {});
      isAutoPlaying = true;
      updateAutoPlayUI();
    }
  });

  theatreSoundBtn?.addEventListener('click', () => {
    if (!scrollScrubVideo) return;
    scrollScrubVideo.muted = !scrollScrubVideo.muted;
    if (soundBtnLabel) soundBtnLabel.textContent = scrollScrubVideo.muted ? 'Unmute' : 'Mute';
  });

  function openProductPage(productId) {
    const prod = PRODUCTS[productId] || PRODUCTS.prachin;
    activeProductId = prod.id;

    if (pdpFormBadge) pdpFormBadge.textContent = 'ROLLER BALL PEN • 0.7MM GERMAN REFILL';
    if (pdpTitle) pdpTitle.textContent = prod.title;
    if (pdpSubtitle) pdpSubtitle.textContent = prod.subtitle;
    if (pdpDescription) pdpDescription.textContent = prod.description;
    if (pdpMainImage) {
      pdpMainImage.src = prod.image;
      pdpMainImage.alt = prod.title;
    }
    if (pdpEditionName) pdpEditionName.textContent = prod.id === 'prachin' ? 'PRACHIN NAKASHI' : 'VIRAASAT EDITION';
    if (pdpIncludedText) pdpIncludedText.textContent = prod.included;
    if (pdpHighlightChips) {
      pdpHighlightChips.innerHTML = prod.highlights.map((h) => `<span>${h}</span>`).join('');
    }

    document.querySelectorAll('.edition-swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.switchPdp === prod.id);
    });

    renderGallery(prod);

    // Showcase updates
    if (theatreProductTitle) theatreProductTitle.textContent = prod.title;
    if (packageCoverImage) packageCoverImage.src = prod.image;
    if (trayMottoText) trayMottoText.textContent = prod.motto;
    if (theatreCapShell) theatreCapShell.style.background = prod.capGradient;
    if (theatreBarrelBody) theatreBarrelBody.style.background = prod.barrelGradient;

    configureProductVideo(prod);

    collectionView.style.display = 'none';
    productDetailView.style.display = 'block';
    productDetailView.setAttribute('aria-hidden', 'false');
    toggleDrawer(menuDrawer, menuBackdrop, false);

    // Continuous showcase playback without scrolling
    targetProgress = 0;
    currentProgress = 0;
    isAutoPlaying = true;
    updateAutoPlayUI();
    clearTimeout(autoTimer);
    stepAutoPlay();

    setMediaTab('photo');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showCollectionView(scrollTop = true) {
    isAutoPlaying = false;
    updateAutoPlayUI();
    productDetailView.style.display = 'none';
    productDetailView.setAttribute('aria-hidden', 'true');
    collectionView.style.display = 'block';
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openProductPage(el.dataset.openProduct);
    });
  });

  document.querySelectorAll('[data-switch-pdp]').forEach((btn) => {
    btn.addEventListener('click', () => openProductPage(btn.dataset.switchPdp));
  });

  backToCollectionBtn?.addEventListener('click', () => showCollectionView(true));
  brandHomeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    showCollectionView(true);
  });
  [navHomeLink, navCollectionLink].forEach((link) => {
    link?.addEventListener('click', () => {
      if (productDetailView.style.display !== 'none') {
        showCollectionView(false);
      }
    });
  });

  function setMediaTab(tab) {
    if (tab === 'images') {
      tabPhotoBtn?.classList.remove('active');
      tabImagesBtn?.classList.add('active');
      if (pdpPhotoStage) pdpPhotoStage.style.display = 'none';
      if (pdpImagesStage) pdpImagesStage.style.display = 'flex';
    } else {
      tabImagesBtn?.classList.remove('active');
      tabPhotoBtn?.classList.add('active');
      if (pdpImagesStage) pdpImagesStage.style.display = 'none';
      if (pdpPhotoStage) pdpPhotoStage.style.display = 'block';
    }
  }

  tabPhotoBtn?.addEventListener('click', () => setMediaTab('photo'));
  tabImagesBtn?.addEventListener('click', () => setMediaTab('images'));

  // --------------------------------------------------------------------------
  // 6. Shopping Bag State
  // --------------------------------------------------------------------------
  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCount) cartCount.textContent = totalCount;
    if (drawerBagCount) drawerBagCount.textContent = totalCount;
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      if (cartEmptyState) cartEmptyState.style.display = 'flex';
      if (cartFooter) cartFooter.style.display = 'none';
      cartItemsContainer.innerHTML = '';
      if (cartEmptyState) cartItemsContainer.appendChild(cartEmptyState);
      return;
    }

    if (cartEmptyState) cartEmptyState.style.display = 'none';
    if (cartFooter) cartFooter.style.display = 'block';

    cartItemsContainer.innerHTML = cart
      .map(
        (item, idx) => `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-details">
              <h4>${item.title}</h4>
              <p class="cart-item-meta">0.7mm Blue Ink • ${item.included}</p>
              <div class="cart-item-controls">
                <div class="qty-box">
                  <button type="button" data-qty-delta="-1" data-idx="${idx}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-delta="1" data-idx="${idx}">+</button>
                </div>
                <button type="button" class="remove-item-btn" data-remove-idx="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `
      )
      .join('');

    cartItemsContainer.querySelectorAll('[data-qty-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        cart[idx].qty += Number(btn.dataset.qtyDelta);
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCart();
      });
    });

    cartItemsContainer.querySelectorAll('[data-remove-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart.splice(Number(btn.dataset.removeIdx), 1);
        renderCart();
      });
    });
  }

  pdpAddToBagBtn?.addEventListener('click', () => {
    const prod = PRODUCTS[activeProductId];
    const existing = cart.find((item) => item.id === prod.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: prod.id,
        title: prod.title,
        image: prod.image,
        included: prod.included,
        qty: 1
      });
    }
    renderCart();
    toggleDrawer(cartDrawer, cartBackdrop, true);
  });

  checkoutMockBtn?.addEventListener('click', () => {
    alert('Thank you! Contact Manu InkDrop at +91 89625 61766 (Indore) to confirm your order.');
  });

  // --------------------------------------------------------------------------
  // 7. Continuous Showcase & Video Playback Engine
  // --------------------------------------------------------------------------
  function getTrackScrollProgress() {
    if (!unboxTrack || productDetailView.style.display === 'none') return 0;
    const rect = unboxTrack.getBoundingClientRect();
    const scrollable = unboxTrack.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    return Math.max(0, Math.min(1, -rect.top / scrollable));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function updateAutoPlayUI() {
    if (autoPlayIcon) autoPlayIcon.textContent = isAutoPlaying ? '❚❚' : '▶';
    if (autoPlayLabel) autoPlayLabel.textContent = isAutoPlaying ? 'Pause' : 'Play Showcase';
  }

  function renderTheatreFrame(p) {
    if (hasAvailableScrubVideo && scrollScrubVideo && scrollScrubVideo.duration) {
      p = Math.max(0, Math.min(1, scrollScrubVideo.currentTime / scrollScrubVideo.duration));
    }

    const pct = Math.round(p * 100);
    if (theatreScrubberFill) theatreScrubberFill.style.width = `${pct}%`;

    let phaseIdx = 0;
    if (p >= 0.8) phaseIdx = 4;
    else if (p >= 0.58) phaseIdx = 3;
    else if (p >= 0.38) phaseIdx = 2;
    else if (p >= 0.16) phaseIdx = 1;

    tPhaseBtns.forEach((btn, idx) => btn.classList.toggle('active', idx === phaseIdx));

    const captions = hasAvailableScrubVideo
      ? [
          '01 • Showcase Video — Playing Automatically',
          '02 • Sculpted Heritage Box & Craft Detail',
          '03 • Metal Body & Trim In Motion',
          '04 • 0.7mm German Roller Point',
          '05 • Smooth Blue Liquid Ink'
        ]
      : [
          '01 • Gift Box — Includes Roller Pen, Bookmark & Note Card',
          '02 • Unveiling Heritage Packaging',
          '03 • 32g Round Metal Roller Ball Pen',
          '04 • 0.7mm German Roller Refill & Blue Ink',
          '05 • Smooth Writing With Minimal Pressure'
        ];
    if (theatrePhaseCaption) theatrePhaseCaption.textContent = captions[phaseIdx];

    if (hasAvailableScrubVideo && scrollScrubVideo && scrollScrubVideo.duration) {
      return;
    }

    const coverNorm = Math.min(1, p / 0.28);
    const coverEase = 1 - Math.pow(1 - coverNorm, 3);
    if (packageFrontCover) packageFrontCover.style.transform = `rotateY(${-coverEase * 125}deg)`;
    if (packageSealRibbon) packageSealRibbon.style.opacity = String(Math.max(0, 1 - coverNorm * 3));

    const boxFade = p < 0.35 ? 1 : Math.max(0.18, 1 - (p - 0.35) * 1.4);
    const boxScale = p < 0.35 ? 1 : Math.max(0.75, 1 - (p - 0.35) * 0.35);
    if (unboxPackageFrame) {
      unboxPackageFrame.style.opacity = String(boxFade);
      unboxPackageFrame.style.transform = `scale(${boxScale}) translateY(${p > 0.35 ? (p - 0.35) * 90 : 0}px)`;
    }

    let penOpacity = 0;
    let penScale = 0.65;
    let penY = 30;
    let penRotZ = -90;

    if (p >= 0.14) {
      const emergeNorm = Math.min(1, (p - 0.14) / 0.28);
      const emergeEase = 1 - Math.pow(1 - emergeNorm, 3);
      penOpacity = Math.min(1, emergeNorm * 1.6);
      penScale = 0.65 + emergeEase * 0.42;
      penY = 30 - emergeEase * 65;
      penRotZ = -90 + emergeEase * 90;
    }

    let crownX = 0;
    let capX = 0;
    let nibX = 0;
    let chamberX = 0;
    let barrelX = 0;
    let showCallouts = false;

    if (p >= 0.52 && p < 0.8) {
      const exNorm = (p - 0.52) / 0.26;
      const exCurve = Math.sin(Math.min(1, exNorm) * Math.PI);
      crownX = -exCurve * 56;
      capX = -exCurve * 34;
      nibX = exCurve * 10;
      chamberX = exCurve * 44;
      barrelX = exCurve * 82;
      showCallouts = exCurve > 0.45;
    }

    if (compCrown) compCrown.style.transform = `translateX(${crownX}px)`;
    if (compCap) compCap.style.transform = `translateX(${capX}px)`;
    if (compNib) compNib.style.transform = `translateX(${nibX}px)`;
    if (compChamber) compChamber.style.transform = `translateX(${chamberX}px)`;
    if (compBarrel) compBarrel.style.transform = `translateX(${barrelX}px)`;

    theatreCallouts?.classList.toggle('visible', showCallouts);

    if (p >= 0.8) {
      const writeNorm = (p - 0.8) / 0.2;
      penRotZ = -writeNorm * 24;
      penY = -35 - writeNorm * 45;
      theatreParchment?.classList.add('active');
    } else {
      theatreParchment?.classList.remove('active');
    }

    if (unboxPenShowcase) {
      unboxPenShowcase.style.opacity = String(penOpacity);
      unboxPenShowcase.style.transform = `translateY(${penY}px) scale(${penScale}) rotateZ(${penRotZ}deg)`;
    }
  }

  function animateLoop() {
    if (productDetailView.style.display !== 'none') {
      if (!isAutoPlaying && !hasAvailableScrubVideo) {
        targetProgress = getTrackScrollProgress();
      }
      currentProgress = lerp(currentProgress, targetProgress, 0.14);
      renderTheatreFrame(currentProgress);
    }
    requestAnimationFrame(animateLoop);
  }
  requestAnimationFrame(animateLoop);

  tPhaseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.tphase);
      const phaseProgress = [0.05, 0.26, 0.46, 0.66, 0.9][idx] || 0;
      if (hasAvailableScrubVideo && scrollScrubVideo && scrollScrubVideo.duration) {
        scrollScrubVideo.currentTime = phaseProgress * scrollScrubVideo.duration;
        return;
      }
      targetProgress = phaseProgress;
      currentProgress = phaseProgress;
    });
  });

  function stepAutoPlay() {
    if (!isAutoPlaying || hasAvailableScrubVideo) return;
    targetProgress += 0.0035;
    if (targetProgress > 1) targetProgress = 0;
    autoTimer = setTimeout(stepAutoPlay, 24);
  }

  theatreAutoPlayBtn?.addEventListener('click', () => {
    isAutoPlaying = !isAutoPlaying;
    updateAutoPlayUI();
    clearTimeout(autoTimer);

    if (hasAvailableScrubVideo && scrollScrubVideo) {
      if (isAutoPlaying) scrollScrubVideo.play().catch(() => {});
      else scrollScrubVideo.pause();
      return;
    }

    if (isAutoPlaying) stepAutoPlay();
  });

  // --------------------------------------------------------------------------
  // 8. Subtle Gold & Sapphire Dust Canvas
  // --------------------------------------------------------------------------
  const dustCanvas = document.getElementById('lightDustCanvas');
  if (dustCanvas) {
    const ctx = dustCanvas.getContext('2d');
    const dots = [];

    function resizeDust() {
      dustCanvas.width = dustCanvas.offsetWidth;
      dustCanvas.height = dustCanvas.offsetHeight;
    }
    window.addEventListener('resize', resizeDust);
    resizeDust();

    for (let i = 0; i < 30; i++) {
      dots.push({
        x: Math.random() * 1200,
        y: Math.random() * 800,
        r: Math.random() * 2 + 0.8,
        vy: -Math.random() * 0.35 - 0.12,
        vx: (Math.random() - 0.5) * 0.25,
        gold: Math.random() > 0.3
      });
    }

    function drawDust() {
      if (productDetailView.style.display !== 'none') {
        ctx.clearRect(0, 0, dustCanvas.width, dustCanvas.height);
        dots.forEach((d) => {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < 0) {
            d.y = dustCanvas.height;
            d.x = Math.random() * dustCanvas.width;
          }
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = d.gold ? 'rgba(181, 137, 39, 0.26)' : 'rgba(23, 66, 125, 0.2)';
          ctx.fill();
        });
      }
      requestAnimationFrame(drawDust);
    }
    drawDust();
  }

  // --------------------------------------------------------------------------
  // 9. Newsletter & Scroll-To-Top
  // --------------------------------------------------------------------------
  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterMessage = document.getElementById('newsletterMessage');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (newsletterMessage) {
      newsletterMessage.textContent = 'Thank you for registering! For direct inquiries contact Manu InkDrop at +91 89625 61766.';
      newsletterMessage.style.color = '#17427d';
    }
    newsletterForm.reset();
  });

  document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initial state
  goToSlide(0);
  renderCart();
});
