(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const rupiah = value => `Rp ${new Intl.NumberFormat('id-ID').format(Math.round(Number(value) || 0))}`;
  const numberOnly = value => Number(String(value || '').replace(/[^0-9]/g, '')) || 0;
  const todayISO = () => new Date().toISOString().slice(0, 10);
  const addDaysISO = days => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const lsGet = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  };
  const lsSet = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const defaultFilters = () => ({ q: '', brand: '', location: '', trans: '', type: '', dealerType: '', minPrice: '', maxPrice: '', minYear: '', maxKm: '', maxMonthly: '', maxTdp: '', certified: false });

  const cars = [
    { id: 'sigra-2024', brand: 'Toyota', model: 'Sigra G 1.0 A/T', title: 'Toyota Sigra G 1.0 A/T 2024', type: 'MPV', year: 2024, price: 150000000, loanPrice: 142000000, location: 'Bandung, Jawa Barat', km: 14390, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Ganjil', stnk: 'September 2026', dealer: 'Handys Auto', dealerType: 'Garasi Dealer', image: 'assets/img/cars/toyota-sigra-white.jpg', certified: true, topDealer: true, seats: 7, engine: '1.0L', tdp: 62947368, monthly: 4350000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 94 },
    { id: 'agya-2023', brand: 'Toyota', model: 'Agya G A/T', title: 'Toyota Agya G A/T 2023', type: 'City Car', year: 2023, price: 139000000, loanPrice: 132000000, location: 'Jakarta Selatan', km: 21500, trans: 'Automatic', fuel: 'Bensin', color: 'Silver', plate: 'Genap', stnk: 'Agustus 2026', dealer: 'AutoHigh', dealerType: 'Garasi Simasfin', image: 'assets/img/cars/toyota-agya-white.jpg', certified: true, topDealer: true, seats: 5, engine: '1.2L', tdp: 52000000, monthly: 3980000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 91 },
    { id: 'brio-2022', brand: 'Honda', model: 'Brio E CVT', title: 'Honda Brio E CVT 2022', type: 'Hatchback', year: 2022, price: 166000000, loanPrice: 158000000, location: 'Tangerang Selatan', km: 33000, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Ganjil', stnk: 'Juli 2026', dealer: 'Sinar Motor', dealerType: 'Garasi Dealer', image: 'assets/img/cars/honda-brio-white.jpg', certified: true, topDealer: false, seats: 5, engine: '1.2L', tdp: 58000000, monthly: 4620000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 90 },
    { id: 'ayla-2023', brand: 'Daihatsu', model: 'Ayla R A/T', title: 'Daihatsu Ayla R A/T 2023', type: 'City Car', year: 2023, price: 132000000, loanPrice: 126000000, location: 'Bekasi', km: 18900, trans: 'Automatic', fuel: 'Bensin', color: 'Merah', plate: 'Genap', stnk: 'Juni 2026', dealer: 'Nusantara Mobil', dealerType: 'Garasi Dealer', image: 'assets/img/cars/daihatsu-ayla-white.jpg', certified: false, topDealer: false, seats: 5, engine: '1.2L', tdp: 47000000, monthly: 3540000, tenor: 48, warranty: 'Dealer warranty', score: 87 },
    { id: 'ertiga-2021', brand: 'Suzuki', model: 'Ertiga GX A/T', title: 'Suzuki Ertiga GX A/T 2021', type: 'MPV', year: 2021, price: 178000000, loanPrice: 170000000, location: 'Depok', km: 52000, trans: 'Automatic', fuel: 'Bensin', color: 'Abu-abu', plate: 'Ganjil', stnk: 'Oktober 2025', dealer: 'AutoHigh', dealerType: 'Garasi Simasfin', image: 'assets/img/cars/suzuki-ertiga-white.jpg', certified: true, topDealer: true, seats: 7, engine: '1.5L', tdp: 66000000, monthly: 5050000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 89 },
    { id: 'xpander-2020', brand: 'Mitsubishi', model: 'Xpander Ultimate A/T', title: 'Mitsubishi Xpander Ultimate A/T 2020', type: 'MPV', year: 2020, price: 205000000, loanPrice: 195000000, location: 'Jakarta Timur', km: 61000, trans: 'Automatic', fuel: 'Bensin', color: 'Hitam', plate: 'Genap', stnk: 'Desember 2025', dealer: 'Handys Auto', dealerType: 'Garasi Dealer', image: 'assets/img/cars/mitsubishi-xpander-white.jpg', certified: true, topDealer: true, seats: 7, engine: '1.5L', tdp: 73000000, monthly: 5750000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 88 },
    { id: 'avanza-2022', brand: 'Toyota', model: 'Avanza G CVT', title: 'Toyota Avanza G CVT 2022', type: 'MPV', year: 2022, price: 208000000, loanPrice: 198000000, location: 'Bogor', km: 42000, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Ganjil', stnk: 'Maret 2026', dealer: 'AutoHigh', dealerType: 'Garasi Dealer', image: 'assets/img/cars/toyota-avanza-white.jpg', certified: true, topDealer: false, seats: 7, engine: '1.5L', tdp: 76000000, monthly: 5850000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 92 },
    { id: 'mobilio-2019', brand: 'Honda', model: 'Mobilio RS CVT', title: 'Honda Mobilio RS CVT 2019', type: 'MPV', year: 2019, price: 168000000, loanPrice: 160000000, location: 'Jakarta Barat', km: 72000, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Genap', stnk: 'Mei 2025', dealer: 'Sinar Motor', dealerType: 'Garasi Dealer', image: 'assets/img/cars/honda-mobilio-white.jpg', certified: false, topDealer: false, seats: 7, engine: '1.5L', tdp: 61000000, monthly: 4750000, tenor: 48, warranty: 'Dealer warranty', score: 84 }
  ];

  const dealers = [
    { name: 'AutoHigh', location: 'Pancoran, Jakarta Selatan', phone: '0821-3928-1283', img: 'assets/img/dealers/dealer-auto-high.png', units: 42, rating: 4.9 },
    { name: 'Handys Auto', location: 'Pondok Labu, Jakarta Selatan', phone: '0813-2213-2312', img: 'assets/img/dealers/dealer-handy-auto.png', units: 27, rating: 4.8 },
    { name: 'Sinar Motor', location: 'BSD, Tangerang Selatan', phone: '0878-8800-4120', img: 'assets/img/dealers/dealer-sinar-motor.png', units: 31, rating: 4.7 },
    { name: 'Nusantara Mobil', location: 'Bekasi Barat', phone: '0812-7700-5510', img: 'assets/img/dealers/dealer-nusantara.png', units: 18, rating: 4.6 }
  ];

  const articles = [
    { title: 'Checklist Membeli Mobil Bekas Agar Tidak Salah Pilih', date: '25 Apr 2026', img: 'assets/img/articles/article-city-car.jpg', desc: 'Pahami kondisi bodi, mesin, dokumen, riwayat servis, dan estimasi cicilan sebelum membeli.' },
    { title: 'Cara Menghitung TDP dan Angsuran Mobil Bekas', date: '18 Apr 2026', img: 'assets/img/articles/article-finance.jpg', desc: 'Simulasi kredit membantu kamu menyesuaikan cicilan dengan budget bulanan.' },
    { title: 'Kenapa Test Drive Penting Sebelum Ajukan Kredit?', date: '12 Apr 2026', img: 'assets/img/articles/article-inspection.jpg', desc: 'Test drive membantu memastikan kenyamanan, transmisi, kaki-kaki, dan kondisi kendaraan.' }
  ];

  const appState = {
    route: 'home',
    detailId: 'sigra-2024',
    dealerName: 'AutoHigh',
    accountTab: 'profile',
    galleryIndex: 0,
    catalogView: 'grid',
    appStep: 1,
    selectedSchedule: null,
    user: lsGet('garasi_v4_user', { loggedIn: false, name: 'Timothy Apriandy Putra', email: 'timothy.apriandy@gmail.com', phone: '08123098231232', emailVerified: false, phoneVerified: true }),
    favorites: lsGet('garasi_v4_favorites', []),
    compare: lsGet('garasi_v4_compare', []),
    schedules: lsGet('garasi_v4_schedules', []),
    submissions: lsGet('garasi_v4_submissions', []),
    filters: lsGet('garasi_v4_filters', defaultFilters()),
    sort: lsGet('garasi_v4_sort', 'recommended'),
    finance: lsGet('garasi_v4_finance', { tdp: 62947368, tenor: 48, insurance: 'TLO' }),
    application: lsGet('garasi_v4_application', { name: '', phone: '', email: '', agreed: false })
  };

  const galleryImages = [
    'assets/img/cars/detail-1.jpg',
    'assets/img/cars/detail-2.jpg',
    'assets/img/cars/detail-3.jpg',
    'assets/img/cars/detail-4.jpg',
    'assets/img/cars/detail-5.jpg'
  ];

  function saveState() {
    lsSet('garasi_v4_user', appState.user);
    lsSet('garasi_v4_favorites', appState.favorites);
    lsSet('garasi_v4_compare', appState.compare);
    lsSet('garasi_v4_schedules', appState.schedules);
    lsSet('garasi_v4_submissions', appState.submissions);
    lsSet('garasi_v4_filters', appState.filters);
    lsSet('garasi_v4_sort', appState.sort);
    lsSet('garasi_v4_finance', appState.finance);
    lsSet('garasi_v4_application', appState.application);
  }

  function currentCar() {
    return cars.find(car => car.id === appState.detailId) || cars[0];
  }

  function init() {
    setupGlobalEvents();
    routeFromHash();
    renderApp();
    window.addEventListener('hashchange', () => {
      routeFromHash();
      renderApp();
    });
    window.addEventListener('scroll', () => {
      $('#siteHeader').classList.toggle('is-scrolled', window.scrollY > 10);
      $('#backToTop').classList.toggle('hidden', window.scrollY < 500);
    }, { passive: true });
  }

  function setupGlobalEvents() {
    $('#mobileMenu').addEventListener('click', () => $('#navWrapper').classList.toggle('is-open'));
    $('#profileButton').addEventListener('click', event => {
      event.stopPropagation();
      const menu = $('#profileMenu');
      menu.classList.toggle('is-open');
      $('#profileButton').setAttribute('aria-expanded', menu.classList.contains('is-open'));
    });
    $('#openFavorite').addEventListener('click', () => {
      appState.accountTab = 'favorites';
      if (!appState.user.loggedIn) return openAuthModal('login', 'Silakan masuk untuk melihat dan mengelola mobil favorit.', () => navigate('account'));
      navigate('account');
    });
    $('#logoutButton').addEventListener('click', () => {
      appState.user.loggedIn = false;
      saveState();
      $('#profileMenu').classList.remove('is-open');
      toast('Kamu berhasil keluar dari akun GARASI.', 'success');
      navigate('home');
    });
    $('#searchForm').addEventListener('submit', event => {
      event.preventDefault();
      const q = $('#searchInput').value.trim();
      resetCatalogState();
      appState.filters.q = q;
      saveState();
      navigate('catalog');
    });
    $('#backToTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    document.addEventListener('click', event => {
      const nav = event.target.closest('[data-nav]');
      const auth = event.target.closest('[data-auth]');
      const scroll = event.target.closest('[data-scroll-target]');
      const dealer = event.target.closest('[data-dealer]');
      const close = event.target.closest('[data-close-modal]');

      if (nav) {
        event.preventDefault();
        if (nav.dataset.accountTab) appState.accountTab = nav.dataset.accountTab;
        if (nav.dataset.nav === 'account' && !appState.user.loggedIn) {
          return openAuthModal('login', 'Silakan masuk terlebih dahulu untuk membuka menu Akun Saya.', () => navigate('account'));
        }
        if (nav.dataset.nav === 'catalog' && appState.route !== 'catalog') {
          resetCatalogState();
        }
        if (nav.dataset.preset === 'new') {
          appState.filters.minYear = '2023';
          appState.filters.certified = true;
          saveState();
        }
        navigate(nav.dataset.nav);
      }

      if (dealer) {
        event.preventDefault();
        openDealerDashboard(dealer.dataset.dealer);
      }

      if (auth) {
        event.preventDefault();
        openAuthModal(auth.dataset.auth);
      }

      if (scroll) {
        event.preventDefault();
        navigate('home', false);
        setTimeout(() => document.getElementById(scroll.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      }

      if (close) closeModal();

      if (!event.target.closest('#profileMenu') && !event.target.closest('#profileButton')) {
        $('#profileMenu').classList.remove('is-open');
        $('#profileButton').setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !$('#modalLayer').classList.contains('hidden')) closeModal();
    });
  }

  function routeFromHash() {
    const route = (location.hash || '#home').replace('#', '');
    const allowed = ['home', 'catalog', 'detail', 'testdrive', 'application', 'dealer', 'compare', 'account'];
    appState.route = allowed.includes(route) ? route : 'home';
    if (appState.route === 'account' && !appState.user.loggedIn) {
      appState.route = 'home';
      setTimeout(() => openAuthModal('login', 'Silakan masuk terlebih dahulu untuk membuka menu Akun Saya.', () => navigate('account')), 80);
    }
  }

  function navigate(route, scrollTop = true) {
    appState.route = route;
    if (location.hash !== `#${route}`) history.pushState(null, '', `#${route}`);
    if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
    $('#navWrapper').classList.remove('is-open');
    renderApp();
  }

  function renderApp() {
    renderHeader();
    $$('.view').forEach(view => view.classList.toggle('is-active', view.dataset.view === appState.route));
    const renderMap = { home: renderHome, catalog: renderCatalog, detail: renderDetail, testdrive: renderTestDrive, application: renderApplication, dealer: renderDealer, compare: renderCompare, account: renderAccount };
    renderMap[appState.route]?.();
    renderCompareDock();
    $('#mainContent').focus({ preventScroll: true });
  }

  function renderHeader() {
    $('#guestActions').classList.toggle('hidden', appState.user.loggedIn);
    $('#profileButton').classList.toggle('hidden', !appState.user.loggedIn);
    $('#openFavorite').classList.toggle('is-active', appState.favorites.length > 0);
    $('#searchInput').value = appState.filters.q || '';
    $$('.main-nav a').forEach(link => link.classList.toggle('is-active', link.dataset.nav === appState.route));
    $('#profileMenu .profile-menu__head strong').textContent = appState.user.name;
    $('#profileMenu .profile-menu__head small').textContent = appState.user.email;
  }

  function filteredCars() {
    const f = appState.filters || {};
    let list = cars.filter(car => {
      const q = String(f.q || '').toLowerCase();
      const matchesQuery = !q || [car.title, car.brand, car.model, car.location, car.dealer, car.type].join(' ').toLowerCase().includes(q);
      const minPrice = numberOnly(f.minPrice);
      const maxPrice = numberOnly(f.maxPrice);
      const maxKm = numberOnly(f.maxKm);
      const maxMonthly = numberOnly(f.maxMonthly);
      const maxTdp = numberOnly(f.maxTdp);
      const monthly = calcMonthly(car, minTdp(car), 48);
      return matchesQuery &&
        (!f.brand || car.brand === f.brand) &&
        (!f.location || car.location.toLowerCase().includes(String(f.location).toLowerCase())) &&
        (!f.trans || car.trans === f.trans) &&
        (!f.type || car.type === f.type) &&
        (!f.dealerType || car.dealerType === f.dealerType) &&
        (!minPrice || car.loanPrice >= minPrice) &&
        (!maxPrice || car.loanPrice <= maxPrice) &&
        (!f.minYear || car.year >= Number(f.minYear)) &&
        (!maxKm || car.km <= maxKm) &&
        (!maxMonthly || monthly <= maxMonthly) &&
        (!maxTdp || minTdp(car) <= maxTdp) &&
        (!f.certified || car.certified);
    });
    const sorters = {
      recommended: (a, b) => Number(b.topDealer) - Number(a.topDealer) || b.score - a.score,
      priceAsc: (a, b) => a.loanPrice - b.loanPrice,
      priceDesc: (a, b) => b.loanPrice - a.loanPrice,
      yearDesc: (a, b) => b.year - a.year,
      kmAsc: (a, b) => a.km - b.km,
      monthlyAsc: (a, b) => calcMonthly(a, minTdp(a), 48) - calcMonthly(b, minTdp(b), 48)
    };
    return list.sort(sorters[appState.sort] || sorters.recommended);
  }

  function calcMonthly(car, tdp = appState.finance.tdp, tenor = appState.finance.tenor) {
    const principal = Math.max(Number(car.loanPrice) - Number(tdp || 0), 0);
    const annualRate = tenor <= 24 ? 0.105 : tenor <= 48 ? 0.115 : 0.125;
    const interest = principal * annualRate * (tenor / 12);
    return Math.ceil((principal + interest) / tenor / 1000) * 1000;
  }

  function minTdp(car) {
    return Math.ceil(car.loanPrice * 0.28 / 1000) * 1000;
  }

  function carCard(car) {
    const favorite = appState.favorites.includes(car.id);
    const compare = appState.compare.includes(car.id);
    return `
      <article class="car-card" data-car-id="${car.id}">
        <div class="car-card__image">
          <img src="${car.image}" alt="${car.title}" loading="lazy">
          <div class="card-badges">
            <span class="badge badge-dealer">${car.dealerType}</span>
            ${car.certified ? '<span class="badge badge-certified">✓ Terinspeksi</span>' : ''}
          </div>
          <button type="button" class="compare-btn ${compare ? 'is-active' : ''}" data-action="compare" data-id="${car.id}" title="Bandingkan mobil">⇄</button>
          <button type="button" class="favorite-btn ${favorite ? 'is-active' : ''}" data-action="favorite" data-id="${car.id}" title="Simpan favorit">${favorite ? '♥' : '♡'}</button>
        </div>
        <div class="car-card__body">
          <h3>${car.title}</h3>
          <div class="meta-row"><span>${car.year}</span><span>${car.plate}</span><span>${car.trans}</span><span>${new Intl.NumberFormat('id-ID').format(car.km)} KM</span></div>
          <div class="price">${rupiah(car.loanPrice)}</div>
          <div class="finance-box"><div><span>TDP mulai</span><b>${rupiah(minTdp(car))}</b></div><div><span>Angsuran</span><b>${rupiah(calcMonthly(car, minTdp(car), 48))}/bln</b></div></div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline" data-action="detail" data-id="${car.id}">Lihat Detail</button>
            <button type="button" class="btn btn-primary" data-action="testdrive" data-id="${car.id}">Test Drive</button>
          </div>
        </div>
      </article>`;
  }

  function bindCarActions(root = document) {
    $$('[data-action="detail"]', root).forEach(btn => btn.addEventListener('click', () => openDetail(btn.dataset.id)));
    $$('[data-action="testdrive"]', root).forEach(btn => btn.addEventListener('click', () => requireLogin(() => openTestDrive(btn.dataset.id))));
    $$('[data-action="favorite"]', root).forEach(btn => btn.addEventListener('click', () => toggleFavorite(btn.dataset.id)));
    $$('[data-action="compare"]', root).forEach(btn => btn.addEventListener('click', () => toggleCompare(btn.dataset.id)));
  }

  function openDetail(id) {
    appState.detailId = id;
    appState.galleryIndex = 0;
    appState.finance.tdp = minTdp(cars.find(car => car.id === id) || cars[0]);
    saveState();
    navigate('detail');
  }

  function openTestDrive(id) {
    appState.detailId = id;
    navigate('testdrive');
  }

  function requireLogin(callback) {
    if (appState.user.loggedIn) return callback();
    openAuthModal('login', 'Silakan masuk terlebih dahulu untuk melanjutkan proses ini.', callback);
  }

  function toggleFavorite(id) {
    const exists = appState.favorites.includes(id);
    appState.favorites = exists ? appState.favorites.filter(item => item !== id) : [...appState.favorites, id];
    saveState();
    toast(exists ? 'Mobil dihapus dari favorit.' : 'Mobil berhasil ditambahkan ke favorit.', exists ? 'info' : 'success');
    renderApp();
  }

  function toggleCompare(id) {
    const exists = appState.compare.includes(id);
    if (exists) appState.compare = appState.compare.filter(item => item !== id);
    else {
      if (appState.compare.length >= 3) return toast('Maksimal 3 mobil untuk dibandingkan.', 'error');
      appState.compare.push(id);
    }
    saveState();
    renderApp();
  }

  function renderHome() {
    const view = $('#view-home');
    view.innerHTML = `
      <section class="hero">
        <div class="container hero-inner">
          <div>
            <div class="eyebrow">🚗 GARASI by Sinarmas Multifinance</div>
            <h1>Cari, test drive, dan ajukan kredit mobil bekas dalam satu tempat.</h1>
            <p>Marketplace mobil bekas dengan unit dealer rekanan, inspeksi kendaraan, simulasi kredit transparan, dan proses pembiayaan yang terintegrasi.</p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" data-nav="catalog">Cari Mobil Sekarang</button>
              <button class="btn btn-outline btn-lg" data-nav="compare">Bandingkan Mobil</button>
            </div>
            <div class="trust-grid">
              <div class="trust-card"><strong>235+</strong><span>Unit siap dipilih</span></div>
              <div class="trust-card"><strong>4.8/5</strong><span>Rating dealer</span></div>
              <div class="trust-card"><strong>80%</strong><span>Unit terinspeksi</span></div>
              <div class="trust-card"><strong>±5 menit</strong><span>Simulasi kredit</span></div>
            </div>
          </div>
          <div class="hero-panel">
            <div class="hero-image"><div class="hero-image__caption"><strong></strong><span></span></div></div>
            <div class="hero-search-card hero-search-card--expanded">
              <div class="quick-card-header">
                <div><strong>Cari Mobil Impian-Mu</strong><span>Filter cepat seperti marketplace mobil profesional</span></div>
                <span class="badge badge-red">Cepat & Presisi</span>
              </div>
              <div class="quick-fields quick-fields--four">
                <div class="field"><label>Merek</label><select id="quickBrand"><option value="">Semua Merek</option>${unique('brand').map(item => `<option>${item}</option>`).join('')}</select></div>
                <div class="field"><label>Budget Maksimum</label><select id="quickBudget"><option value="">Semua Harga</option><option value="150000000">≤ Rp 150 Juta</option><option value="200000000">≤ Rp 200 Juta</option><option value="350000000">≤ Rp 350 Juta</option></select></div>
                <div class="field"><label>Lokasi</label><select id="quickLocation"><option value="">Semua Lokasi</option>${['Jakarta','Bandung','Tangerang','Bekasi','Bogor','Depok'].map(l => `<option>${l}</option>`).join('')}</select></div>
                <div class="field"><label>Transmisi</label><select id="quickTrans"><option value="">Semua</option><option>Automatic</option><option>Manual</option></select></div>
              </div>
              <div class="quick-cta">
                <div class="notice">ⓘ Gunakan filter cepat atau lanjut ke katalog untuk filter lebih detail.</div>
                <button class="btn btn-primary" id="quickSearch">Terapkan</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div><h2 class="section-title">Terbaru di GARASI</h2><p class="section-subtitle">Pilihan mobil bekas yang baru tersedia dari dealer rekanan.</p></div>
            <button class="link-button" data-nav="catalog">Tampilkan Semua →</button>
          </div>
          <div class="cards-grid">${cars.slice(0, 4).map(carCard).join('')}</div>
        </div>
      </section>

      <section class="section" id="about">
        <div class="container about-grid">
          <div class="about-card">
            <h2 class="section-title">Tentang GARASI</h2>
            <p class="section-subtitle">GARASI membantu customer memilih mobil bekas dengan proses yang lebih jelas: lihat unit, cek dealer, bandingkan, test drive, simulasi kredit, dan lanjutkan pengajuan pembiayaan.</p>
            <div class="trust-grid" style="margin-top:18px">
              <div class="trust-card"><strong>Dealer</strong><span>Rekanan terkurasi</span></div>
              <div class="trust-card"><strong>Inspeksi</strong><span>Ringkasan kondisi unit</span></div>
              <div class="trust-card"><strong>Kredit</strong><span>Simulasi transparan</span></div>
              <div class="trust-card"><strong>Digital</strong><span>Flow terintegrasi</span></div>
            </div>
          </div>
          <div class="about-media"><img src="assets/img/garasi-team.png" alt="Tim GARASI"></div>
        </div>
      </section>

      <section class="section dealer-section" id="dealers">
        <div class="container">
          <div class="section-head"><div><h2 class="section-title">Top Dealer Rekanan</h2><p class="section-subtitle">Dealer dengan rating dan ketersediaan unit terbaik.</p></div></div>
          <div class="cards-grid">${dealers.map(d => `<article class="dealer-card" data-dealer="${d.name}" role="button" tabindex="0"><img src="${d.img}" alt="${d.name}"><div class="dealer-card__body"><div class="dealer-card__title"><h3>${d.name}</h3><span>→</span></div><p>${d.location}</p><p>☎ ${d.phone}</p><span class="badge badge-certified">★ ${d.rating} • ${d.units} unit</span><button class="btn btn-outline btn-block" type="button" style="margin-top:12px">Lihat Dealer</button></div></article>`).join('')}</div>
        </div>
      </section>

      <section class="section" id="howto">
        <div class="container">
          <div class="section-head"><div><h2 class="section-title">5 Cara Mudah Beli Mobil di GARASI</h2><p class="section-subtitle">Flow ringkas yang bisa dipresentasikan ke management.</p></div></div>
          <div class="steps-grid">
            ${[
              ['🔍','Pilih Mobil','Cari unit sesuai budget, lokasi, dan preferensi.'],
              ['🚗','Cek Unit','Lihat detail, inspeksi, dan jadwalkan test drive.'],
              ['🧮','Simulasi Kredit','Atur TDP, tenor, asuransi, dan angsuran.'],
              ['📄','Ajukan Kredit','Isi data awal dan setujui syarat ketentuan.'],
              ['✅','Terima Mobil','Lanjutkan proses melalui SIMETRIS hingga selesai.']
            ].map((s,i)=>`<div class="step-card"><div class="step-num">${i+1}</div><div class="step-icon">${s[0]}</div><h3>${s[1]}</h3><p>${s[2]}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="articles">
        <div class="container">
          <div class="section-head"><div><h2 class="section-title">Informasi Terbaru</h2><p class="section-subtitle">Konten edukatif untuk membantu customer mengambil keputusan.</p></div></div>
          <div class="articles-grid">${articles.map(article => `<article class="article-card"><img src="${article.img}" alt="${article.title}"><div class="article-card__body"><h3>${article.title}</h3><p>${article.desc}</p><small>${article.date}</small></div></article>`).join('')}</div>
        </div>
      </section>`;

    $('#quickSearch').addEventListener('click', () => {
      const quickFilters = {
        brand: $('#quickBrand').value,
        maxPrice: $('#quickBudget').value,
        location: $('#quickLocation').value,
        trans: $('#quickTrans').value
      };
      resetCatalogState();
      appState.filters = { ...appState.filters, ...quickFilters };
      saveState();
      navigate('catalog');
    });
    bindCarActions(view);
  }

  function unique(key) {
    return [...new Set(cars.map(car => car[key]))].sort();
  }

  function renderCatalog() {
    const list = filteredCars();
    const view = $('#view-catalog');
    view.innerHTML = `
      <div class="container catalog-page">
        <div class="breadcrumb"><span>Beranda</span><span>›</span><strong>Mobil Bekas</strong></div>
        <div class="catalog-hero"><div><h1>Mobil Bekas</h1><p>Temukan mobil bekas berkualitas dari dealer rekanan GARASI.</p></div><div class="badge badge-red">Mobil Bekas Berkualitas di GARASI aja</div></div>
        <button class="btn btn-outline filter-toggle" id="filterToggle">☰ Tampilkan Filter</button>
        <div class="catalog-layout">
          <aside class="filter-panel" id="filterPanel">
            <div class="filter-head"><div><h2>Cari Mobil Impian-Mu</h2><p>Atur preferensi unit secara cepat dan presisi.</p></div><span>Filter</span></div>
            <div class="filter-scroll">
              <div class="filter-presets"><button type="button" data-filter-preset="certified">Terverifikasi</button><button type="button" data-filter-preset="budget">≤ Rp 150 Juta</button><button type="button" data-filter-preset="mpv">MPV</button></div>
              <div class="field"><label>Kata kunci</label><input id="filterQ" value="${escapeHTML(appState.filters.q)}" placeholder="Sigra, Avanza, Fortuner"></div>
              <div class="filter-section field"><label>Tipe Dealer</label><select id="filterDealerType"><option value="">Semua dealer</option><option ${appState.filters.dealerType === 'Garasi Dealer' ? 'selected' : ''}>Garasi Dealer</option><option ${appState.filters.dealerType === 'Garasi Simasfin' ? 'selected' : ''}>Garasi Simasfin</option></select></div>
              <div class="filter-section field"><label>Merek</label><select id="filterBrand"><option value="">Semua merek</option>${unique('brand').map(b => `<option ${b === appState.filters.brand ? 'selected' : ''}>${b}</option>`).join('')}</select></div>
              <div class="filter-section field"><label>Tipe Mobil</label><select id="filterType"><option value="">Semua tipe</option>${unique('type').map(t => `<option ${t === appState.filters.type ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
              <div class="filter-section field"><label>Lokasi</label><select id="filterLocation"><option value="">Semua lokasi</option>${['Jakarta','Bandung','Tangerang','Bekasi','Bogor','Depok'].map(l => `<option ${l === appState.filters.location ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
              <div class="filter-section"><label class="filter-label">Rentang Harga</label><div class="price-fields"><input id="filterMinPrice" value="${appState.filters.minPrice || ''}" placeholder="Min"><input id="filterMaxPrice" value="${appState.filters.maxPrice || ''}" placeholder="Max"></div></div>
              <div class="filter-section field"><label>Tahun minimal</label><select id="filterYear"><option value="">Semua tahun</option>${[2024,2023,2022,2021,2020,2019].map(y => `<option value="${y}" ${String(y) === String(appState.filters.minYear) ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
              <div class="filter-section field"><label>Transmisi</label><select id="filterTrans"><option value="">Semua transmisi</option><option ${appState.filters.trans === 'Automatic' ? 'selected' : ''}>Automatic</option><option ${appState.filters.trans === 'Manual' ? 'selected' : ''}>Manual</option></select></div>
              <div class="filter-section field"><label>Range Kilometer</label><select id="filterMaxKm"><option value="">Semua kilometer</option><option value="10000" ${appState.filters.maxKm === '10000' ? 'selected' : ''}>&lt; 10.000 KM</option><option value="30000" ${appState.filters.maxKm === '30000' ? 'selected' : ''}>&lt; 30.000 KM</option><option value="70000" ${appState.filters.maxKm === '70000' ? 'selected' : ''}>&lt; 70.000 KM</option><option value="100000" ${appState.filters.maxKm === '100000' ? 'selected' : ''}>&lt; 100.000 KM</option></select></div>
              <div class="filter-section field"><label>Range Cicilan</label><select id="filterMaxMonthly"><option value="">Semua cicilan</option><option value="3000000" ${appState.filters.maxMonthly === '3000000' ? 'selected' : ''}>&lt; Rp 3 juta/bulan</option><option value="4000000" ${appState.filters.maxMonthly === '4000000' ? 'selected' : ''}>&lt; Rp 4 juta/bulan</option><option value="5000000" ${appState.filters.maxMonthly === '5000000' ? 'selected' : ''}>&lt; Rp 5 juta/bulan</option><option value="7000000" ${appState.filters.maxMonthly === '7000000' ? 'selected' : ''}>&lt; Rp 7 juta/bulan</option></select></div>
              <div class="filter-section field"><label>Range Bayar Pertama (TDP)</label><select id="filterMaxTdp"><option value="">Semua TDP</option><option value="15000000" ${appState.filters.maxTdp === '15000000' ? 'selected' : ''}>&lt; Rp 15 juta</option><option value="35000000" ${appState.filters.maxTdp === '35000000' ? 'selected' : ''}>&lt; Rp 35 juta</option><option value="55000000" ${appState.filters.maxTdp === '55000000' ? 'selected' : ''}>&lt; Rp 55 juta</option><option value="80000000" ${appState.filters.maxTdp === '80000000' ? 'selected' : ''}>&lt; Rp 80 juta</option></select></div>
              <div class="filter-section filter-checks"><label><input type="checkbox" id="filterCertified" ${appState.filters.certified ? 'checked' : ''}> Unit terinspeksi & terverifikasi</label></div>
            </div>
            <div class="filter-actions"><button class="btn btn-muted" id="resetFilter">Reset</button><button class="btn btn-primary" id="applyFilter">Cari</button></div>
          </aside>
          <main class="catalog-main">
            <div class="catalog-toolbar">
              <div><h2 style="margin:0">Menampilkan ${list.length} Mobil Keren untuk Mu</h2><div class="active-filters">${activeFilterChips()}</div></div>
              <div class="toolbar-right">
                <select class="sort-select" id="sortSelect" aria-label="Urutkan mobil">
                  <option value="recommended" ${appState.sort === 'recommended' ? 'selected' : ''}>Rekomendasi Terbaik</option>
                  <option value="priceAsc" ${appState.sort === 'priceAsc' ? 'selected' : ''}>Harga Terendah</option>
                  <option value="priceDesc" ${appState.sort === 'priceDesc' ? 'selected' : ''}>Harga Tertinggi</option>
                  <option value="yearDesc" ${appState.sort === 'yearDesc' ? 'selected' : ''}>Tahun Terbaru</option>
                  <option value="kmAsc" ${appState.sort === 'kmAsc' ? 'selected' : ''}>Kilometer Terendah</option>
                  <option value="monthlyAsc" ${appState.sort === 'monthlyAsc' ? 'selected' : ''}>Angsuran Termurah</option>
                </select>
                <div class="view-toggle"><button class="${appState.catalogView === 'grid' ? 'is-active' : ''}" id="gridView">▦</button><button class="${appState.catalogView === 'list' ? 'is-active' : ''}" id="listView">☷</button></div>
              </div>
            </div>
            ${list.length ? `<div class="catalog-grid ${appState.catalogView === 'list' ? 'is-list' : ''}">${list.map(carCard).join('')}</div><div class="pagination"><button>‹</button><button class="is-active">1</button><button>2</button><button>3</button><button>›</button></div>` : `<div class="empty-state"><div><div class="empty-illustration">🔎</div><h3>Mobil tidak ditemukan</h3><p>Coba ubah filter atau reset pencarian.</p><button class="btn btn-primary" id="emptyReset">Reset Filter</button></div></div>`}
          </main>
        </div>
      </div>`;

    $('#filterToggle')?.addEventListener('click', () => $('#filterPanel').classList.toggle('is-open'));
    $('#applyFilter').addEventListener('click', applyFilters);
    $('#resetFilter').addEventListener('click', resetFilters);
    $('#emptyReset')?.addEventListener('click', resetFilters);
    $('#sortSelect').addEventListener('change', event => { appState.sort = event.target.value; saveState(); renderCatalog(); });
    $('#gridView').addEventListener('click', () => { appState.catalogView = 'grid'; renderCatalog(); });
    $('#listView').addEventListener('click', () => { appState.catalogView = 'list'; renderCatalog(); });
    $$('[data-remove-filter]', view).forEach(button => button.addEventListener('click', () => { appState.filters[button.dataset.removeFilter] = button.dataset.removeFilter === 'certified' ? false : ''; saveState(); renderCatalog(); }));
    $$('[data-filter-preset]', view).forEach(button => button.addEventListener('click', () => {
      if (button.dataset.filterPreset === 'certified') appState.filters.certified = true;
      if (button.dataset.filterPreset === 'budget') appState.filters.maxPrice = '150000000';
      if (button.dataset.filterPreset === 'mpv') appState.filters.type = 'MPV';
      saveState();
      renderCatalog();
    }));
    bindCarActions(view);
  }

  function applyFilters() {
    appState.filters = {
      q: $('#filterQ').value.trim(),
      brand: $('#filterBrand').value,
      location: $('#filterLocation').value,
      trans: $('#filterTrans').value,
      type: $('#filterType').value,
      dealerType: $('#filterDealerType').value,
      minPrice: $('#filterMinPrice').value,
      maxPrice: $('#filterMaxPrice').value,
      minYear: $('#filterYear').value,
      maxKm: $('#filterMaxKm').value,
      maxMonthly: $('#filterMaxMonthly').value,
      maxTdp: $('#filterMaxTdp').value,
      certified: $('#filterCertified').checked
    };
    saveState();
    renderCatalog();
  }

  function resetFilters() {
    resetCatalogState();
    renderCatalog();
  }

  function resetCatalogState() {
    appState.filters = defaultFilters();
    appState.sort = 'recommended';
    saveState();
  }

  function activeFilterChips() {
    const entries = Object.entries(appState.filters || {}).filter(([key, value]) => value && value !== false);
    if (!entries.length) return '<span class="hint">Belum ada filter aktif.</span>';
    const labels = { q: 'Keyword', brand: 'Merek', location: 'Lokasi', trans: 'Transmisi', type: 'Tipe', dealerType: 'Dealer', minPrice: 'Harga Min', maxPrice: 'Harga Max', minYear: 'Tahun', maxKm: 'KM Max', maxMonthly: 'Cicilan Max', maxTdp: 'TDP Max', certified: 'Terinspeksi' };
    return entries.map(([key, value]) => `<span class="chip">${labels[key] || key}: ${['minPrice','maxPrice','maxMonthly','maxTdp'].includes(key) ? rupiah(numberOnly(value)) : key === 'maxKm' ? `${new Intl.NumberFormat('id-ID').format(numberOnly(value))} KM` : value === true ? 'Ya' : value}<button type="button" data-remove-filter="${key}">×</button></span>`).join('');
  }

  function escapeHTML(value) {
    return String(value || '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function renderDetail() {
    const car = currentCar();
    const monthly = calcMonthly(car, appState.finance.tdp, appState.finance.tenor);
    const minimum = minTdp(car);
    const tdpInvalid = Number(appState.finance.tdp) < minimum;
    const view = $('#view-detail');
    view.innerHTML = `
      <div class="container detail-page">
        <div class="breadcrumb"><span>Beranda</span><span>›</span><span>Mobil Bekas</span><span>›</span><strong>${car.title}</strong></div>
        <div class="detail-layout">
          <div>
            <div class="gallery-card">
              <div class="gallery-main">
                <img src="${galleryImages[appState.galleryIndex]}" alt="${car.title}">
                <button class="gallery-nav prev" id="galleryPrev">‹</button><button class="gallery-nav next" id="galleryNext">›</button>
                <span class="gallery-count">${appState.galleryIndex + 1}/${galleryImages.length}</span>
              </div>
              <div class="thumb-row">${galleryImages.map((img, index) => `<button class="${index === appState.galleryIndex ? 'is-active' : ''}" data-thumb="${index}"><img src="${img}" alt="Foto ${index + 1}"></button>`).join('')}</div>
              <div class="dealer-strip">
                <div class="dealer-strip__left"><div class="dealer-avatar">🏬</div><div><h3>${car.dealer}</h3><p>${car.location}</p><span class="badge badge-dealer">${car.dealerType}</span> ${car.certified ? '<span class="badge badge-certified">Terverifikasi GARASI</span>' : ''}</div></div>
                <div class="detail-actions"><button class="btn btn-outline" id="openDealerCatalog">Lihat Katalog Dealer</button></div>
              </div>
            </div>

            <div class="detail-sections">
              <div class="detail-box">
                <h2>Detail Kendaraan</h2>
                <div class="spec-grid">
                  ${specItem('🛣️','Kilometer',`${new Intl.NumberFormat('id-ID').format(car.km)} KM`)}
                  ${specItem('🔢','Plat Nomor',`Plat ${car.plate}`)}
                  ${specItem('⛽','Bahan Bakar',car.fuel)}
                  ${specItem('⚙️','Transmisi',car.trans)}
                  ${specItem('📅','Tahun Pembuatan',car.year)}
                  ${specItem('📄','Masa Berlaku STNK',car.stnk)}
                  ${specItem('📍','Lokasi Unit',car.location)}
                  ${specItem('🎨','Warna',car.color)}
                  ${specItem('🚘','Tipe',car.type)}
                </div>
              </div>
              <div class="detail-box inspection-card">
                <h2>Ringkasan Inspeksi</h2>
                <p class="section-subtitle">Skor dan item inspeksi untuk membantu customer lebih yakin sebelum test drive.</p>
                <div class="inspection-grid">
                  <div class="inspection-item"><div class="inspection-score">${car.score}</div><small>Skor Unit</small></div>
                  <div class="inspection-item"><div class="inspection-score">A</div><small>Mesin</small></div>
                  <div class="inspection-item"><div class="inspection-score">A-</div><small>Interior</small></div>
                  <div class="inspection-item"><div class="inspection-score">B+</div><small>Eksterior</small></div>
                </div>
              </div>
              <div class="detail-box">
                <h2>Rekomendasi Lainnya Untuk Anda</h2>
                <div class="recommend-row">${cars.filter(x => x.id !== car.id).slice(0, 4).map(carCard).join('')}</div>
              </div>
            </div>
          </div>

          <aside class="detail-side">
            <div class="finance-card">
              <h1 class="detail-title">${car.title}</h1>
              <div class="detail-actions">
                <button class="btn btn-outline" data-action="favorite" data-id="${car.id}">${appState.favorites.includes(car.id) ? '♥ Favorit' : '♡ Favorit'}</button>
                <button class="btn btn-outline" id="shareCar">↗ Bagikan</button>
                <button class="btn btn-outline" data-action="compare" data-id="${car.id}">⇄ Bandingkan</button>
              </div>
              <div class="detail-price">${rupiah(car.price)}</div>
              <button class="btn btn-primary btn-block btn-lg" data-action="testdrive" data-id="${car.id}">Jadwalkan Test Drive</button>
              <div class="loan-panel">
                <div class="loan-head">Simulasi Kredit</div>
                <div class="loan-body">
                  <div class="field"><label>Total Uang Muka (TDP)</label><div class="input-group"><span class="input-prefix">Rp</span><input id="tdpInput" value="${new Intl.NumberFormat('id-ID').format(appState.finance.tdp)}"></div><span class="field-error">${tdpInvalid ? `Minimal TDP ${rupiah(minimum)}` : ''}</span></div>
                  <div class="field"><label>Pilih Asuransi</label><select id="insuranceSelect"><option ${appState.finance.insurance === 'TLO' ? 'selected' : ''}>TLO</option><option ${appState.finance.insurance === 'All Risk' ? 'selected' : ''}>All Risk</option><option ${appState.finance.insurance === 'Kombinasi' ? 'selected' : ''}>Kombinasi</option></select></div>
                  <div class="notice" style="margin-top:12px">ⓘ Estimasi dapat berubah setelah pengecekan SLIK, inspeksi, dan persetujuan kredit.</div>
                  <h3>Pilihan Cicilan untuk Kamu</h3>
                  <div class="tenor-grid">${[12, 24, 36, 48, 60].map(t => tenorOption(car, t, appState.finance.tenor, appState.finance.tdp)).join('')}</div>
                  <div class="notice warning" style="margin-top:12px">⚠ Angsuran estimasi: <strong>${rupiah(monthly)}/bulan</strong></div>
                  <button class="btn btn-primary btn-block btn-lg" id="continueApplication" ${tdpInvalid ? 'disabled' : ''}>Lanjutkan Pengajuan</button>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>`;

    $('#galleryPrev').addEventListener('click', () => { appState.galleryIndex = (appState.galleryIndex + galleryImages.length - 1) % galleryImages.length; renderDetail(); });
    $('#galleryNext').addEventListener('click', () => { appState.galleryIndex = (appState.galleryIndex + 1) % galleryImages.length; renderDetail(); });
    $$('[data-thumb]', view).forEach(btn => btn.addEventListener('click', () => { appState.galleryIndex = Number(btn.dataset.thumb); renderDetail(); }));
    $('#tdpInput').addEventListener('input', event => {
      const raw = numberOnly(event.target.value);
      appState.finance.tdp = raw;
      event.target.value = raw ? new Intl.NumberFormat('id-ID').format(raw) : '';
      saveState();
      renderDetail();
    });
    $('#insuranceSelect').addEventListener('change', event => { appState.finance.insurance = event.target.value; saveState(); });
    $$('input[name="tenor"]', view).forEach(input => input.addEventListener('change', () => { appState.finance.tenor = Number(input.value); saveState(); renderDetail(); }));
    $('#continueApplication').addEventListener('click', () => requireLogin(() => { appState.appStep = 1; navigate('application'); }));
    $('#shareCar').addEventListener('click', async () => {
      const text = `${car.title} - ${rupiah(car.price)} di GARASI`;
      try { await navigator.clipboard.writeText(text); toast('Link/detail mobil berhasil disalin.', 'success'); } catch { toast(text, 'info'); }
    });
    $('#openDealerCatalog').addEventListener('click', () => openDealerDashboard(car.dealer));
    bindCarActions(view);
  }

  function specItem(icon, label, value) {
    return `<div class="spec-item"><span>${icon}</span><div><small>${label}</small><strong>${value}</strong></div></div>`;
  }

  function tenorOption(car, tenor, selected, tdp) {
    const monthly = calcMonthly(car, tdp, tenor);
    const min = minTdp(car) + Math.max(0, tenor - 36) * 1500000;
    return `<label class="tenor-option ${tenor === selected ? 'is-active' : ''}"><input type="radio" name="tenor" value="${tenor}" ${tenor === selected ? 'checked' : ''}><span><strong>${tenor} bulan | ${rupiah(monthly)}/bulan</strong><small>Minimal TDP ${rupiah(min)}</small></span></label>`;
  }

  function renderTestDrive() {
    const car = currentCar();
    const view = $('#view-testdrive');
    const selected = appState.selectedSchedule || { date: '', time: '' };
    view.innerHTML = `
      <div class="container testdrive-page">
        <div class="breadcrumb"><span>Akun Saya</span><span>›</span><strong>Jadwalkan Test Drive</strong></div>
        <div class="split-page">
          ${carSummary(car)}
          <div class="booking-panel">
            <h1>Jadwalkan Test Drive</h1>
            <p class="section-subtitle">Pilih tanggal dan waktu kunjungan ke dealer. Jadwal akan dikonfirmasi oleh dealer rekanan.</p>
            <div class="booking-grid" style="margin-top:22px">
              <div class="field"><label>Pilih Tanggal *</label><input type="date" id="scheduleDate" min="${addDaysISO(1)}" max="${addDaysISO(30)}" value="${selected.date || ''}"><span class="field-error" id="dateError"></span></div>
              <div class="field"><label>Pilih Waktu *</label><div class="time-slots" id="timeSlots">${['10:00 - 11:00','12:00 - 13:00','13:00 - 14:00','15:00 - 16:00','16:00 - 17:00','18:00 - 19:00'].map((time, i) => `<button type="button" class="time-slot ${selected.time === time ? 'is-selected' : ''}" data-time="${time}" ${i === 5 ? 'disabled' : ''}>${time}</button>`).join('')}</div><span class="field-error" id="timeError"></span></div>
            </div>
            <div class="notice" style="margin-top:18px">ⓘ Silakan datang ke dealer sesuai jadwal. Bawa KTP dan SIM untuk test drive.</div>
            <div class="booking-actions"><button class="btn btn-muted" data-nav="detail">Kembali</button><button class="btn btn-primary btn-lg" id="saveSchedule">Simpan Jadwal</button></div>
          </div>
        </div>
      </div>`;

    $('#scheduleDate').addEventListener('change', e => appState.selectedSchedule = { ...(appState.selectedSchedule || {}), date: e.target.value });
    $$('.time-slot:not([disabled])', view).forEach(slot => slot.addEventListener('click', () => {
      appState.selectedSchedule = { ...(appState.selectedSchedule || {}), time: slot.dataset.time };
      $$('.time-slot', view).forEach(s => s.classList.remove('is-selected'));
      slot.classList.add('is-selected');
    }));
    $('#saveSchedule').addEventListener('click', () => validateAndConfirmSchedule(car));
  }

  function validateAndConfirmSchedule(car) {
    const date = $('#scheduleDate').value;
    const time = appState.selectedSchedule?.time || '';
    $('#dateError').textContent = '';
    $('#timeError').textContent = '';
    if (!date) { $('#dateError').textContent = 'Tanggal wajib dipilih.'; return; }
    if (date <= todayISO()) { $('#dateError').textContent = 'Pilih tanggal mulai besok.'; return; }
    if (!time) { $('#timeError').textContent = 'Waktu wajib dipilih.'; return; }

    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <h2>Yakin Simpan Jadwal Test Drive?</h2>
        <p>Kamu telah memilih jadwal test drive untuk:</p>
        <div class="review-block" style="margin-top:14px">
          <div class="review-row"><b>Unit</b><span>${car.title}</span></div>
          <div class="review-row"><b>Dealer</b><span>${car.dealer}</span></div>
          <div class="review-row"><b>Alamat Dealer</b><span>Jalan Komplek DDN 2, Blok H3, Pondok Labu, Jakarta Selatan</span></div>
          <div class="review-row"><b>Tanggal</b><span>${date}</span></div>
          <div class="review-row"><b>Waktu</b><span>${time}</span></div>
        </div>
        <div class="modal-actions"><button class="btn btn-muted" data-close-modal>Batal</button><button class="btn btn-primary" id="confirmSchedule">Simpan Jadwal</button></div>
      </div>`);

    $('#confirmSchedule').addEventListener('click', () => {
      appState.schedules.push({ id: Date.now(), carId: car.id, date, time, status: 'Menunggu Waktu Test Drive' });
      appState.selectedSchedule = null;
      saveState();
      closeModal();
      toast('Jadwal test drive berhasil dibuat.', 'success');
      appState.accountTab = 'testdrive';
      navigate('account');
    });
  }

  function carSummary(car) {
    return `<aside class="car-summary"><img src="${car.image}" alt="${car.title}"><h2>${car.title}</h2><div class="detail-price" style="font-size:24px">${rupiah(car.price)}</div><div class="summary-list"><div><span>Lokasi Unit</span><strong>${car.location}</strong></div><div><span>Transmisi</span><strong>${car.trans}</strong></div><div><span>Kilometer</span><strong>${new Intl.NumberFormat('id-ID').format(car.km)} KM</strong></div><div><span>Warna</span><strong>${car.color}</strong></div><div><span>Tahun</span><strong>${car.year}</strong></div><div><span>Dealer</span><strong>${car.dealer}</strong></div></div></aside>`;
  }

  function renderApplication() {
    const car = currentCar();
    const view = $('#view-application');
    view.innerHTML = `
      <div class="container application-page">
        <div class="split-page">
          ${carSummary(car)}
          <div class="flow-panel">
            ${stepper(appState.appStep)}
            <div id="applicationStepContent"></div>
          </div>
        </div>
      </div>`;
    if (appState.appStep === 1) renderApplicationStep1(car);
    if (appState.appStep === 2) renderApplicationStep2(car);
    if (appState.appStep === 3) renderApplicationStep3(car);
  }

  function stepper(activeStep) {
    const steps = [
      ['Informasi Data Awal', activeStep > 1 ? 'Completed' : 'In Progress'],
      ['Simulasi Kredit', activeStep > 2 ? 'Completed' : activeStep === 2 ? 'In Progress' : 'Not Started'],
      ['Review Data Pengajuan', activeStep === 3 ? 'In Progress' : activeStep > 3 ? 'Completed' : 'Not Started']
    ];
    const progress = activeStep <= 1 ? '0%' : activeStep === 2 ? '33.333%' : '66.666%';
    return `<div class="stepper stepper-v2" aria-label="Progress pengajuan kredit">
      <span class="stepper-track"></span><span class="stepper-progress" style="width:${progress}"></span>
      ${steps.map((s, i) => `<div class="stepper-item ${activeStep === i + 1 ? 'is-active' : ''} ${activeStep > i + 1 ? 'is-done' : ''}"><div class="stepper-dot">${activeStep > i + 1 ? '✓' : i + 1}</div><small>Step ${i + 1}</small><div>${s[0]}</div><small>${s[1]}</small></div>`).join('')}
    </div>`;
  }

  function renderApplicationStep1(car) {
    const app = appState.application;
    $('#applicationStepContent').innerHTML = `
      <h2>Informasi Data Awal</h2>
      <div class="form-grid" style="margin-top:18px">
        <div class="field"><label>Nama Lengkap sesuai KTP *</label><input id="appName" value="${escapeHTML(app.name || appState.user.name)}" placeholder="Masukkan nama lengkap"><span class="field-error"></span></div>
        <div class="field"><label>Nomor Telepon *</label><input id="appPhone" value="${escapeHTML(app.phone || appState.user.phone)}" placeholder="08xx xxxx xxxx"><span class="field-error"></span></div>
        <div class="field"><label>Alamat Email *</label><input id="appEmail" value="${escapeHTML(app.email || appState.user.email)}" placeholder="nama@email.com"><span class="field-error"></span></div>
      </div>
      <div class="flow-actions"><button class="btn btn-muted" data-nav="detail">Kembali</button><button class="btn btn-primary btn-lg" id="step1Next">Lanjutkan</button></div>`;
    $('#step1Next').addEventListener('click', () => {
      const values = { name: $('#appName').value.trim(), phone: $('#appPhone').value.trim(), email: $('#appEmail').value.trim() };
      if (!validateBasicApplication(values)) return;
      Object.assign(appState.application, values);
      appState.appStep = 2;
      saveState();
      renderApplication();
    });
  }

  function validateBasicApplication(values) {
    let valid = true;
    const setError = (id, message) => {
      const field = $(id);
      field.classList.toggle('is-invalid', Boolean(message));
      field.parentElement.querySelector('.field-error').textContent = message || '';
      if (message) valid = false;
    };
    setError('#appName', values.name.length < 3 ? 'Nama minimal 3 karakter.' : '');
    setError('#appPhone', !/^08[0-9]{8,12}$/.test(values.phone.replace(/\s/g, '')) ? 'Nomor telepon harus format Indonesia, contoh 081234567890.' : '');
    setError('#appEmail', !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email) ? 'Email tidak valid.' : '');
    return valid;
  }

  function renderApplicationStep2(car) {
    $('#applicationStepContent').innerHTML = `
      <h2>Simulasi Kredit</h2>
      <div class="form-grid" style="margin-top:18px">
        <div class="field"><label>Total Uang Muka (TDP)</label><div class="input-group"><span class="input-prefix">Rp</span><input id="appTdp" value="${new Intl.NumberFormat('id-ID').format(appState.finance.tdp)}"></div><span class="hint">Minimal TDP ${rupiah(minTdp(car))}</span><span class="field-error"></span></div>
        <div class="field"><label>Pilih Asuransi</label><select id="appInsurance"><option ${appState.finance.insurance === 'TLO' ? 'selected' : ''}>TLO</option><option ${appState.finance.insurance === 'All Risk' ? 'selected' : ''}>All Risk</option><option ${appState.finance.insurance === 'Kombinasi' ? 'selected' : ''}>Kombinasi</option></select></div>
        <div><label style="font-weight:900;color:#344054">Pilihan Cicilan untuk Kamu</label><div class="tenor-grid">${[12,24,36,48,60].map(t => tenorOption(car, t, appState.finance.tenor, appState.finance.tdp)).join('')}</div></div>
      </div>
      <div class="notice warning" style="margin-top:16px">⚠ Nilai simulasi bersifat estimasi dan dapat berubah setelah verifikasi data, pengecekan SLIK, inspeksi kendaraan, dan persetujuan kredit.</div>
      <div class="flow-actions"><button class="btn btn-dark" id="step2Back">Kembali</button><button class="btn btn-primary btn-lg" id="step2Next">Lanjutkan</button></div>`;
    $('#step2Back').addEventListener('click', () => { appState.appStep = 1; renderApplication(); });
    $('#appTdp').addEventListener('input', event => { const raw = numberOnly(event.target.value); appState.finance.tdp = raw; event.target.value = raw ? new Intl.NumberFormat('id-ID').format(raw) : ''; saveState(); });
    $('#appInsurance').addEventListener('change', e => { appState.finance.insurance = e.target.value; saveState(); });
    $$('input[name="tenor"]').forEach(input => input.addEventListener('change', () => { appState.finance.tenor = Number(input.value); saveState(); renderApplicationStep2(car); }));
    $('#step2Next').addEventListener('click', () => {
      if (appState.finance.tdp < minTdp(car)) { $('#appTdp').classList.add('is-invalid'); $('#appTdp').closest('.field').querySelector('.field-error').textContent = `Minimal TDP ${rupiah(minTdp(car))}`; return; }
      appState.appStep = 3;
      saveState();
      renderApplication();
    });
  }

  function renderApplicationStep3(car) {
    const monthly = calcMonthly(car, appState.finance.tdp, appState.finance.tenor);
    $('#applicationStepContent').innerHTML = `
      <h2>Review Data Pengajuan</h2>
      <div class="review-block" style="margin-top:18px">
        <div class="review-title">Informasi Data Awal</div>
        <div class="review-row"><b>Nama Lengkap</b><span>${escapeHTML(appState.application.name)}</span></div>
        <div class="review-row"><b>Nomor Telepon</b><span>${escapeHTML(appState.application.phone)}</span></div>
        <div class="review-row"><b>Alamat Email</b><span>${escapeHTML(appState.application.email)}</span></div>
        <div class="review-title">${car.title}</div>
        <div class="review-row"><b>TDP</b><span>${rupiah(appState.finance.tdp)}</span></div>
        <div class="review-row"><b>Angsuran Perbulan</b><span>${rupiah(monthly)}/bulan</span></div>
        <div class="review-row"><b>Tenor</b><span>${appState.finance.tenor} bulan</span></div>
        <div class="review-row"><b>Asuransi</b><span>${appState.finance.insurance}</span></div>
      </div>
      <label class="terms-check"><input type="checkbox" id="appAgree" ${appState.application.agreed ? 'checked' : ''}> <span>Saya mengakui telah membaca dan menyetujui <button class="terms-link" id="openTerms">Syarat & Ketentuan</button></span></label>
      <div class="flow-actions"><button class="btn btn-dark" id="step3Back">Kembali</button><button class="btn btn-primary btn-lg" id="submitApplication" ${appState.application.agreed ? '' : 'disabled'}>Kirim Pengajuan</button></div>`;
    $('#step3Back').addEventListener('click', () => { appState.appStep = 2; renderApplication(); });
    $('#appAgree').addEventListener('change', e => { appState.application.agreed = e.target.checked; saveState(); $('#submitApplication').disabled = !e.target.checked; });
    $('#openTerms').addEventListener('click', openTermsModal);
    $('#submitApplication').addEventListener('click', openSubmitConfirmation);
  }

  function openTermsModal() {
    openModal(`
      <div class="modal wide">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Syarat dan Ketentuan</h2><p>Ringkasan ketentuan penggunaan layanan GARASI dan pembiayaan multiguna.</p></div>
        <div class="terms-box">
          <p><strong>Syarat dan Ketentuan Pembiayaan Multiguna</strong></p>
          <p>Dengan menggunakan GARASI, pengguna memahami bahwa simulasi kredit bersifat estimasi dan keputusan pembiayaan mengikuti hasil verifikasi data, pengecekan dokumen, hasil inspeksi kendaraan, pengecekan SLIK, dan kebijakan kredit yang berlaku.</p>
          <ol>
            <li>Unit kendaraan yang ditampilkan berasal dari dealer rekanan dan perlu dikonfirmasi ketersediaannya.</li>
            <li>Data pribadi digunakan untuk proses simulasi, test drive, dan pengajuan pembiayaan.</li>
            <li>Persetujuan akhir pembiayaan mengikuti ketentuan Sinarmas Multifinance.</li>
            <li>Pengguna wajib memastikan data yang diberikan benar dan dapat diverifikasi.</li>
            <li>Biaya, TDP, tenor, dan angsuran dapat berubah sesuai hasil akhir analisa kredit.</li>
          </ol>
        </div>
        <label class="terms-check"><input id="termsAgree" type="checkbox"> <span>Saya menyetujui seluruh Syarat & Ketentuan dan Kebijakan Privasi.</span></label>
        <div class="modal-actions"><button class="btn btn-muted" data-close-modal>Batal</button><button class="btn btn-primary" id="agreeTerms" disabled>Saya Setuju</button></div>
      </div>`);
    $('#termsAgree').addEventListener('change', e => $('#agreeTerms').disabled = !e.target.checked);
    $('#agreeTerms').addEventListener('click', () => {
      appState.application.agreed = true;
      saveState();
      closeModal();
      renderApplicationStep3(currentCar());
    });
  }

  function openSubmitConfirmation() {
    const car = currentCar();
    openModal(`
      <div class="modal small success-hero">
        <button class="modal-close" data-close-modal>×</button>
        <img src="assets/icons/doc-submit.svg" alt="Kirim pengajuan">
        <h2>Yakin ingin mengirimkan pengajuan?</h2>
        <p>Pengajuan kredit akan diteruskan ke Sinarmas Multifinance dan tercatat di menu <strong>Mobil Diajukan</strong>.</p>
        <div class="modal-actions" style="justify-content:center"><button class="btn btn-dark" data-close-modal>Kembali</button><button class="btn btn-primary" id="confirmSubmitApp">Kirim Pengajuan</button></div>
      </div>`);
    $('#confirmSubmitApp').addEventListener('click', () => {
      const submitted = addSubmittedApplication(car);
      appState.application.agreed = false;
      appState.appStep = 1;
      saveState();
      closeModal();
      openModal(`
        <div class="modal wide application-success-modal">
          <button class="modal-close" data-close-modal>×</button>
          <div class="success-icon-lg">✓</div>
          <h2>Pengajuan Berhasil Masuk ke Sinarmas Multifinance</h2>
          <p>Order form untuk <strong>${escapeHTML(car.title)}</strong> sudah tercatat dengan nomor pengajuan <strong>${submitted.refNo}</strong>.</p>
          <div class="submission-summary-mini">
            <div><span>Status</span><strong>${submitted.status}</strong></div>
            <div><span>Estimasi angsuran</span><strong>${rupiah(submitted.monthly)}/bulan</strong></div>
            <div><span>TDP</span><strong>${rupiah(submitted.finance.tdp)}</strong></div>
            <div><span>Tenor</span><strong>${submitted.finance.tenor} bulan</strong></div>
          </div>
          <div class="simetris-next-card">
            <div class="simetris-next-card__icon">↗</div>
            <div class="simetris-next-card__content">
              <h3>Selangkah Lagi Menuju Mobil Impian-Mu!</h3>
              <p>Untuk melanjutkan proses pengajuan pembiayaan dan verifikasi data, silakan beralih ke aplikasi <strong>SIMETRIS</strong>.</p>
              <ol>
                <li>Download aplikasi SIMETRIS dari App Store atau Google Play.</li>
                <li>Login menggunakan nomor telepon yang terdaftar di akun GARASI.</li>
                <li>Lengkapi sisa dokumen untuk proses persetujuan kredit lebih cepat.</li>
              </ol>
            </div>
          </div>
          <div class="modal-actions"><button class="btn btn-dark" data-close-modal>Tutup</button><button class="btn btn-outline" id="viewSubmittedCars">Lihat Mobil Diajukan</button><button class="btn btn-primary btn-lg" id="downloadSimetris">Lanjut di SIMETRIS</button></div>
        </div>`);
      $('#viewSubmittedCars').addEventListener('click', () => {
        closeModal();
        appState.accountTab = 'submitted';
        navigate('account');
      });
      $('#downloadSimetris').addEventListener('click', openSimetrisContinueInfo);
    });
  }


 function openSimetrisContinueInfo() {
  closeModal();

  const userName = appState.user?.name || 'Kak';
  const phone = appState.user?.phone || 'nomor telepon terdaftar';

  openModal(`
    <div class="modal simetris-next-modal-v2">
      <button class="modal-close simetris-next-close" data-close-modal aria-label="Tutup">×</button>

      <div class="simetris-next-v2">
        <section class="simetris-next-copy-v2">
          <div class="simetris-next-badge-v2">
            <span>Langkah Berikutnya</span>
          </div>

          <h2>Selangkah Lagi Menuju Mobil Impian-Mu!</h2>

          <p class="simetris-next-lead-v2">
            Selamat, <strong>${escapeHTML(userName)}</strong>. Pengajuan kamu sudah masuk ke
            <strong>Sinarmas Multifinance</strong>. Untuk verifikasi data dan kelengkapan dokumen,
            proses berikutnya dilanjutkan melalui aplikasi <strong>SIMETRIS</strong>.
          </p>

          <div class="simetris-next-steps-v2">
            <div class="simetris-next-step-v2">
              <span>1</span>
              <p><strong>Download aplikasi SIMETRIS</strong> melalui App Store atau Google Play.</p>
            </div>

            <div class="simetris-next-step-v2">
              <span>2</span>
              <p><strong>Login ke SIMETRIS</strong> menggunakan nomor telepon <strong>${escapeHTML(phone)}</strong> yang terdaftar di GARASI.</p>
            </div>

            <div class="simetris-next-step-v2">
              <span>3</span>
              <p><strong>Lengkapi dokumen dan verifikasi data</strong> agar proses persetujuan kredit bisa diproses lebih cepat.</p>
            </div>
          </div>

          <div class="simetris-store-row-v2">
            <button class="simetris-store-v2" type="button" aria-label="Download SIMETRIS di App Store">
              <span class="store-icon-v2"></span>
              <span>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </button>

            <button class="simetris-store-v2" type="button" aria-label="Download SIMETRIS di Google Play">
              <span class="store-icon-v2">▶</span>
              <span>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </button>
          </div>
        </section>

        <section class="simetris-next-visual-v2">
          <div class="simetris-phone-v2">
            <div class="simetris-phone-notch-v2"></div>

            <div class="simetris-phone-screen-v2">
              <div class="simetris-logo-v2">
                <span class="simetris-mark-v2">≋</span>
                <span>simetris</span>
              </div>

              <div class="simetris-progress-card-v2">
                <span class="progress-dot-v2"></span>
                <small>Status Pengajuan</small>
                <strong>Menunggu Verifikasi Data</strong>
              </div>

              <div class="simetris-checklist-v2">
                <div>
                  <span>✓</span>
                  <p>Data pengajuan diterima</p>
                </div>
                <div>
                  <span>•</span>
                  <p>Upload dokumen di SIMETRIS</p>
                </div>
                <div>
                  <span>•</span>
                  <p>Cek status persetujuan kredit</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div class="simetris-next-actions-v2">
        <button class="btn btn-dark" data-close-modal>Nanti Saja</button>
        <button class="btn btn-primary btn-lg" data-close-modal>Siap, Saya Mengerti</button>
      </div>
    </div>
  `);
}

  function addSubmittedApplication(car) {
    const now = new Date();
    const monthly = calcMonthly(car, appState.finance.tdp, appState.finance.tenor);
    const refNo = `GAR-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(appState.submissions.length + 1).padStart(4, '0')}`;
    const submission = {
      id: Date.now(),
      refNo,
      carId: car.id,
      submittedAt: now.toLocaleString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Masuk ke Sinarmas Multifinance',
      stage: 'Menunggu verifikasi data awal',
      application: { ...appState.application },
      finance: { ...appState.finance },
      monthly,
      dealer: car.dealer
    };
    appState.submissions = [submission, ...appState.submissions];
    saveState();
    return submission;
  }

  function renderAccount() {
    const view = $('#view-account');
    view.innerHTML = `
      <div class="container account-page">
        <div class="account-header">
          <div><h1>Selamat Datang di GARASI,<br>${escapeHTML(appState.user.name)}</h1><p class="section-subtitle">Kelola profil, verifikasi akun, favorit, jadwal test drive, dan mobil yang sudah diajukan.</p></div>
          <button class="btn btn-primary" id="accountLogout">Keluar</button>
        </div>
        <div class="account-tabs">
          ${accountTabButton('profile', 'Akun Saya')}
          ${accountTabButton('favorites', 'Mobil Favorit')}
          ${accountTabButton('testdrive', 'Jadwal Test Drive')}
          ${accountTabButton('submitted', 'Mobil Diajukan')}
          ${accountTabButton('help', 'Pusat Bantuan (FAQ)')}
        </div>
        <div class="account-panel" id="accountPanel"></div>
      </div>`;
    $$('.account-tabs button', view).forEach(button => button.addEventListener('click', () => { appState.accountTab = button.dataset.tab; renderAccount(); }));
    $('#accountLogout').addEventListener('click', () => $('#logoutButton').click());
    if (appState.accountTab === 'profile') renderProfilePanel();
    if (appState.accountTab === 'favorites') renderFavoritesPanel();
    if (appState.accountTab === 'testdrive') renderSchedulesPanel();
    if (appState.accountTab === 'submitted') renderSubmittedCarsPanel();
    if (appState.accountTab === 'help') renderHelpPanel();
  }

  function accountTabButton(tab, label) {
    return `<button type="button" class="${appState.accountTab === tab ? 'is-active' : ''}" data-tab="${tab}">${label}</button>`;
  }

  function renderProfilePanel() {
    $('#accountPanel').innerHTML = `
      <div class="profile-shell">
        <div class="profile-hero-card">
          <div class="profile-avatar-xl">${escapeHTML(appState.user.name.slice(0,1) || 'G')}</div>
          <div>
            <h2>Akun Saya</h2>
            <p>Pastikan data kontak terverifikasi agar booking test drive dan pengajuan kredit bisa diproses lebih cepat.</p>
            <div class="profile-badges"><span class="badge ${appState.user.phoneVerified ? 'badge-certified' : 'badge-yellow'}">${appState.user.phoneVerified ? '✓ Nomor terverifikasi' : 'Nomor belum verifikasi'}</span><span class="badge ${appState.user.emailVerified ? 'badge-certified' : 'badge-yellow'}">${appState.user.emailVerified ? '✓ Email terverifikasi' : 'Email belum verifikasi'}</span></div>
          </div>
        </div>

        <div class="profile-card-grid">
          <section class="profile-card-main">
            <div class="profile-section-title"><h3>Informasi Pribadi</h3><span>Data akun GARASI</span></div>
            <div class="profile-form-grid">
              <label class="profile-field"><span>Nama Lengkap</span><input id="profileName" value="${escapeHTML(appState.user.name)}" placeholder="Masukkan nama lengkap"></label>
              <label class="profile-field"><span>Email</span><div class="verified-input"><input id="profileEmail" value="${escapeHTML(appState.user.email)}" placeholder="nama@email.com"><em class="${appState.user.emailVerified ? 'success-text' : ''}">${appState.user.emailVerified ? '✓ Terverifikasi' : 'Belum terverifikasi'}</em></div></label>
              <label class="profile-field"><span>Nomor Telepon</span><div class="verified-input"><input id="profilePhone" value="${escapeHTML(appState.user.phone)}" placeholder="08xx xxxx xxxx"><em class="${appState.user.phoneVerified ? 'success-text' : ''}">${appState.user.phoneVerified ? '✓ Terverifikasi' : 'Belum terverifikasi'}</em></div></label>
            </div>
          </section>

          <aside class="profile-side-card">
            <div class="profile-section-title"><h3>Keamanan Akun</h3><span>Verifikasi & password</span></div>
            <button class="security-action" id="verifyEmail"><span>✉</span><div><strong>${appState.user.emailVerified ? 'Verifikasi Ulang Email' : 'Verifikasi Email'}</strong><small>${appState.user.emailVerified ? 'Perbarui status verifikasi email.' : 'Aktifkan email untuk notifikasi.'}</small></div></button>
            <button class="security-action" id="verifyPhone"><span>☎</span><div><strong>${appState.user.phoneVerified ? 'Verifikasi Ulang Nomor' : 'Verifikasi Nomor'}</strong><small>${appState.user.phoneVerified ? 'Nomor aktif dan dapat dipakai OTP.' : 'Wajib untuk test drive dan pengajuan.'}</small></div></button>
            <button class="security-action" id="openChangePassword"><span>🔒</span><div><strong>Ubah Password</strong><small>Gunakan kombinasi huruf besar dan angka.</small></div></button>
          </aside>
        </div>

        <div class="profile-bottom-actions">
          <div class="notice">ⓘ Perubahan email/nomor akan mengubah status menjadi belum terverifikasi sampai OTP berhasil.</div>
          <button class="btn btn-primary btn-lg" id="saveProfile">Simpan Perubahan</button>
        </div>
      </div>`;
    $('#verifyEmail').addEventListener('click', () => openVerificationModal('email'));
    $('#verifyPhone').addEventListener('click', () => openVerificationModal('phone'));
    $('#openChangePassword').addEventListener('click', openChangePasswordModal);
    $('#saveProfile').addEventListener('click', () => {
      const email = $('#profileEmail').value.trim();
      const phone = $('#profilePhone').value.trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return toast('Format email belum valid.', 'error');
      if (!/^08[0-9]{8,12}$/.test(phone.replace(/\s/g, ''))) return toast('Format nomor telepon belum valid.', 'error');
      appState.user.name = $('#profileName').value.trim() || appState.user.name;
      if (appState.user.email !== email) appState.user.emailVerified = false;
      if (appState.user.phone !== phone) appState.user.phoneVerified = false;
      appState.user.email = email;
      appState.user.phone = phone;
      saveState();
      toast('Perubahan akun berhasil disimpan.', 'success');
      renderApp();
    });
  }

  function renderFavoritesPanel() {
    const favorites = cars.filter(car => appState.favorites.includes(car.id));
    $('#accountPanel').innerHTML = `
      <h2>Mobil Favorit</h2>
      ${favorites.length ? `<div class="cards-grid" style="grid-template-columns:repeat(auto-fit,minmax(230px,1fr))">${favorites.map(carCard).join('')}</div>` : `<div class="empty-state"><div><img src="assets/icons/empty-favorite.svg" alt="Belum ada favorit"><h3>Anda belum memiliki Mobil Favorit</h3><p>Simpan unit incaran dengan menekan ikon hati pada kartu mobil.</p><button class="btn btn-primary" data-nav="catalog">Cari Mobil</button></div></div>`}`;
    bindCarActions($('#accountPanel'));
  }

  function renderSchedulesPanel() {
    const html = appState.schedules.length ? appState.schedules.map(schedule => {
      const car = cars.find(item => item.id === schedule.carId) || cars[0];
      const canceled = schedule.status === 'Dibatalkan';
      return `<div class="schedule-card"><img src="${car.image}" alt="${car.title}"><div><h3>${car.title}</h3><p><span class="badge ${canceled ? 'badge-red' : 'badge-blue'}">${schedule.status}</span></p><p>Tanggal: <strong>${schedule.date}</strong><br>Waktu: <strong>${schedule.time}</strong><br>Dealer: <strong>${car.dealer}</strong></p><div class="status-timeline"><div class="status-step is-active"><div class="status-icon">🕒</div>Menunggu</div><div class="status-step ${!canceled ? 'is-active' : ''}"><div class="status-icon">🚗</div>Test Drive</div><div class="status-step ${!canceled ? 'is-active' : ''}"><div class="status-icon">✅</div>Selesai</div></div></div><div style="display:grid;gap:8px"><button class="btn btn-primary" data-edit-schedule="${schedule.id}" ${canceled ? 'disabled' : ''}>Ubah Jadwal</button><button class="btn btn-dark" data-cancel-schedule="${schedule.id}" ${canceled ? 'disabled' : ''}>Batalkan</button></div></div>`;
    }).join('') : `<div class="empty-state"><div><img src="assets/icons/empty-schedule.svg" alt="Belum ada jadwal"><h3>Anda belum memiliki Jadwal Test Drive</h3><p>Pilih unit mobil lalu jadwalkan test drive ke dealer rekanan.</p><button class="btn btn-primary" data-nav="catalog">Cari Mobil</button></div></div>`;
    $('#accountPanel').innerHTML = `<h2>Jadwal Test Drive</h2>${html}`;
    $$('[data-edit-schedule]').forEach(button => button.addEventListener('click', () => openEditScheduleModal(Number(button.dataset.editSchedule))));
    $$('[data-cancel-schedule]').forEach(button => button.addEventListener('click', () => openCancelScheduleModal(Number(button.dataset.cancelSchedule))));
  }

  function renderSubmittedCarsPanel() {
    const submissions = appState.submissions || [];
    $('#accountPanel').innerHTML = `
      <div class="submitted-head">
        <div>
          <h2>Mobil Diajukan</h2>
          <p class="section-subtitle">Daftar mobil yang order form-nya sudah terkirim dan pengajuannya masuk ke Sinarmas Multifinance.</p>
        </div>
        <button class="btn btn-primary" data-nav="catalog">Ajukan Mobil Lain</button>
      </div>
      ${submissions.length ? `<div class="submitted-list">${submissions.map(renderSubmittedCard).join('')}</div>` : `
        <div class="empty-state">
          <div>
            <div class="empty-illustration">📄</div>
            <h3>Belum ada mobil yang diajukan</h3>
            <p>Setelah kamu mengirim order form/pengajuan kredit, unit akan otomatis muncul di menu ini.</p>
            <button class="btn btn-primary" data-nav="catalog">Cari Mobil untuk Diajukan</button>
          </div>
        </div>`}`;
    bindCarActions($('#accountPanel'));
    $$('[data-open-submission]', $('#accountPanel')).forEach(button => button.addEventListener('click', () => openSubmissionDetail(Number(button.dataset.openSubmission))));
    $$('[data-simetris-followup]', $('#accountPanel')).forEach(button => button.addEventListener('click', openSimetrisContinueInfo));
  }

  function renderSubmittedCard(submission) {
    const car = cars.find(item => item.id === submission.carId) || cars[0];
    return `
      <article class="submitted-card">
        <div class="submitted-card__media">
          <img src="${car.image}" alt="${car.title}">
          <span class="badge badge-certified">Order Form Submitted</span>
        </div>
        <div class="submitted-card__body">
          <div class="submitted-title-row">
            <div>
              <h3>${car.title}</h3>
              <p>${submission.refNo} • ${submission.submittedAt}</p>
            </div>
            <span class="submission-status">${submission.status}</span>
          </div>
          <div class="submission-metrics">
            <div><span>TDP</span><strong>${rupiah(submission.finance.tdp)}</strong></div>
            <div><span>Angsuran</span><strong>${rupiah(submission.monthly)}/bln</strong></div>
            <div><span>Tenor</span><strong>${submission.finance.tenor} bulan</strong></div>
            <div><span>Dealer</span><strong>${car.dealer}</strong></div>
          </div>
          <div class="submission-timeline" aria-label="Status pengajuan">
            <div class="is-done"><i>✓</i><span>Order Form</span></div>
            <div class="is-done"><i>✓</i><span>Masuk SMMF</span></div>
            <div class="is-current"><i>3</i><span>Verifikasi Data</span></div>
            <div><i>4</i><span>Keputusan Kredit</span></div>
          </div>
          <div class="submitted-actions">
            <button class="btn btn-outline" data-action="detail" data-id="${car.id}">Lihat Detail Mobil</button>
            <button class="btn btn-muted" data-open-submission="${submission.id}">Detail Pengajuan</button>
            <button class="btn btn-primary" data-simetris-followup="${submission.id}">Lanjut di SIMETRIS</button>
          </div>
        </div>
      </article>`;
  }

  function openSubmissionDetail(id) {
    const submission = (appState.submissions || []).find(item => item.id === id);
    if (!submission) return;
    const car = cars.find(item => item.id === submission.carId) || cars[0];
    openModal(`
      <div class="modal wide">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Detail Pengajuan</h2><p>${submission.refNo} • ${submission.status}</p></div>
        <div class="submission-detail-modal">
          <img src="${car.image}" alt="${car.title}">
          <div>
            <h3>${car.title}</h3>
            <div class="review-block">
              <div class="review-row"><b>Nama Pemohon</b><span>${escapeHTML(submission.application.name || appState.user.name)}</span></div>
              <div class="review-row"><b>Nomor Telepon</b><span>${escapeHTML(submission.application.phone || appState.user.phone)}</span></div>
              <div class="review-row"><b>Email</b><span>${escapeHTML(submission.application.email || appState.user.email)}</span></div>
              <div class="review-row"><b>TDP</b><span>${rupiah(submission.finance.tdp)}</span></div>
              <div class="review-row"><b>Angsuran</b><span>${rupiah(submission.monthly)}/bulan</span></div>
              <div class="review-row"><b>Tenor</b><span>${submission.finance.tenor} bulan</span></div>
              <div class="review-row"><b>Asuransi</b><span>${submission.finance.insurance}</span></div>
              <div class="review-row"><b>Status Saat Ini</b><span>${submission.stage}</span></div>
            </div>
          </div>
        </div>
        <div class="modal-actions"><button class="btn btn-dark" data-close-modal>Tutup</button><button class="btn btn-primary" id="modalContinueSimetris">Lanjut di SIMETRIS</button></div>
      </div>`);
    $('#modalContinueSimetris').addEventListener('click', openSimetrisContinueInfo);
  }

  function renderHelpPanel() {
    $('#accountPanel').innerHTML = `
      <h2>Pusat Bantuan</h2>
      <div class="help-grid">
        <details class="help-item" open><summary>Apakah harga dan simulasi kredit sudah final?</summary><p>Belum. Simulasi merupakan estimasi awal dan dapat berubah setelah verifikasi data, inspeksi kendaraan, dan analisa kredit.</p></details>
        <details class="help-item"><summary>Bagaimana cara jadwalkan test drive?</summary><p>Buka detail unit, klik Jadwalkan Test Drive, pilih tanggal dan slot waktu, lalu simpan jadwal.</p></details>
        <details class="help-item"><summary>Berapa maksimal mobil yang bisa dibandingkan?</summary><p>Prototype ini mendukung hingga 3 unit mobil agar perbandingan tetap mudah dibaca.</p></details>
        <details class="help-item"><summary>Apa hubungan GARASI dengan SIMETRIS?</summary><p>GARASI digunakan untuk discovery unit, test drive, dan simulasi. Proses dokumen dan pencairan dilanjutkan di aplikasi SIMETRIS.</p></details>
      </div>`;
  }

  function openVerificationModal(type) {
    const target = type === 'email' ? 'email' : 'nomor telepon';
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Pilih Metode Verifikasi</h2><p>Silakan pilih metode untuk verifikasi ${target}.</p></div>
        <div class="method-list"><button class="sms" data-otp-method="SMS">☰ SMS ke 08********6</button><button class="wa" data-otp-method="WhatsApp">☘ WhatsApp ke 08********6</button><button class="email" data-otp-method="Email">✉ Email ke t********@gmail.com</button></div>
      </div>`);
    $$('[data-otp-method]').forEach(button => button.addEventListener('click', () => openOtpModal({ type, method: button.dataset.otpMethod })));
  }

  function openOtpModal({ type = 'phone', method = 'SMS', onSuccess } = {}) {
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Masukan Kode OTP</h2><p>Kode OTP telah dikirim melalui ${method}.</p></div>
        <div class="otp-boxes">${[0,1,2,3].map(i => `<input maxlength="1" inputmode="numeric" aria-label="Digit OTP ${i+1}">`).join('')}</div>
        <p style="text-align:center;color:var(--red)">Kirim ulang OTP (02:00)</p>
        <button class="btn btn-primary btn-block btn-lg" id="verifyOtpButton" disabled>Verifikasi</button>
      </div>`);
    const boxes = $$('.otp-boxes input');
    boxes[0].focus();
    boxes.forEach((box, index) => {
      box.addEventListener('input', () => {
        box.value = box.value.replace(/\D/g, '').slice(0, 1);
        if (box.value && boxes[index + 1]) boxes[index + 1].focus();
        $('#verifyOtpButton').disabled = boxes.some(input => !input.value);
      });
      box.addEventListener('keydown', event => { if (event.key === 'Backspace' && !box.value && boxes[index - 1]) boxes[index - 1].focus(); });
    });
    $('#verifyOtpButton').addEventListener('click', () => {
      if (type === 'email') appState.user.emailVerified = true;
      if (type === 'phone') appState.user.phoneVerified = true;
      saveState();
      closeModal();
      if (typeof onSuccess === 'function') return onSuccess();
      openSuccessModal('Verifikasi Berhasil', 'Akun kamu berhasil diverifikasi.', () => renderApp());
    });
  }

  function openChangePasswordModal() {
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <h2>Ubah Password</h2>
        <div class="form-grid">
          <div class="field"><label>Password Lama</label><input type="password" id="oldPassword"><span class="field-error"></span></div>
          <div class="field"><label>Password Baru</label><input type="password" id="newPassword"><span class="hint">Minimal 8 karakter, 1 huruf besar, dan 1 angka.</span><span class="field-error"></span></div>
          <div class="field"><label>Ulangi Password Baru</label><input type="password" id="repeatPassword"><span class="field-error"></span></div>
          <button class="btn btn-primary" id="savePassword">Simpan Password</button>
        </div>
      </div>`);
    $('#savePassword').addEventListener('click', () => {
      const oldPass = $('#oldPassword').value;
      const newPass = $('#newPassword').value;
      const repeat = $('#repeatPassword').value;
      if (!oldPass) return toast('Password lama wajib diisi.', 'error');
      if (!/(?=.*[A-Z])(?=.*\d).{8,}/.test(newPass)) return toast('Password baru belum memenuhi ketentuan.', 'error');
      if (newPass !== repeat) return toast('Ulangi password baru belum sama.', 'error');
      closeModal();
      toast('Password berhasil diperbarui.', 'success');
    });
  }

  function openEditScheduleModal(id) {
    const schedule = appState.schedules.find(item => item.id === id);
    if (!schedule) return;
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <h2>Ubah Jadwal Test Drive</h2>
        <div class="form-grid"><div class="field"><label>Pilih Tanggal</label><input type="date" id="editDate" min="${addDaysISO(1)}" max="${addDaysISO(30)}" value="${schedule.date}"></div><div class="field"><label>Pilih Waktu</label><select id="editTime">${['10:00 - 11:00','12:00 - 13:00','13:00 - 14:00','15:00 - 16:00','16:00 - 17:00'].map(t => `<option ${schedule.time === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div><button class="btn btn-primary" id="saveEditSchedule">Simpan</button></div>
      </div>`);
    $('#saveEditSchedule').addEventListener('click', () => {
      appState.schedules = appState.schedules.map(item => item.id === id ? { ...item, date: $('#editDate').value, time: $('#editTime').value, status: 'Menunggu Waktu Test Drive' } : item);
      saveState();
      closeModal();
      openSuccessModal('Jadwal Berhasil Diupdate', 'Jadwal test drive berhasil diperbarui.', () => renderApp());
    });
  }

  function openCancelScheduleModal(id) {
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <h2>Alasan membatalkan Test Drive</h2>
        <div class="filter-checks" style="font-size:16px;color:var(--ink)">
          ${['Mobil sudah tidak tersedia','Konflik dengan acara lain','Tidak tertarik / ingin mengubah unit','Ingin mengubah jadwal','Lokasi terlalu jauh','Lainnya'].map(reason => `<label><input type="radio" name="cancelReason" value="${reason}"> ${reason}</label>`).join('')}
        </div>
        <div class="modal-actions"><button class="btn btn-muted" data-close-modal>Cancel</button><button class="btn btn-primary" id="confirmCancelSchedule" disabled>Batalkan</button></div>
      </div>`);
    $$('input[name="cancelReason"]').forEach(radio => radio.addEventListener('change', () => $('#confirmCancelSchedule').disabled = false));
    $('#confirmCancelSchedule').addEventListener('click', () => {
      appState.schedules = appState.schedules.map(item => item.id === id ? { ...item, status: 'Dibatalkan' } : item);
      saveState();
      closeModal();
      toast('Jadwal test drive berhasil dibatalkan.', 'success');
      renderApp();
    });
  }


  function openDealerDashboard(name) {
    appState.dealerName = name;
    appState.filters.q = '';
    saveState();
    navigate('dealer');
  }

  function activeDealer() {
    return dealers.find(dealer => dealer.name === appState.dealerName) || dealers[0];
  }

  function renderDealer() {
    const dealer = activeDealer();
    let dealerCars = cars.filter(car => car.dealer === dealer.name);
    const q = ($('#dealerSearch')?.value || '').trim().toLowerCase();
    if (q) dealerCars = dealerCars.filter(car => [car.title, car.brand, car.model, car.type, car.location].join(' ').toLowerCase().includes(q));
    const view = $('#view-dealer');
    view.innerHTML = `
      <div class="dealer-dashboard">
        <section class="dealer-hero-banner">
          <div class="container">
            <div class="breadcrumb light"><button class="back-link" data-nav="home">←</button><span>Beranda</span><span>›</span><strong>Top Dealer: ${dealer.name}</strong></div>
            <div class="dealer-profile-card">
              <img src="${dealer.img}" alt="${dealer.name}">
              <div>
                <div class="dealer-title-row"><h1>${dealer.name}</h1><span class="badge badge-red">Top Dealer</span><span class="badge badge-certified">Terverifikasi GARASI</span></div>
                <p class="dealer-location">${dealer.location}</p>
                <p class="dealer-address">SouthCity Hive Unit 11, Jl Raya SouthCity Utara Lot 11, Pd Cabe Udik, Kec. Pamulang, Tangerang Selatan</p>
                <div class="dealer-stat-row"><span>★ ${dealer.rating} Rating</span><span>${dealer.units} Unit Aktif</span><span>Respon ± 10 menit</span></div>
              </div>
              <div class="dealer-cta-stack"><a class="btn btn-success" href="https://wa.me/${dealer.phone.replace(/[^0-9]/g,'')}" target="_blank" rel="noreferrer">Hubungi Dealer</a><button class="btn btn-outline" data-nav="catalog">Lihat Semua Mobil</button></div>
            </div>
          </div>
        </section>
        <section class="container dealer-inventory">
          <div class="dealer-toolbar-card">
            <div>
              <h2>Menampilkan ${dealerCars.length} Mobil Keren untuk Mu</h2>
              <p>Unit dari ${dealer.name}, lengkap dengan simulasi kredit, test drive, dan inspeksi.</p>
            </div>
            <div class="dealer-controls">
              <div class="dealer-search"><span>⌕</span><input id="dealerSearch" placeholder="Cari mobil di dealer ini" value="${escapeHTML(q)}"></div>
              <button class="btn btn-outline" id="dealerSortNewest">Terbaru</button>
              <button class="btn btn-outline" id="dealerSortLow">Termurah</button>
              <button class="btn btn-outline" id="dealerSortHigh">Termahal</button>
            </div>
          </div>
          <div class="catalog-grid dealer-grid">${dealerCars.map(carCard).join('')}</div>
          ${!dealerCars.length ? `<div class="empty-state"><div><div class="empty-illustration">🚗</div><h3>Unit tidak ditemukan</h3><p>Coba kata kunci lain atau lihat katalog utama.</p></div></div>` : ''}
        </section>
      </div>`;
    $('#dealerSearch')?.addEventListener('input', () => renderDealer());
    $('#dealerSortNewest')?.addEventListener('click', () => { dealerCars.sort((a,b)=>b.year-a.year); $('.dealer-grid').innerHTML = dealerCars.map(carCard).join(''); bindCarActions($('.dealer-grid')); });
    $('#dealerSortLow')?.addEventListener('click', () => { dealerCars.sort((a,b)=>a.loanPrice-b.loanPrice); $('.dealer-grid').innerHTML = dealerCars.map(carCard).join(''); bindCarActions($('.dealer-grid')); });
    $('#dealerSortHigh')?.addEventListener('click', () => { dealerCars.sort((a,b)=>b.loanPrice-a.loanPrice); $('.dealer-grid').innerHTML = dealerCars.map(carCard).join(''); bindCarActions($('.dealer-grid')); });
    bindCarActions(view);
  }

  function renderCompareDock() {
    const dock = $('#compareDock');
    const selected = appState.compare.map(id => cars.find(car => car.id === id)).filter(Boolean);
    if (!selected.length || appState.route === 'compare') { dock.classList.add('hidden'); return; }
    dock.classList.remove('hidden');
    dock.innerHTML = `<div class="compare-dock__inner"><div class="compare-mini-list">${[0,1,2].map(i => selected[i] ? `<div class="compare-mini"><img src="${selected[i].image}" alt="${selected[i].title}"><div><strong>${selected[i].model}</strong><br><small>${rupiah(selected[i].loanPrice)}</small><button class="mini-detail" data-action="detail" data-id="${selected[i].id}">Lihat Detail</button></div><button data-remove-compare="${selected[i].id}">×</button></div>` : `<div class="compare-mini is-empty">＋ Pilih Mobil</div>`).join('')}</div><div class="compare-dock__actions"><button class="btn btn-primary" data-nav="compare" ${selected.length < 2 ? 'disabled' : ''}>Bandingkan Mobil</button><button class="btn btn-dark" id="clearCompare">Batalkan</button></div></div>`;
    $$('[data-remove-compare]', dock).forEach(button => button.addEventListener('click', () => toggleCompare(button.dataset.removeCompare)));
    bindCarActions(dock);
    $('#clearCompare').addEventListener('click', () => { appState.compare = []; saveState(); renderApp(); });
  }

  function renderCompare() {
    const selected = appState.compare.map(id => cars.find(car => car.id === id)).filter(Boolean);
    const labels = [
      ['Harga Kendaraan', c => rupiah(c.loanPrice)], ['TDP Estimasi', c => rupiah(minTdp(c))], ['Angsuran / bulan', c => rupiah(calcMonthly(c, minTdp(c), 48))], ['Merk', c => c.brand], ['Tipe', c => c.model], ['Tahun', c => c.year], ['Transmisi', c => c.trans], ['Jarak Tempuh', c => `${new Intl.NumberFormat('id-ID').format(c.km)} KM`], ['Plat Nomor', c => c.plate], ['Warna', c => c.color], ['Masa Berlaku STNK', c => c.stnk], ['Bahan Bakar', c => c.fuel], ['Dealer', c => c.dealer]
    ];
    $('#view-compare').innerHTML = `
      <div class="container compare-page"><h1>Bandingkan Mobil</h1><p class="section-subtitle">Bandingkan harga, spesifikasi, TDP, dan estimasi cicilan hingga 3 unit mobil.</p>
      <div class="compare-panel" style="margin-top:22px"><div class="compare-grid">
        <div class="compare-cell compare-label">Skema Pembiayaan</div>${[0,1,2].map(i => selected[i] ? `<div class="compare-cell compare-car"><img src="${selected[i].image}" alt="${selected[i].title}"><h3>${selected[i].model}</h3><small>${selected[i].year}</small><button class="btn btn-outline btn-sm" data-action="detail" data-id="${selected[i].id}" style="margin-top:10px">Lihat Detail</button></div>` : `<div class="compare-cell"><div class="compare-empty">＋ Pilih Mobil</div></div>`).join('')}
        ${labels.map((row, index) => `<div class="compare-cell compare-label ${index % 2 ? 'alt' : ''}">${row[0]}</div>${[0,1,2].map(i => `<div class="compare-cell ${index % 2 ? 'alt' : ''}">${selected[i] ? row[1](selected[i]) : '-'}</div>`).join('')}`).join('')}
      </div><div class="modal-actions"><button class="btn btn-outline" data-nav="catalog">Tambah Mobil</button><button class="btn btn-primary" id="resetComparePage">Reset Perbandingan</button></div></div></div>`;
    bindCarActions($('#view-compare'));
    $('#resetComparePage').addEventListener('click', () => { appState.compare = []; saveState(); renderCompare(); toast('Perbandingan direset.', 'info'); });
  }

  function openAuthModal(mode = 'login', message = '', afterLogin) {
    const register = mode === 'register';
    openModal(`
      <div class="modal auth-modal">
        <div class="auth-visual"></div>
        <div class="auth-form">
          <button class="modal-close" data-close-modal style="background:transparent;color:#fff">×</button>
          <img class="auth-logo" src="assets/img/logo-garasi-white.png" alt="GARASI">
          <h2>${register ? 'Daftar GARASI' : 'Masuk GARASI'}</h2>
          ${message ? `<div class="notice" style="margin-bottom:12px">ⓘ ${message}</div>` : ''}
          <div class="form-grid">
            ${register ? `<div class="field"><label>Nama Lengkap *</label><input id="authName" placeholder="Masukkan nama lengkap"><span class="field-error"></span></div><div class="field"><label>Nomor Telepon *</label><input id="authPhone" placeholder="08xx xxxx xxxx"><span class="field-error"></span></div><div class="field"><label>Email *</label><input id="authEmail" placeholder="nama@email.com"><span class="field-error"></span></div>` : `<div class="field"><label>Email atau Nomor Telepon *</label><input id="authEmail" placeholder="nama@email.com / 08xx"><span class="field-error"></span></div>`}
            <div class="field"><label>Password *</label><input id="authPassword" type="password" placeholder="Masukkan password"><span class="field-error"></span></div>
            ${register ? `<label class="terms-check auth"><input id="authAgree" type="checkbox"> <span>Saya setuju dengan Syarat & Ketentuan GARASI</span></label>` : `<button class="forgot-link" id="forgotPassword">Lupa Password?</button>`}
            <button class="btn btn-primary btn-lg" id="authSubmit">${register ? 'Daftar' : 'Masuk'}</button>
            <div class="auth-alt">atau ${register ? 'daftar' : 'masuk'} dengan</div>
            <button class="social-btn" id="googleAuth" type="button">G Google</button>
            ${!register ? `<button class="simetris-btn" id="simetrisAuth" type="button"><span>↬</span> Masuk dengan SIMETRIS</button>` : ''}
            <p style="text-align:center">${register ? 'Sudah punya akun?' : 'Belum punya akun?'} <button class="forgot-link" id="switchAuth" type="button" style="font-weight:900">${register ? 'Masuk' : 'Daftar'}</button></p>
          </div>
        </div>
      </div>`);

    $('#switchAuth').addEventListener('click', () => openAuthModal(register ? 'login' : 'register', '', afterLogin));
    $('#forgotPassword')?.addEventListener('click', openForgotPasswordModal);
    $('#simetrisAuth')?.addEventListener('click', () => openSimetrisLoginModal(afterLogin));
    $('#googleAuth').addEventListener('click', () => completeLogin(afterLogin));
    $('#authSubmit').addEventListener('click', () => {
      if (register) {
        const values = { name: $('#authName').value.trim(), phone: $('#authPhone').value.trim(), email: $('#authEmail').value.trim(), password: $('#authPassword').value };
        if (!values.name || values.name.length < 3) return setFieldError('#authName', 'Nama minimal 3 karakter.');
        if (!/^08[0-9]{8,12}$/.test(values.phone.replace(/\s/g, ''))) return setFieldError('#authPhone', 'Nomor telepon belum valid.');
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(values.email)) return setFieldError('#authEmail', 'Email belum valid.');
        if (!/(?=.*[A-Z])(?=.*\d).{8,}/.test(values.password)) return setFieldError('#authPassword', 'Password minimal 8 karakter, 1 huruf besar, dan 1 angka.');
        if (!$('#authAgree').checked) return toast('Setujui syarat dan ketentuan terlebih dahulu.', 'error');
        appState.user = { loggedIn: true, name: values.name, email: values.email, phone: values.phone, emailVerified: false, phoneVerified: false };
        saveState();
        openVerificationModal('phone');
        toast('Akun berhasil dibuat. Silakan verifikasi nomor telepon.', 'success');
        renderHeader();
      } else {
        const userId = $('#authEmail').value.trim();
        const password = $('#authPassword').value;
        if (!userId) return setFieldError('#authEmail', 'Email atau nomor telepon wajib diisi.');
        if (!password) return setFieldError('#authPassword', 'Password wajib diisi.');
        completeLogin(afterLogin);
      }
    });
  }

  function openSimetrisLoginModal(afterLogin) {
    openModal(`
      <div class="modal small simetris-modal">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Masuk dengan SIMETRIS</h2><p>Gunakan email atau nomor telepon yang sudah terdaftar di akun SIMETRIS.</p></div>
        <div class="form-grid">
          <div class="field"><label>Email atau Nomor Telepon SIMETRIS *</label><input id="simetrisId" placeholder="nama@email.com / 08xx"><span class="field-error"></span></div>
          <div class="notice">ⓘ PIN SIMETRIS akan diminta pada langkah berikutnya untuk verifikasi akun.</div>
          <button class="btn btn-primary btn-lg" id="continueSimetris">Lanjutkan</button>
        </div>
      </div>`);
    $('#continueSimetris').addEventListener('click', () => {
      const value = $('#simetrisId').value.trim();
      const isEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value);
      const isPhone = /^08[0-9]{8,12}$/.test(value.replace(/\s/g, ''));
      if (!isEmail && !isPhone) return setFieldError('#simetrisId', 'Masukkan email atau nomor telepon SIMETRIS yang valid.');
      openSimetrisPinModal(value, afterLogin);
    });
  }

  function openSimetrisPinModal(identifier, afterLogin) {
    openModal(`
      <div class="modal small simetris-modal">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Masukan 6 Digit PIN SIMETRIS</h2><p>PIN digunakan untuk menghubungkan akun SIMETRIS dengan GARASI.</p></div>
        <div class="pin-boxes">${[0,1,2,3,4,5].map(i => `<input maxlength="1" type="password" inputmode="numeric" aria-label="Digit PIN ${i+1}">`).join('')}</div>
        <button class="btn btn-primary btn-block btn-lg" id="verifySimetrisPin" disabled>Masuk</button>
        <p class="simetris-note">Lupa PIN? Silakan reset melalui aplikasi SIMETRIS.</p>
      </div>`);
    const boxes = $$('.pin-boxes input');
    boxes[0].focus();
    boxes.forEach((box, index) => {
      box.addEventListener('input', () => {
        box.value = box.value.replace(/\D/g, '').slice(0, 1);
        if (box.value && boxes[index + 1]) boxes[index + 1].focus();
        $('#verifySimetrisPin').disabled = boxes.some(input => !input.value);
      });
      box.addEventListener('keydown', event => { if (event.key === 'Backspace' && !box.value && boxes[index - 1]) boxes[index - 1].focus(); });
    });
    $('#verifySimetrisPin').addEventListener('click', () => {
      if (identifier.includes('@')) appState.user.email = identifier;
      else appState.user.phone = identifier;
      appState.user.loggedIn = true;
      appState.user.phoneVerified = true;
      appState.user.emailVerified = identifier.includes('@') ? true : appState.user.emailVerified;
      saveState();
      closeModal();
      toast('Berhasil masuk dengan akun SIMETRIS.', 'success');
      renderHeader();
      if (typeof afterLogin === 'function') afterLogin();
    });
  }

  function setFieldError(selector, message) {
    const input = $(selector);
    input.classList.add('is-invalid');
    input.parentElement.querySelector('.field-error').textContent = message;
    input.focus();
    return false;
  }

  function completeLogin(afterLogin) {
    appState.user.loggedIn = true;
    saveState();
    closeModal();
    toast('Berhasil masuk ke GARASI.', 'success');
    renderHeader();
    if (typeof afterLogin === 'function') afterLogin();
  }

  function openForgotPasswordModal() {
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Reset Password</h2><p>Masukkan email atau nomor telepon yang terdaftar di akun GARASI.</p></div>
        <div class="form-grid"><div class="field"><label>Email atau Nomor Telepon *</label><input id="forgotInput" placeholder="nama@email.com / 08xx"><span class="field-error"></span></div><button class="btn btn-primary btn-lg" id="sendForgotOtp">Kirim Link Verifikasi</button></div>
      </div>`);
    $('#sendForgotOtp').addEventListener('click', () => {
      if (!$('#forgotInput').value.trim()) return setFieldError('#forgotInput', 'Email atau nomor telepon wajib diisi.');
      openOtpModal({ type: 'reset', method: 'Email', onSuccess: openResetPasswordModal });
    });
  }

  function openResetPasswordModal() {
    openModal(`
      <div class="modal small">
        <button class="modal-close" data-close-modal>×</button>
        <div class="modal-title"><h2>Buat Password Baru</h2><p>Gunakan kombinasi huruf besar dan angka.</p></div>
        <div class="form-grid"><div class="field"><label>Password Baru</label><input id="resetNewPass" type="password"><span class="field-error"></span></div><div class="field"><label>Ulangi Password Baru</label><input id="resetRepeatPass" type="password"><span class="field-error"></span></div><button class="btn btn-primary btn-lg" id="saveResetPass">Simpan</button></div>
      </div>`);
    $('#saveResetPass').addEventListener('click', () => {
      const pass = $('#resetNewPass').value;
      const repeat = $('#resetRepeatPass').value;
      if (!/(?=.*[A-Z])(?=.*\d).{8,}/.test(pass)) return setFieldError('#resetNewPass', 'Password minimal 8 karakter, 1 huruf besar, dan 1 angka.');
      if (pass !== repeat) return setFieldError('#resetRepeatPass', 'Password belum sama.');
      closeModal();
      openSuccessModal('Password Berhasil Diubah', 'Silakan masuk menggunakan password baru.', () => openAuthModal('login'));
    });
  }

  function openSuccessModal(title, description, afterClose) {
    openModal(`
      <div class="modal small success-hero">
        <button class="modal-close" data-close-modal>×</button>
        <img src="assets/icons/success.svg" alt="Berhasil">
        <h2>${title}</h2>
        <p>${description}</p>
        <button class="btn btn-primary btn-lg" id="successContinue">Lanjutkan</button>
      </div>`);
    $('#successContinue').addEventListener('click', () => { closeModal(); if (typeof afterClose === 'function') afterClose(); });
  }

  function openModal(html) {
    const layer = $('#modalLayer');
    layer.innerHTML = html;
    layer.classList.remove('hidden');
    layer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    const firstFocusable = layer.querySelector('button, input, select, textarea, a[href]');
    firstFocusable?.focus();
    layer.onclick = event => { if (event.target === layer) closeModal(); };
  }

  function closeModal() {
    const layer = $('#modalLayer');
    layer.classList.add('hidden');
    layer.innerHTML = '';
    layer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function toast(message, type = 'info') {
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    item.textContent = message;
    $('#toastStack').appendChild(item);
    setTimeout(() => item.remove(), 3200);
  }

  init();
})();
