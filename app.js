/**
 * INKDROP HERITAGE COLLECTION
 * Collection Filter + PDP View + Pinned Static Scroll-to-Unbox & Video Scrub Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Product Catalog Data (Only the 2 InkDrop Editions)
  // --------------------------------------------------------------------------
  const PRODUCTS = {
    prachin: {
      id: 'prachin',
      title: 'PRACHIN NAKASHI EDITION',
      subtitle: 'Antique Filigree Bronze • Sculpted Temple-Arch Box',
      price: 4499,
      image: 'assets/prachin-nakashi.jpg',
      videoSrc: 'assets/prachin-nakashi.mp4',
      motto: 'PRACHIN NAKASHI • TEMPLE ARCH FILIGREE',
      description:
        'Inspired by ancient Indian temple stonework, the Prachin Nakashi Edition wraps a solid brass chassis in intricate antique bronze filigree. Presented in a sculpted sandstone-arch keepsake box.',
      specs: [
        '<strong>Finish:</strong> Hand-etched antique copper-bronze filigree over obsidian resin',
        '<strong>Weight:</strong> 42.8g golden-ratio balanced brass body',
        '<strong>Nib & Feed:</strong> 18K gold-plated German point with sapphire-blue ink converter',
        '<strong>Box:</strong> Sculpted sandstone-cream temple-arch presentation case'
      ],
      capGradient: 'linear-gradient(180deg, #9f673b 0%, #3d2111 45%, #7d4a26 100%)',
      barrelGradient: 'linear-gradient(180deg, #a86f42 0%, #3d2111 48%, #83502b 100%)'
    },
    viraasat: {
      id: 'viraasat',
      title: 'VIRAASAT EDITION',
      subtitle: 'Heritage Rosewood & Gold • Classical Collector Box',
      price: 3999,
      image: 'assets/viraasat.jpg',
      videoSrc: '',
      motto: 'VIRAASAT • WHERE TRADITION WRITES TIMELESS TALES',
      description:
        'A tribute to India’s eternal heritage. The Viraasat Edition pairs a warm rosewood-toned silhouette with crisp gold trim and a classical collector keepsake box.',
      specs: [
        '<strong>Finish:</strong> Deep heritage rosewood lacquer with 24K gold-plated accents',
        '<strong>Weight:</strong> 40.5g balanced ergonomic silhouette',
        '<strong>Nib & Feed:</strong> 18K gold-plated precision point with royal sapphire ink flow',
        '<strong>Box:</strong> Ivory-blush collector keepsake box with heritage artwork'
      ],
      capGradient: 'linear-gradient(180deg, #6e3d26 0%, #2f170c 50%, #572e1b 100%)',
      barrelGradient: 'linear-gradient(180deg, #754229 0%, #33190d 50%, #5e321d 100%)'
    }
  };

  let activeProductId = 'prachin';
  let selectedNib = 'MEDIUM (0.7MM)';
  let cart = [];

  // --------------------------------------------------------------------------
  // 2. DOM Elements
  // --------------------------------------------------------------------------
  const collectionView = document.getElementById('collectionView');
  const productDetailView = document.getElementById('productDetailView');
  const brandHomeBtn = document.getElementById('brandHomeBtn');
  const navCollectionLink = document.getElementById('navCollectionLink');
  const backToCollectionBtn = document.getElementById('backToCollectionBtn');

  // Drawers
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
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutMockBtn = document.getElementById('checkoutMockBtn');

  // Collection Filters & Sort
  const mobileFilterToggle = document.getElementById('mobileFilterToggle');
  const filterSidebar = document.getElementById('filterSidebar');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const sortSelect = document.getElementById('sortSelect');
  const searchInput = document.getElementById('searchInput');
  const productsGrid = document.getElementById('productsGrid');
  const productCountLabel = document.getElementById('productCountLabel');
  const collectionBannerVideo = document.getElementById('collectionBannerVideo');

  // PDP Elements
  const pdpTitle = document.getElementById('pdpTitle');
  const pdpSubtitle = document.getElementById('pdpSubtitle');
  const pdpPrice = document.getElementById('pdpPrice');
  const pdpDescription = document.getElementById('pdpDescription');
  const pdpMainImage = document.getElementById('pdpMainImage');
  const pdpEditionName = document.getElementById('pdpEditionName');
  const pdpSpecList = document.getElementById('pdpSpecList');
  const selectedNibLabel = document.getElementById('selectedNibLabel');
  const giftSleeveToggle = document.getElementById('giftSleeveToggle');
  const pdpAddToBagBtn = document.getElementById('pdpAddToBagBtn');

  // Media Tabs & Video
  const tabPhotoBtn = document.getElementById('tabPhotoBtn');
  const tabVideoBtn = document.getElementById('tabVideoBtn');
  const pdpPhotoStage = document.getElementById('pdpPhotoStage');
  const pdpVideoStage = document.getElementById('pdpVideoStage');
  const pdpProductVideo = document.getElementById('pdpProductVideo');
  const videoHelperBox = document.getElementById('videoHelperBox');
  const localVideoInput = document.getElementById('localVideoInput');

  // Pinned Scroll-Unboxing Theatre Elements
  const unboxTrack = document.getElementById('pdpUnboxingTrack');
  const theatreProductTitle = document.getElementById('theatreProductTitle');
  const theatreVideoModeBadge = document.getElementById('theatreVideoModeBadge');
  const theatreVideoScrubLayer = document.getElementById('theatreVideoScrubLayer');
  const scrollScrubVideo = document.getElementById('scrollScrubVideo');
  const theatreInteractiveLayer = document.getElementById('theatreInteractiveLayer');
  const theatreAutoPlayBtn = document.getElementById('theatreAutoPlayBtn');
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
  // 3. Drawers (Menu & Bag)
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

  // --------------------------------------------------------------------------
  // 4. Collection Filters, Accordions & Sorting
  // --------------------------------------------------------------------------
  document.querySelectorAll('.filter-accordion-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.filter-group');
      group.classList.toggle('open');
      const icon = btn.querySelector('.acc-icon');
      if (icon) icon.textContent = group.classList.contains('open') ? '−' : '+';
    });
  });

  mobileFilterToggle?.addEventListener('click', () => {
    filterSidebar?.classList.toggle('mobile-open');
  });

  function applyCollectionFilters() {
    if (!productsGrid) return;
    const checkedEditions = Array.from(document.querySelectorAll('input[name="edition"]:checked')).map((el) => el.value);
    const checkedFinishes = Array.from(document.querySelectorAll('input[name="finish"]:checked')).map((el) => el.value);
    const query = (searchInput?.value || '').trim().toLowerCase();

    const cards = Array.from(productsGrid.querySelectorAll('.collection-card'));
    let visibleCount = 0;

    cards.forEach((card) => {
      const prodKey = card.dataset.product;
      const finish = card.dataset.finish;
      const text = card.textContent.toLowerCase();

      const matchesEdition = checkedEditions.includes(prodKey);
      const matchesFinish = checkedFinishes.includes(finish);
      const matchesQuery = !query || text.includes(query);

      const show = matchesEdition && matchesFinish && matchesQuery;
      card.style.display = show ? 'flex' : 'none';
      if (show) visibleCount += 1;
    });

    if (productCountLabel) {
      productCountLabel.textContent = `${visibleCount} ${visibleCount === 1 ? 'Product' : 'Products'}`;
    }
  }

  document.querySelectorAll('.filter-checkbox input').forEach((cb) => {
    cb.addEventListener('change', applyCollectionFilters);
  });

  searchInput?.addEventListener('input', () => {
    if (productDetailView.style.display !== 'none') {
      showCollectionView(false);
    }
    applyCollectionFilters();
  });

  clearFiltersBtn?.addEventListener('click', () => {
    document.querySelectorAll('.filter-checkbox input:not([disabled])').forEach((cb) => {
      cb.checked = true;
    });
    if (searchInput) searchInput.value = '';
    applyCollectionFilters();
  });

  sortSelect?.addEventListener('change', () => {
    const mode = sortSelect.value;
    const cards = Array.from(productsGrid.querySelectorAll('.collection-card'));
    cards.sort((a, b) => {
      const pa = Number(a.dataset.price);
      const pb = Number(b.dataset.price);
      if (mode === 'price-asc') return pa - pb;
      if (mode === 'price-desc') return pb - pa;
      return a.dataset.product === 'prachin' ? -1 : 1;
    });
    cards.forEach((c) => productsGrid.appendChild(c));
  });

  // Hide collection banner <video> cleanly if prachin-nakashi.mp4 is not yet in assets/
  if (collectionBannerVideo) {
    collectionBannerVideo.addEventListener('error', () => {
      collectionBannerVideo.style.display = 'none';
    });
    const sourceEl = collectionBannerVideo.querySelector('source');
    sourceEl?.addEventListener('error', () => {
      collectionBannerVideo.style.display = 'none';
    });
  }

  // --------------------------------------------------------------------------
  // 5. View Routing (Collection <-> Product Detail + Scroll Unboxing)
  // --------------------------------------------------------------------------
  let hasAvailableScrubVideo = false;
  let customVideoBlobUrl = null;

  function formatINR(num) {
    return '₹' + Number(num).toLocaleString('en-IN');
  }

  function updateAddToBagLabel() {
    const prod = PRODUCTS[activeProductId];
    const extra = giftSleeveToggle?.checked ? 499 : 0;
    if (pdpAddToBagBtn) {
      pdpAddToBagBtn.textContent = `ADD TO BAG — ${formatINR(prod.price + extra)}`;
    }
  }

  function configureProductVideo(prod) {
    hasAvailableScrubVideo = false;
    if (theatreVideoModeBadge) theatreVideoModeBadge.style.display = 'none';
    if (theatreVideoScrubLayer) theatreVideoScrubLayer.style.display = 'none';
    if (theatreInteractiveLayer) theatreInteractiveLayer.style.display = 'flex';

    const targetVideoSrc = customVideoBlobUrl && prod.id === 'prachin' ? customVideoBlobUrl : prod.videoSrc;

    if (!targetVideoSrc) {
      if (pdpProductVideo) {
        pdpProductVideo.removeAttribute('src');
        pdpProductVideo.poster = prod.image;
      }
      if (videoHelperBox) videoHelperBox.style.display = 'block';
      return;
    }

    if (pdpProductVideo) {
      pdpProductVideo.src = targetVideoSrc;
      pdpProductVideo.poster = prod.image;
    }
    if (scrollScrubVideo) {
      scrollScrubVideo.src = targetVideoSrc;
      scrollScrubVideo.poster = prod.image;
      scrollScrubVideo.load();
    }
  }

  // Detect if assets/prachin-nakashi.mp4 (or local blob) loads successfully
  scrollScrubVideo?.addEventListener('loadedmetadata', () => {
    if (scrollScrubVideo.duration && !Number.isNaN(scrollScrubVideo.duration)) {
      hasAvailableScrubVideo = true;
      if (theatreVideoModeBadge) theatreVideoModeBadge.style.display = 'inline-flex';
      if (theatreVideoScrubLayer) theatreVideoScrubLayer.style.display = 'block';
      if (theatreInteractiveLayer) theatreInteractiveLayer.style.display = 'none';
    }
  });

  pdpProductVideo?.addEventListener('loadeddata', () => {
    if (videoHelperBox) videoHelperBox.style.display = 'none';
  });

  pdpProductVideo?.addEventListener('error', () => {
    if (videoHelperBox) videoHelperBox.style.display = 'block';
  });

  // Let user test their >20MB local MP4 video file directly in browser!
  localVideoInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoBlobUrl) URL.revokeObjectURL(customVideoBlobUrl);
    customVideoBlobUrl = URL.createObjectURL(file);

    if (pdpProductVideo) {
      pdpProductVideo.src = customVideoBlobUrl;
      pdpProductVideo.play().catch(() => {});
    }
    if (scrollScrubVideo) {
      scrollScrubVideo.src = customVideoBlobUrl;
      scrollScrubVideo.load();
    }
    if (videoHelperBox) videoHelperBox.style.display = 'none';
  });

  function openProductPage(productId, scrollToTheatre = false) {
    const prod = PRODUCTS[productId] || PRODUCTS.prachin;
    activeProductId = prod.id;

    // Populate PDP content
    if (pdpTitle) pdpTitle.textContent = prod.title;
    if (pdpSubtitle) pdpSubtitle.textContent = prod.subtitle;
    if (pdpPrice) pdpPrice.textContent = formatINR(prod.price);
    if (pdpDescription) pdpDescription.textContent = prod.description;
    if (pdpMainImage) {
      pdpMainImage.src = prod.image;
      pdpMainImage.alt = prod.title;
    }
    if (pdpEditionName) pdpEditionName.textContent = prod.id === 'prachin' ? 'PRACHIN NAKASHI' : 'VIRAASAT EDITION';
    if (pdpSpecList) {
      pdpSpecList.innerHTML = prod.specs.map((item) => `<li>${item}</li>`).join('');
    }

    // Update edition swatches
    document.querySelectorAll('.edition-swatch').forEach((sw) => {
      sw.classList.toggle('active', sw.dataset.switchPdp === prod.id);
    });

    // Update Scroll-Unboxing Theatre assets & finishes
    if (theatreProductTitle) theatreProductTitle.textContent = prod.title;
    if (packageCoverImage) packageCoverImage.src = prod.image;
    if (trayMottoText) trayMottoText.textContent = prod.motto;
    if (theatreCapShell) theatreCapShell.style.background = prod.capGradient;
    if (theatreBarrelBody) theatreBarrelBody.style.background = prod.barrelGradient;

    configureProductVideo(prod);
    updateAddToBagLabel();

    // Switch active view
    collectionView.style.display = 'none';
    productDetailView.style.display = 'block';
    productDetailView.setAttribute('aria-hidden', 'false');
    toggleDrawer(menuDrawer, menuBackdrop, false);

    // Default back to photo tab unless switching video
    setMediaTab('photo');

    if (scrollToTheatre && unboxTrack) {
      unboxTrack.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function showCollectionView(scrollTop = true) {
    isAutoPlaying = false;
    updateAutoPlayUI();
    productDetailView.style.display = 'none';
    productDetailView.setAttribute('aria-hidden', 'true');
    collectionView.style.display = 'block';
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Click triggers for opening a product
  document.querySelectorAll('[data-open-product]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openProductPage(el.dataset.openProduct);
    });
  });

  document.querySelectorAll('[data-switch-pdp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProductPage(btn.dataset.switchPdp);
    });
  });

  backToCollectionBtn?.addEventListener('click', () => showCollectionView(true));
  brandHomeBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    showCollectionView(true);
  });
  navCollectionLink?.addEventListener('click', () => {
    if (productDetailView.style.display !== 'none') {
      showCollectionView(false);
    }
  });

  // Media Tabs (Studio Photo vs Video Showcase)
  function setMediaTab(tab) {
    if (tab === 'video') {
      tabPhotoBtn?.classList.remove('active');
      tabVideoBtn?.classList.add('active');
      if (pdpPhotoStage) pdpPhotoStage.style.display = 'none';
      if (pdpVideoStage) pdpVideoStage.style.display = 'flex';
    } else {
      tabVideoBtn?.classList.remove('active');
      tabPhotoBtn?.classList.add('active');
      if (pdpVideoStage) pdpVideoStage.style.display = 'none';
      if (pdpPhotoStage) pdpPhotoStage.style.display = 'block';
    }
  }

  tabPhotoBtn?.addEventListener('click', () => setMediaTab('photo'));
  tabVideoBtn?.addEventListener('click', () => setMediaTab('video'));

  // Nib selection & PDP Accordions
  document.querySelectorAll('.nib-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.nib-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedNib = chip.dataset.nib;
      if (selectedNibLabel) selectedNibLabel.textContent = selectedNib;
    });
  });

  giftSleeveToggle?.addEventListener('change', updateAddToBagLabel);

  document.querySelectorAll('.pdp-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.pdp-acc-item');
      item.classList.toggle('open');
      const sym = btn.querySelector('.acc-symbol');
      if (sym) sym.textContent = item.classList.contains('open') ? '−' : '+';
    });
  });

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

    let subtotal = 0;
    cartItemsContainer.innerHTML = cart
      .map((item, idx) => {
        subtotal += item.unitPrice * item.qty;
        return `
          <div class="cart-item">
            <img src="${item.image}" alt="${item.title}">
            <div class="cart-item-details">
              <h4>${item.title}</h4>
              <p class="cart-item-meta">${item.nib}${item.giftWrap ? ' + Wax Seal Sleeve' : ''}</p>
              <div class="cart-item-controls">
                <div class="qty-box">
                  <button type="button" data-qty-delta="-1" data-idx="${idx}">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-delta="1" data-idx="${idx}">+</button>
                </div>
                <strong>${formatINR(item.unitPrice * item.qty)}</strong>
                <button type="button" class="remove-item-btn" data-remove-idx="${idx}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    if (cartSubtotal) cartSubtotal.textContent = formatINR(subtotal);

    cartItemsContainer.querySelectorAll('[data-qty-delta]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        const delta = Number(btn.dataset.qtyDelta);
        cart[idx].qty += delta;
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
    const giftWrap = Boolean(giftSleeveToggle?.checked);
    const unitPrice = prod.price + (giftWrap ? 499 : 0);

    const existing = cart.find((item) => item.id === prod.id && item.nib === selectedNib && item.giftWrap === giftWrap);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: prod.id,
        title: prod.title,
        image: prod.image,
        nib: selectedNib,
        giftWrap,
        unitPrice,
        qty: 1
      });
    }

    renderCart();
    toggleDrawer(cartDrawer, cartBackdrop, true);
  });

  checkoutMockBtn?.addEventListener('click', () => {
    alert('Thank you! This layout prototype reserves your InkDrop collector allocation.');
  });

  // --------------------------------------------------------------------------
  // 7. Pinned Static Scroll-to-Unbox & Video Scrubbing Engine
  // --------------------------------------------------------------------------
  let targetProgress = 0;
  let currentProgress = 0;
  let isAutoPlaying = false;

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
    if (autoPlayIcon) autoPlayIcon.textContent = isAutoPlaying ? '⏸' : '▶';
    if (autoPlayLabel) autoPlayLabel.textContent = isAutoPlaying ? 'Pause' : 'Auto Unbox';
  }

  function renderTheatreFrame(p) {
    const pct = Math.round(p * 100);
    if (theatreScrubberFill) theatreScrubberFill.style.width = `${pct}%`;

    // Active phase determination
    let phaseIdx = 0;
    if (p >= 0.8) phaseIdx = 4;
    else if (p >= 0.58) phaseIdx = 3;
    else if (p >= 0.38) phaseIdx = 2;
    else if (p >= 0.16) phaseIdx = 1;

    tPhaseBtns.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === phaseIdx);
    });

    const captions = [
      '01 • Keepsake Box Sealed — Scroll down to unbox',
      '02 • Unveiling Heritage Packaging & Tray',
      '03 • Pen Emerges & Showcases Balance',
      '04 • Deconstructed Precision Engineering',
      '05 • Ready for Effortless Calligraphy'
    ];
    if (theatrePhaseCaption) theatrePhaseCaption.textContent = captions[phaseIdx];

    // If real MP4 video is loaded (assets/prachin-nakashi.mp4 or local preview), scrub it directly!
    if (hasAvailableScrubVideo && scrollScrubVideo && scrollScrubVideo.duration) {
      const targetTime = p * scrollScrubVideo.duration;
      if (Math.abs(scrollScrubVideo.currentTime - targetTime) > 0.04) {
        scrollScrubVideo.currentTime = targetTime;
      }
      return;
    }

    // Mode B: Interactive Light-Theme Packaging + Pen Anatomy Showcase
    // 1. Front cover swings open (0 -> 0.30)
    const coverNorm = Math.min(1, p / 0.28);
    const coverEase = 1 - Math.pow(1 - coverNorm, 3);
    if (packageFrontCover) {
      packageFrontCover.style.transform = `rotateY(${-coverEase * 125}deg)`;
    }
    if (packageSealRibbon) {
      packageSealRibbon.style.opacity = String(Math.max(0, 1 - coverNorm * 3));
    }

    // Box frame recedes gently after pen emerges
    const boxFade = p < 0.35 ? 1 : Math.max(0.18, 1 - (p - 0.35) * 1.4);
    const boxScale = p < 0.35 ? 1 : Math.max(0.75, 1 - (p - 0.35) * 0.35);
    if (unboxPackageFrame) {
      unboxPackageFrame.style.opacity = String(boxFade);
      unboxPackageFrame.style.transform = `scale(${boxScale}) translateY(${p > 0.35 ? (p - 0.35) * 90 : 0}px)`;
    }

    // 2. Pen emerges from box and rotates horizontal into showcase (0.18 -> 0.52)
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

    // 3. Exploded Anatomy Separation (0.52 -> 0.80)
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

    // 4. Phase 5: Writing angle + Parchment flourish (0.80 -> 1.0)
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
      if (!isAutoPlaying) {
        targetProgress = getTrackScrollProgress();
      }
      currentProgress = lerp(currentProgress, targetProgress, 0.14);
      renderTheatreFrame(currentProgress);
    }
    requestAnimationFrame(animateLoop);
  }
  requestAnimationFrame(animateLoop);

  // Jump to phase buttons
  tPhaseBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      isAutoPlaying = false;
      updateAutoPlayUI();
      const idx = Number(btn.dataset.tphase);
      const phaseProgress = [0.05, 0.26, 0.46, 0.66, 0.9][idx] || 0;
      const trackTop = unboxTrack.offsetTop;
      const scrollable = unboxTrack.offsetHeight - window.innerHeight;
      window.scrollTo({
        top: trackTop + phaseProgress * scrollable,
        behavior: 'smooth'
      });
    });
  });

  // Auto Play Tour
  let autoTimer = null;
  function stepAutoPlay() {
    if (!isAutoPlaying) return;
    targetProgress += 0.004;
    if (targetProgress > 1) targetProgress = 0;
    autoTimer = setTimeout(stepAutoPlay, 24);
  }

  theatreAutoPlayBtn?.addEventListener('click', () => {
    isAutoPlaying = !isAutoPlaying;
    updateAutoPlayUI();
    clearTimeout(autoTimer);
    if (isAutoPlaying) stepAutoPlay();
  });

  // --------------------------------------------------------------------------
  // 8. Subtle Gold & Sapphire Dust Canvas (Light Theme)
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

    for (let i = 0; i < 32; i++) {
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
          ctx.fillStyle = d.gold ? 'rgba(184, 140, 40, 0.28)' : 'rgba(23, 66, 125, 0.22)';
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
      newsletterMessage.textContent = 'Thank you for joining the InkDrop Private Archive.';
      newsletterMessage.style.color = '#17427d';
    }
    newsletterForm.reset();
  });

  document.getElementById('scrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Initial render
  applyCollectionFilters();
  renderCart();
});
