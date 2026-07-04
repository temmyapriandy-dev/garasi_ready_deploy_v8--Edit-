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
  const defaultFilters = () => ({ q: '', brand: '', location: '', trans: '', type: '', dealerType: '', minPrice: '', maxPrice: '', minYear: '', maxYear: '', kmRanges: [], monthlyRanges: [], tdpRanges: [] });

  const cars = [
    { id: 'sigra-2024', brand: 'Toyota', model: 'Sigra G 1.0 A/T', title: 'Toyota Sigra G 1.0 A/T 2024', type: 'MPV', year: 2024, price: 150000000, loanPrice: 142000000, location: 'Bandung, Jawa Barat', km: 14390, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Ganjil', stnk: 'September 2026', dealer: 'Handys Auto', dealerType: 'Garasi Dealer', image: 'assets/img/cars/toyota-sigra-white.jpg', certified: true, topDealer: true, seats: 7, engine: '1.0L', tdp: 62947368, monthly: 4350000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 94 },
    { id: 'agya-2023', brand: 'Toyota', model: 'Agya G A/T', title: 'Toyota Agya G A/T 2023', type: 'City Car', year: 2023, price: 139000000, loanPrice: 132000000, location: 'Jakarta Selatan', km: 21500, trans: 'Automatic', fuel: 'Bensin', color: 'Silver', plate: 'Genap', stnk: 'Agustus 2026', dealer: 'AutoHigh', dealerType: 'Garasi SimasFin', image: 'assets/img/cars/toyota-agya-white.jpg', certified: true, topDealer: true, seats: 5, engine: '1.2L', tdp: 52000000, monthly: 3980000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 91 },
    { id: 'brio-2022', brand: 'Honda', model: 'Brio E CVT', title: 'Honda Brio E CVT 2022', type: 'Hatchback', year: 2022, price: 166000000, loanPrice: 158000000, location: 'Tangerang Selatan', km: 33000, trans: 'Automatic', fuel: 'Bensin', color: 'Putih', plate: 'Ganjil', stnk: 'Juli 2026', dealer: 'Sinar Motor', dealerType: 'Garasi Dealer', image: 'assets/img/cars/honda-brio-white.jpg', certified: true, topDealer: false, seats: 5, engine: '1.2L', tdp: 58000000, monthly: 4620000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 90 },
    { id: 'ayla-2023', brand: 'Daihatsu', model: 'Ayla R A/T', title: 'Daihatsu Ayla R A/T 2023', type: 'City Car', year: 2023, price: 132000000, loanPrice: 126000000, location: 'Bekasi', km: 18900, trans: 'Automatic', fuel: 'Bensin', color: 'Merah', plate: 'Genap', stnk: 'Juni 2026', dealer: 'Nusantara Mobil', dealerType: 'Garasi Dealer', image: 'assets/img/cars/daihatsu-ayla-white.jpg', certified: false, topDealer: false, seats: 5, engine: '1.2L', tdp: 47000000, monthly: 3540000, tenor: 48, warranty: 'Dealer warranty', score: 87 },
    { id: 'ertiga-2021', brand: 'Suzuki', model: 'Ertiga GX A/T', title: 'Suzuki Ertiga GX A/T 2021', type: 'MPV', year: 2021, price: 178000000, loanPrice: 170000000, location: 'Depok', km: 52000, trans: 'Automatic', fuel: 'Bensin', color: 'Abu-abu', plate: 'Ganjil', stnk: 'Oktober 2025', dealer: 'AutoHigh', dealerType: 'Garasi SimasFin', image: 'assets/img/cars/suzuki-ertiga-white.jpg', certified: true, topDealer: true, seats: 7, engine: '1.5L', tdp: 66000000, monthly: 5050000, tenor: 48, warranty: '3 bulan mesin & transmisi', score: 89 },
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

  const filterRanges = {
    km: [
      { id: 'lt-10000', label: '< 10.000 km', max: 10000 },
      { id: '10000-30000', label: '10.000 km - 30.000 km', min: 10000, max: 30000 },
      { id: '30000-50000', label: '30.000 km - 50.000 km', min: 30000, max: 50000 },
      { id: '50000-70000', label: '50.000 km - 70.000 km', min: 50000, max: 70000 },
      { id: '70000-90000', label: '70.000 km - 90.000 km', min: 70000, max: 90000 },
      { id: '90000-100000', label: '90.000 km - 100.000 km', min: 90000, max: 100000 },
      { id: '110000-130000', label: '110.000 km - 130.000 km', min: 110000, max: 130000 },
      { id: '130000-150000', label: '130.000 km - 150.000 km', min: 130000, max: 150000 },
      { id: 'gt-150000', label: '> 150.000 km', min: 150000 }
    ],
    monthly: [
      { id: 'lt-2000000', label: '< 2 juta', max: 2000000 },
      { id: '2000000-3000000', label: '2 juta - 3 juta', min: 2000000, max: 3000000 },
      { id: '3000000-4000000', label: '3 juta - 4 juta', min: 3000000, max: 4000000 },
      { id: '4000000-5000000', label: '4 juta - 5 juta', min: 4000000, max: 5000000 },
      { id: '5000000-6000000', label: '5 juta - 6 juta', min: 5000000, max: 6000000 },
      { id: '7000000-8000000', label: '7 juta - 8 juta', min: 7000000, max: 8000000 },
      { id: 'gt-8000000', label: '> 8 juta', min: 8000000 }
    ],
    tdp: [
      { id: 'lt-10000000', label: '< 10 juta', max: 10000000 },
      { id: '10000000-15000000', label: '10 juta - 15 juta', min: 10000000, max: 15000000 },
      { id: '15000000-20000000', label: '15 juta - 20 juta', min: 15000000, max: 20000000 },
      { id: '25000000-35000000', label: '25 juta - 35 juta', min: 25000000, max: 35000000 },
      { id: '35000000-45000000', label: '35 juta - 45 juta', min: 35000000, max: 45000000 },
      { id: '55000000-65000000', label: '55 juta - 65 juta', min: 55000000, max: 65000000 },
      { id: 'gt-65000000', label: '> 65 juta', min: 65000000 }
    ]
  };

  const articles = [
    { title: 'Checklist Membeli Mobil Bekas Agar Tidak Salah Pilih', date: '25 Apr 2026', img: 'assets/img/articles/article-city-car.jpg', desc: 'Pahami kondisi bodi, mesin, dokumen, riwayat servis, dan estimasi cicilan sebelum membeli.' },
    { title: 'Cara Menghitung TDP dan Angsuran Mobil Bekas', date: '18 Apr 2026', img: 'assets/img/articles/article-finance.jpg', desc: 'Simulasi kredit membantu kamu menyesuaikan cicilan dengan budget bulanan.' },
    { title: 'Kenapa Test Drive Penting Sebelum Ajukan Kredit?', date: '12 Apr 2026', img: 'assets/img/articles/article-inspection.jpg', desc: 'Test drive membantu memastikan kenyamanan, transmisi, kaki-kaki, dan kondisi kendaraan.' }
  ];

  const appState = {
    route: 'home',
    detailId: 'sigra-2024',
    dealerName: 'AutoHigh',
    dealerLocation: lsGet('garasi_v4_dealer_location', ''),
    accountTab: 'profile',
    galleryIndex: 0,
    catalogView: 'grid',
    catalogMode: 'used',
    appStep: 1,
    selectedSchedule: null,
    user: lsGet('garasi_v4_user', { loggedIn: false, name: 'Timothy Apriandy Putra', email: 'timothy.apriandy@gmail.com', phone: '08123098231232', emailVerified: false, phoneVerified: true }),
    favorites: lsGet('garasi_v4_favorites', []),
    compare: lsGet('garasi_v4_compare', []),
    schedules: lsGet('garasi_v4_schedules', []),
    submissions: lsGet('garasi_v4_submissions', []),
    filters: normalizeFilters(lsGet('garasi_v4_filters', defaultFilters())),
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
    lsSet('garasi_v4_dealer_location', appState.dealerLocation);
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
      resetCatalogState('used');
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
        if (nav.dataset.nav === 'catalog') {
          const catalogMode = nav.dataset.preset === 'new' ? 'new' : 'used';
          if (appState.route !== 'catalog' || appState.catalogMode !== catalogMode) resetCatalogState(catalogMode);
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

      if (!event.target.closest('.quick-combobox')) {
        $$('.quick-combobox.is-open').forEach(combo => {
          combo.classList.remove('is-open');
          $('.quick-combobox__trigger', combo)?.setAttribute('aria-expanded', 'false');
        });
        document.body.classList.remove('quick-combobox-open');
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !$('#modalLayer').classList.contains('hidden')) closeModal();
    });
  }

  function routeFromHash() {
    const route = (location.hash || '#home').replace('#', '');
    const allowed = ['home', 'catalog', 'detail', 'testdrive', 'application', 'dealers', 'dealer', 'compare', 'account'];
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
    const renderMap = { home: renderHome, catalog: renderCatalog, detail: renderDetail, testdrive: renderTestDrive, application: renderApplication, dealers: renderDealers, dealer: renderDealer, compare: renderCompare, account: renderAccount };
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
    $$('.main-nav a[data-nav="catalog"]').forEach(link => {
      const linkMode = link.dataset.preset === 'new' ? 'new' : 'used';
      link.classList.toggle('is-active', appState.route === 'catalog' && appState.catalogMode === linkMode);
    });
  }

  function filteredCars() {
    if (appState.catalogMode === 'new') return [];
    const f = appState.filters || {};
    let list = cars.filter(car => {
      const q = String(f.q || '').toLowerCase();
      const carProvince = provinceFromLocation(car.location);
      const matchesQuery = !q || [car.title, car.brand, car.model, car.location, carProvince, car.dealer, car.type].join(' ').toLowerCase().includes(q);
      const minPrice = numberOnly(f.minPrice);
      const maxPrice = numberOnly(f.maxPrice);
      const monthly = calcMonthly(car, minTdp(car), 48);
      const carMinTdp = minTdp(car);
      return matchesQuery &&
        (!f.brand || car.brand === f.brand) &&
        (!f.location || carProvince === f.location || car.location.toLowerCase().includes(String(f.location).toLowerCase())) &&
        (!f.trans || car.trans === f.trans) &&
        (!f.type || car.type === f.type) &&
        (!f.dealerType || car.dealerType === f.dealerType) &&
        (!minPrice || car.loanPrice >= minPrice) &&
        (!maxPrice || car.loanPrice <= maxPrice) &&
        (!f.minYear || car.year >= Number(f.minYear)) &&
        (!f.maxYear || car.year <= Number(f.maxYear)) &&
        rangeMatches(car.km, f.kmRanges, filterRanges.km) &&
        rangeMatches(monthly, f.monthlyRanges, filterRanges.monthly) &&
        rangeMatches(carMinTdp, f.tdpRanges, filterRanges.tdp);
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

  function provinceFromLocation(locationValue = '') {
    const value = String(locationValue || '').trim();
    const lower = value.toLowerCase();
    if (!value) return '';
    if (lower.includes('jakarta')) return 'DKI Jakarta';
    if (lower.includes('tangerang') || lower.includes('banten')) return 'Banten';
    if (lower.includes('bandung') || lower.includes('bekasi') || lower.includes('bogor') || lower.includes('depok') || lower.includes('jawa barat')) return 'Jawa Barat';
    return value.split(',').pop().trim() || value;
  }

  function cityFromLocation(locationValue = '') {
    const value = String(locationValue || '').trim();
    const lower = value.toLowerCase();
    if (!value) return '';
    if (lower.includes('jakarta')) return 'Jakarta';
    if (lower.includes('tangerang')) return 'Tangerang';
    return value.split(',')[0].trim() || value;
  }

  function locationOptions() {
    return [...new Set(cars.map(car => cityFromLocation(car.location)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id-ID'));
  }

  function dealerLocationOptions() {
    return [...new Set(dealers.map(dealer => cityFromLocation(dealer.location)).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id-ID'));
  }

  function normalizeFilters(filters = {}) {
    const normalized = { ...defaultFilters(), ...filters };
    if (normalized.dealerType === 'Garasi Simasfin') normalized.dealerType = 'Garasi SimasFin';
    delete normalized.certified;
    delete normalized.minKm;
    delete normalized.minMonthly;
    delete normalized.minTdp;
    delete normalized.maxKm;
    delete normalized.maxMonthly;
    delete normalized.maxTdp;
    normalized.kmRanges = Array.isArray(normalized.kmRanges) ? normalized.kmRanges : [];
    normalized.monthlyRanges = Array.isArray(normalized.monthlyRanges) ? normalized.monthlyRanges : [];
    normalized.tdpRanges = Array.isArray(normalized.tdpRanges) ? normalized.tdpRanges : [];
    return normalized;
  }

  function rangeMatches(value, selectedIds = [], options = []) {
    if (!selectedIds.length) return true;
    return selectedIds.some(id => {
      const option = options.find(item => item.id === id);
      if (!option) return false;
      const aboveMin = option.min === undefined ? true : value >= option.min;
      const belowMax = option.max === undefined ? true : value < option.max;
      return aboveMin && belowMax;
    });
  }

  function rangeChecklist({ title, name, options, selected = [] }) {
    return `
      <div class="filter-section filter-option-group">
        <label class="filter-label">${title}</label>
        <div class="filter-checkbox-list">
          ${options.map(option => `<label><input type="checkbox" name="${name}" value="${option.id}" ${selected.includes(option.id) ? 'checked' : ''}><span>${option.label}</span></label>`).join('')}
        </div>
      </div>`;
  }

  function checkedValues(name) {
    return $$(`input[name="${name}"]:checked`).map(input => input.value);
  }

  function rangeControl({ label, minId, maxId, minValue, maxValue, minLimit, maxLimit, step, prefix = '', suffix = '' }) {
    const min = minValue || '';
    const max = maxValue || '';
    const rangeMin = numberOnly(min) || minLimit;
    const rangeMax = numberOnly(max) || maxLimit;
    const minDisplay = formatRangeInputValue(min, prefix);
    const maxDisplay = formatRangeInputValue(max, prefix);
    const minPlaceholder = formatRangeInputValue(minLimit, prefix) || 'Min';
    const maxPlaceholder = formatRangeInputValue(maxLimit, prefix) || 'Max';
    return `
      <div class="filter-section">
        <label class="filter-label">${label}</label>
        <div class="range-fields">
          <input id="${minId}" inputmode="numeric" value="${escapeHTML(minDisplay)}" placeholder="${escapeHTML(minPlaceholder)}">
          <input id="${maxId}" inputmode="numeric" value="${escapeHTML(maxDisplay)}" placeholder="${escapeHTML(maxPlaceholder)}">
        </div>
        <div class="dual-range" data-min-input="${minId}" data-max-input="${maxId}" data-prefix="${prefix}" data-suffix="${suffix}">
          <input type="range" min="${minLimit}" max="${maxLimit}" step="${step}" value="${rangeMin}" data-range-role="min">
          <input type="range" min="${minLimit}" max="${maxLimit}" step="${step}" value="${rangeMax}" data-range-role="max">
          <div class="range-caption"><span>${formatRangeLabel(rangeMin, prefix, suffix)}</span><span>${formatRangeLabel(rangeMax, prefix, suffix)}</span></div>
        </div>
      </div>`;
  }

  function formatRangeInputValue(value, prefix = '') {
    if (value === '' || value === null || value === undefined) return '';
    const number = numberOnly(value);
    if (prefix.trim() !== 'Rp') return value || '';
    return `Rp ${new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(number)}`;
  }

  function formatRangeLabel(value, prefix = '', suffix = '') {
    const number = Number(value) || 0;
    if (prefix.trim() === 'Rp') {
      if (number >= 1000000000) return `Rp ${(number / 1000000000).toLocaleString('id-ID', { maximumFractionDigits: 1 })} M`;
      if (number >= 1000000) return `Rp ${Math.round(number / 1000000).toLocaleString('id-ID')} jt`;
      return `Rp ${new Intl.NumberFormat('id-ID').format(number)}`;
    }
    return `${new Intl.NumberFormat('id-ID').format(number)}${suffix}`;
  }

  function dealerTypeChip(dealerType, className = 'dealer-chip-badge') {
    const dealerBadgeMap = {
      'Garasi Dealer': 'Dealer SiMerah.svg',
      'Garasi SimasFin': 'Dealer SimasFin.svg'
    };
    return dealerBadgeMap[dealerType]
      ? `<img class="${className}" src="assets/img/${dealerBadgeMap[dealerType]}" alt="${dealerType}">`
      : `<span class="badge badge-dealer">${dealerType}</span>`;
  }

  function carCard(car) {
    const favorite = appState.favorites.includes(car.id);
    const compare = appState.compare.includes(car.id);
    return `
      <article class="car-card" data-car-id="${car.id}">
        <div class="car-card__image">
          <img src="${car.image}" alt="${car.title}" loading="lazy">
          <div class="card-badges">
            ${dealerTypeChip(car.dealerType)}
          </div>
          <button type="button" class="compare-btn ${compare ? 'is-active' : ''}" data-action="compare" data-id="${car.id}" title="Bandingkan mobil">⇄</button>
          <button type="button" class="favorite-btn ${favorite ? 'is-active' : ''}" data-action="favorite" data-id="${car.id}" title="Simpan favorit">${favorite ? '♥' : '♡'}</button>
        </div>
        <div class="car-card__body">
          <h3>${car.title}</h3>
          <div class="meta-row"><span>${car.year}</span><span>${car.plate}</span><span>${car.trans}</span><span>${new Intl.NumberFormat('id-ID').format(car.km)} KM</span></div>
          <div class="card-location">${provinceFromLocation(car.location)}</div>
          <div class="price">${rupiah(car.loanPrice)}</div>
          <div class="finance-box"><div><span>TDP mulai</span><b>${rupiah(minTdp(car))}</b></div><div><span>Angsuran</span><b>${rupiah(calcMonthly(car, minTdp(car), 48))}/bln</b></div></div>
          <div class="card-actions">
            <button type="button" class="btn btn-outline" data-action="detail" data-id="${car.id}">Lihat Detail</button>
            <button type="button" class="btn btn-primary" data-action="testdrive" data-id="${car.id}">Test Drive</button>
          </div>
        </div>
      </article>`;
  }

  function quickCombobox({ id, label, placeholder, options, searchable = false, value = '', fieldClass = '' }) {
    const selected = options.find(option => String(option.value) === String(value));
    const selectedLabel = selected?.label || placeholder;
    return `
      <div class="field quick-combobox-field ${fieldClass}">
        <label for="${id}Trigger">${label}</label>
        <input type="hidden" id="${id}" value="${escapeHTML(value)}">
        <div class="quick-combobox" data-quick-combobox="${id}">
          <button type="button" class="quick-combobox__trigger" id="${id}Trigger" aria-haspopup="listbox" aria-expanded="false">
            <span>${selectedLabel}</span>
            <b aria-hidden="true"></b>
          </button>
          <div class="quick-combobox__menu">
            ${searchable ? `<input class="quick-combobox__search" type="search" placeholder="Cari ${label.toLowerCase()}" autocomplete="off">` : ''}
            <div class="quick-combobox__options" role="listbox">
              <button type="button" class="${!value ? 'is-selected' : ''}" data-quick-option data-value="" role="option">${placeholder}</button>
              ${options.map(option => `<button type="button" class="${String(option.value) === String(value) ? 'is-selected' : ''}" data-quick-option data-value="${escapeHTML(option.value)}" role="option">${option.label}</button>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function dealerCard(dealer) {
    return `<article class="dealer-card" data-dealer="${dealer.name}" role="button" tabindex="0"><img src="${dealer.img}" alt="${dealer.name}" loading="lazy"><div class="dealer-card__body"><div class="dealer-card__title"><h3>${dealer.name}</h3><span>→</span></div><p>${dealer.location}</p><p>☎ ${dealer.phone}</p><span class="badge badge-certified">★ ${dealer.rating} • ${dealer.units} unit</span><button class="btn btn-outline btn-block" type="button">Lihat Dealer</button></div></article>`;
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
          <div class="hero-copy-carousel" aria-label="Banner utama GARASI">
            <div class="hero-copy-track">
              <article class="hero-copy-slide">
                <h1>Cari, test drive, dan ajukan kredit mobil bekas dalam satu tempat.</h1>
                <p>Marketplace mobil bekas dengan unit dealer rekanan, inspeksi kendaraan, simulasi kredit transparan, dan proses pembiayaan yang terintegrasi.</p>
              </article>
              <article class="hero-copy-slide">
                <h1>Temukan mobil bekas berkualitas dari dealer terpercaya.</h1>
                <p>Jelajahi pilihan unit siap dipilih, cek detail kendaraan, dan lanjutkan proses pembelian dengan alur yang lebih jelas.</p>
              </article>
              <article class="hero-copy-slide">
                <h1>Bandingkan harga, TDP, dan angsuran sebelum memilih.</h1>
                <p>Gunakan filter cepat dan fitur perbandingan untuk menemukan mobil yang paling sesuai dengan budget dan kebutuhanmu.</p>
              </article>
            </div>
            <div class="hero-copy-dots" aria-hidden="true"><span></span><span></span><span></span></div>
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
            <div class="hero-image hero-promo-carousel" aria-label="Banner promo GARASI">
              <div class="hero-promo-track">
                <article class="hero-promo-slide is-active hero-promo-slide--red">
                  <img src="assets/img/Banner SIMETRIS-01.jpg" alt="Banner SIMETRIS 01">
                </article>
                <article class="hero-promo-slide hero-promo-slide--dark">
                  <img src="assets/img/Banner SIMETRIS-02.jpg" alt="Banner SIMETRIS 02">
                </article>
                <article class="hero-promo-slide hero-promo-slide--blue">
                  <img src="assets/img/Banner SIMETRIS-03.jpg" alt="Banner SIMETRIS 03">
                </article>
                <article class="hero-promo-slide hero-promo-slide--red">
                  <img src="assets/img/Banner SIMETRIS-04.jpg" alt="Banner SIMETRIS 04">
                </article>
              </div>
              <button type="button" class="hero-promo-nav hero-promo-nav--prev" data-promo-nav="prev" aria-label="Banner promo sebelumnya">‹</button>
              <button type="button" class="hero-promo-nav hero-promo-nav--next" data-promo-nav="next" aria-label="Banner promo berikutnya">›</button>
            </div>
            <button type="button" class="mobile-quick-filter-toggle" id="mobileQuickFilterToggle" aria-expanded="false" aria-controls="homeQuickSearch">
              <span>⌕</span>
              <strong>Cari mobil cepat</strong>
              <small>Brand, budget, lokasi, transmisi</small>
            </button>
            <div class="hero-search-card hero-search-card--expanded" id="homeQuickSearch">
              <div class="quick-card-header">
                <div><strong>Cari Mobil Impian-Mu</strong><span>Filter cepat seperti marketplace mobil profesional</span></div>
                <span class="badge badge-red">Cepat & Presisi</span>
              </div>
              <div class="quick-fields quick-fields--four">
                ${quickCombobox({ id: 'quickBrand', label: 'Merek', placeholder: 'Semua Merek', searchable: true, options: unique('brand').map(item => ({ value: item, label: item })) })}
                ${quickCombobox({ id: 'quickBudget', label: 'Budget Maksimum', placeholder: 'Semua Harga', options: [
                  { value: '150000000', label: '≤ Rp 150 Juta' },
                  { value: '200000000', label: '≤ Rp 200 Juta' },
                  { value: '350000000', label: '≤ Rp 350 Juta' }
                ] })}
                ${quickCombobox({ id: 'quickLocation', label: 'Lokasi', placeholder: 'Semua Lokasi', searchable: true, options: locationOptions().map(item => ({ value: item, label: item })) })}
                ${quickCombobox({ id: 'quickTrans', label: 'Transmisi', placeholder: 'Semua', options: [
                  { value: 'Automatic', label: 'Automatic' },
                  { value: 'Manual', label: 'Manual' }
                ] })}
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
          <div class="section-head">
            <div><h2 class="dealer-prime-logo" aria-label="Dealer Prime"><span>Dealer Pr</span><span class="dealer-prime-logo__i">i</span><span>me</span></h2><p class="section-subtitle">Dealer dengan rating dan ketersediaan unit terbaik.</p></div>
            <button class="link-button dealer-link-button" data-nav="dealers">Tampilkan Semua →</button>
          </div>
          <div class="cards-grid dealer-card-grid">${dealers.map(dealerCard).join('')}</div>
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
      appState.catalogMode = 'used';
      saveState();
      navigate('catalog');
    });
    $('#mobileQuickFilterToggle')?.addEventListener('click', () => {
      const searchCard = $('#homeQuickSearch');
      const isOpen = searchCard.classList.toggle('is-open');
      $('#mobileQuickFilterToggle').setAttribute('aria-expanded', String(isOpen));
    });
    bindQuickComboboxes(view);
    bindHeroPromoCarousel(view);
    bindCarActions(view);
  }

  function bindQuickComboboxes(root = document) {
    $$('.quick-combobox', root).forEach(combo => {
      const trigger = $('.quick-combobox__trigger', combo);
      const hidden = $(`#${combo.dataset.quickCombobox}`, root);
      const search = $('.quick-combobox__search', combo);
      const options = $$('.quick-combobox__options button', combo);
      if (!trigger || !hidden) return;

      trigger.addEventListener('click', event => {
        event.stopPropagation();
        const isOpen = combo.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', String(isOpen));
        $$('.quick-combobox.is-open', root).forEach(other => {
          if (other !== combo) {
            other.classList.remove('is-open');
            $('.quick-combobox__trigger', other)?.setAttribute('aria-expanded', 'false');
          }
        });
        document.body.classList.toggle('quick-combobox-open', isOpen);
        if (isOpen && search) setTimeout(() => search.focus(), 0);
      });

      combo.addEventListener('click', event => {
        if (event.target !== combo || !combo.classList.contains('is-open')) return;
        combo.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('quick-combobox-open');
      });

      search?.addEventListener('input', () => {
        const q = search.value.trim().toLowerCase();
        options.forEach(option => {
          option.hidden = q && !option.textContent.toLowerCase().includes(q);
        });
      });

      options.forEach(option => option.addEventListener('click', event => {
        event.stopPropagation();
        hidden.value = option.dataset.value || '';
        $('.quick-combobox__trigger span', combo).textContent = option.textContent;
        options.forEach(item => item.classList.toggle('is-selected', item === option));
        combo.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('quick-combobox-open');
        if (search) {
          search.value = '';
          options.forEach(item => item.hidden = false);
        }
      }));
    });
  }

  function bindHeroPromoCarousel(root) {
    const carousel = $('.hero-promo-carousel', root);
    if (!carousel) return;
    const slides = $$('.hero-promo-slide', carousel);
    let activeIndex = 0;
    let timer = null;

    const showSlide = index => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => slide.classList.toggle('is-active', slideIndex === activeIndex));
    };
    const restartTimer = () => {
      clearInterval(timer);
      timer = setInterval(() => showSlide(activeIndex + 1), 5200);
    };

    $$('[data-promo-nav]', carousel).forEach(button => button.addEventListener('click', () => {
      showSlide(activeIndex + (button.dataset.promoNav === 'next' ? 1 : -1));
      restartTimer();
    }));
    carousel.addEventListener('mouseenter', () => clearInterval(timer));
    carousel.addEventListener('mouseleave', restartTimer);
    restartTimer();
  }

  function unique(key) {
    return [...new Set(cars.map(car => car[key]))].sort();
  }

  function renderCatalog() {
    const list = filteredCars();
    const view = $('#view-catalog');
    const isNewCatalog = appState.catalogMode === 'new';
    const catalogLabel = isNewCatalog ? 'Mobil Baru' : 'Mobil Bekas';
    const yearOptions = unique('year').sort((a, b) => b - a);
    const rangeLimits = {
      price: { min: 0, max: Math.max(...cars.map(car => car.loanPrice)), step: 1000000 }
    };
    view.innerHTML = `
      <div class="container catalog-page">
        <div class="breadcrumb"><span>Beranda</span><span>›</span><strong>${catalogLabel}</strong></div>
        <div class="catalog-hero"><div><h1>${catalogLabel}</h1><p>${isNewCatalog ? 'Unit mobil baru belum tersedia di GARASI.' : 'Temukan mobil bekas berkualitas dari dealer rekanan GARASI.'}</p></div><div class="badge badge-red">${isNewCatalog ? 'Mobil Baru' : 'Mobil Bekas Berkualitas di GARASI aja'}</div></div>
        <button class="btn btn-outline filter-toggle" id="filterToggle">☰ Tampilkan Filter</button>
        <div class="catalog-layout">
          <aside class="filter-panel" id="filterPanel">
            <div class="filter-head"><div><h2>Cari Mobil Impian-Mu</h2><p>Atur preferensi unit secara cepat dan presisi.</p></div><button type="button" class="filter-close" id="filterClose" aria-label="Tutup filter">×</button></div>
            <div class="filter-scroll">
              ${quickCombobox({ id: 'filterDealerType', label: 'Tipe Dealer', placeholder: 'Semua dealer', value: appState.filters.dealerType, options: [
                { value: 'Garasi Dealer', label: 'Dealer SiMerah' },
                { value: 'Garasi SimasFin', label: 'Dealer SimasFin' }
              ] })}
              <div class="filter-section field"><label>Kata Kunci</label><input id="filterQ" value="${escapeHTML(appState.filters.q)}" placeholder="Sigra, Avanza, Fortuner"></div>
              ${quickCombobox({ id: 'filterLocation', label: 'Lokasi', placeholder: 'Semua lokasi', searchable: true, value: appState.filters.location, fieldClass: 'filter-section', options: locationOptions().map(item => ({ value: item, label: item })) })}
              ${rangeControl({ label: 'Rentang Harga', minId: 'filterMinPrice', maxId: 'filterMaxPrice', minValue: appState.filters.minPrice, maxValue: appState.filters.maxPrice, minLimit: rangeLimits.price.min, maxLimit: rangeLimits.price.max, step: rangeLimits.price.step, prefix: 'Rp ' })}
              ${quickCombobox({ id: 'filterBrand', label: 'Merek Mobil', placeholder: 'Semua merek', searchable: true, value: appState.filters.brand, fieldClass: 'filter-section', options: unique('brand').map(item => ({ value: item, label: item })) })}
              ${quickCombobox({ id: 'filterType', label: 'Tipe Mobil', placeholder: 'Semua tipe', value: appState.filters.type, fieldClass: 'filter-section', options: unique('type').map(item => ({ value: item, label: item })) })}
              <div class="filter-section"><label class="filter-label">Tahun Minimal - Tahun Maksimal</label><div class="range-fields combobox-range-fields">${quickCombobox({ id: 'filterMinYear', label: 'Tahun min', placeholder: 'Min', value: appState.filters.minYear, options: yearOptions.map(item => ({ value: item, label: item })) })}${quickCombobox({ id: 'filterMaxYear', label: 'Tahun max', placeholder: 'Max', value: appState.filters.maxYear, options: yearOptions.map(item => ({ value: item, label: item })) })}</div></div>
              ${quickCombobox({ id: 'filterTrans', label: 'Transmisi', placeholder: 'Semua transmisi', value: appState.filters.trans, fieldClass: 'filter-section', options: [
                { value: 'Automatic', label: 'Automatic' },
                { value: 'Manual', label: 'Manual' }
              ] })}
              ${rangeChecklist({ title: 'Range Kilometer', name: 'filterKmRanges', options: filterRanges.km, selected: appState.filters.kmRanges })}
              ${rangeChecklist({ title: 'Range Cicilan', name: 'filterMonthlyRanges', options: filterRanges.monthly, selected: appState.filters.monthlyRanges })}
              ${rangeChecklist({ title: 'Range Bayar Pertama (TDP)', name: 'filterTdpRanges', options: filterRanges.tdp, selected: appState.filters.tdpRanges })}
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
            ${list.length ? `<div class="catalog-grid ${appState.catalogView === 'list' ? 'is-list' : ''}">${list.map(carCard).join('')}</div><div class="pagination"><button>‹</button><button class="is-active">1</button><button>2</button><button>3</button><button>›</button></div>` : `<div class="empty-state"><div><div class="empty-illustration">🔎</div><h3>Mobil tidak ditemukan</h3><p>${isNewCatalog ? 'Saat ini belum ada unit mobil baru yang tersedia.' : 'Coba ubah filter atau reset pencarian.'}</p>${isNewCatalog ? '' : '<button class="btn btn-primary" id="emptyReset">Reset Filter</button>'}</div></div>`}
          </main>
        </div>
      </div>`;

    $('#filterToggle')?.addEventListener('click', () => $('#filterPanel').classList.toggle('is-open'));
    $('#filterClose')?.addEventListener('click', () => $('#filterPanel').classList.remove('is-open'));
    $('#applyFilter').addEventListener('click', applyFilters);
    $('#resetFilter').addEventListener('click', resetFilters);
    $('#emptyReset')?.addEventListener('click', resetFilters);
    $('#sortSelect').addEventListener('change', event => { appState.sort = event.target.value; saveState(); renderCatalog(); });
    $('#gridView').addEventListener('click', () => { appState.catalogView = 'grid'; renderCatalog(); });
    $('#listView').addEventListener('click', () => { appState.catalogView = 'list'; renderCatalog(); });
    bindQuickComboboxes(view);
    bindRangeControls(view);
    $$('[data-remove-filter]', view).forEach(button => button.addEventListener('click', () => {
      appState.filters[button.dataset.removeFilter] = ['kmRanges', 'monthlyRanges', 'tdpRanges'].includes(button.dataset.removeFilter) ? [] : '';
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
      minYear: $('#filterMinYear').value,
      maxYear: $('#filterMaxYear').value,
      kmRanges: checkedValues('filterKmRanges'),
      monthlyRanges: checkedValues('filterMonthlyRanges'),
      tdpRanges: checkedValues('filterTdpRanges')
    };
    saveState();
    renderCatalog();
  }

  function resetFilters() {
    resetCatalogState();
    renderCatalog();
  }

  function resetCatalogState(mode = appState.catalogMode || 'used') {
    appState.filters = defaultFilters();
    appState.sort = 'recommended';
    appState.catalogMode = mode;
    saveState();
  }

  function activeFilterChips() {
    const entries = Object.entries(normalizeFilters(appState.filters || {})).filter(([key, value]) => Array.isArray(value) ? value.length : value && value !== false);
    if (!entries.length) return '<span class="hint">Belum ada filter aktif.</span>';
    const labels = { q: 'Keyword', brand: 'Merek', location: 'Lokasi', trans: 'Transmisi', type: 'Tipe', dealerType: 'Dealer', minPrice: 'Harga Min', maxPrice: 'Harga Max', minYear: 'Tahun Min', maxYear: 'Tahun Max', kmRanges: 'KM', monthlyRanges: 'Cicilan', tdpRanges: 'TDP' };
    return entries.map(([key, value]) => {
      const rangeMap = { kmRanges: filterRanges.km, monthlyRanges: filterRanges.monthly, tdpRanges: filterRanges.tdp };
      const dealerTypeLabel = { 'Garasi Dealer': 'Dealer SiMerah', 'Garasi SimasFin': 'Dealer SimasFin' };
      const formatted = rangeMap[key]
        ? value.map(id => rangeMap[key].find(option => option.id === id)?.label).filter(Boolean).join(', ')
        : ['minPrice','maxPrice'].includes(key)
        ? rupiah(numberOnly(value))
        : key === 'dealerType'
        ? dealerTypeLabel[value] || value
        : value;
      return `<span class="chip">${labels[key] || key}: ${formatted}<button type="button" data-remove-filter="${key}">×</button></span>`;
    }).join('');
  }

  function bindRangeControls(root) {
    $$('.dual-range', root).forEach(group => {
      const minInput = $(`#${group.dataset.minInput}`, root);
      const maxInput = $(`#${group.dataset.maxInput}`, root);
      const minRange = $('[data-range-role="min"]', group);
      const maxRange = $('[data-range-role="max"]', group);
      const caption = $('.range-caption', group);
      const prefix = group.dataset.prefix || '';
      const suffix = group.dataset.suffix || '';
      const format = value => formatRangeLabel(value, prefix, suffix);
      const syncCaption = () => {
        const minValue = Number(minRange.value);
        const maxValue = Number(maxRange.value);
        caption.innerHTML = `<span>${format(minValue)}</span><span>${format(maxValue)}</span>`;
      };
      const syncInput = event => {
        if (Number(minRange.value) > Number(maxRange.value)) {
          if (event.target === minRange) maxRange.value = minRange.value;
          else minRange.value = maxRange.value;
        }
        minInput.value = formatRangeInputValue(minRange.value, prefix);
        maxInput.value = formatRangeInputValue(maxRange.value, prefix);
        syncCaption();
      };
      const syncRange = () => {
        if (minInput.value) minRange.value = numberOnly(minInput.value);
        if (maxInput.value) maxRange.value = numberOnly(maxInput.value);
        if (Number(minRange.value) > Number(maxRange.value)) maxRange.value = minRange.value;
        syncCaption();
      };
      const formatInput = event => {
        const formatted = formatRangeInputValue(event.target.value, prefix);
        event.target.value = formatted;
        if (formatted) event.target.setSelectionRange(formatted.length, formatted.length);
      };
      minRange.addEventListener('input', syncInput);
      maxRange.addEventListener('input', syncInput);
      minInput.addEventListener('input', event => { syncRange(); formatInput(event); });
      maxInput.addEventListener('input', event => { syncRange(); formatInput(event); });
      minInput.addEventListener('blur', formatInput);
      maxInput.addEventListener('blur', formatInput);
      syncCaption();
    });
  }

  function escapeHTML(value) {
    return String(value || '').replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[char]));
  }

  function whatsappUnitUrl(car) {
    const message = `Halo, saya tertarik dengan salah satu unit kendaraan di GARASI dengan detail berikut:

Nama Kendaraan: ${car.title}

Mohon informasi mengenai ketersediaan unit saat ini serta persyaratan untuk pengajuan kreditnya. Terima kasih banyak.`;
    return `https://wa.me/6287793577035?text=${encodeURIComponent(message)}`;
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
          <div class="gallery-card">
            <div class="gallery-main">
              <img src="${galleryImages[appState.galleryIndex]}" alt="${car.title}">
              <button class="gallery-nav prev" id="galleryPrev">‹</button><button class="gallery-nav next" id="galleryNext">›</button>
              <span class="gallery-count">${appState.galleryIndex + 1}/${galleryImages.length}</span>
            </div>
            <div class="thumb-row">${galleryImages.map((img, index) => `<button class="${index === appState.galleryIndex ? 'is-active' : ''}" data-thumb="${index}"><img src="${img}" alt="Foto ${index + 1}"></button>`).join('')}</div>
            <div class="dealer-strip">
              <div class="dealer-strip__left"><div class="dealer-avatar">🏬</div><div><h3>${car.dealer}</h3><p>${car.location}</p><div class="dealer-strip__badges">${dealerTypeChip(car.dealerType, 'dealer-chip-badge dealer-strip-chip')} ${car.certified ? '<span class="badge badge-certified">Terverifikasi GARASI</span>' : ''}</div></div></div>
              <div class="detail-actions"><button class="btn btn-outline" id="openDealerCatalog">Lihat Katalog Dealer</button></div>
            </div>
          </div>

          <aside class="detail-side">
            <div class="finance-card">
              <h1 class="detail-title">${car.title}</h1>
              <div class="detail-actions">
                <button class="btn btn-outline" data-action="favorite" data-id="${car.id}">${appState.favorites.includes(car.id) ? '♥ Favorit' : '♡ Favorit'}</button>
                <button class="btn btn-outline" id="shareCar"><svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.2253 5.11211C13.2253 3.34877 14.6628 1.91798 16.4338 1.91798C16.8543 1.91685 17.2709 1.99858 17.6598 2.15851C18.0487 2.31844 18.4023 2.55343 18.7003 2.85006C18.9984 3.14669 19.235 3.49913 19.3968 3.88727C19.5586 4.2754 19.6424 4.6916 19.6432 5.11211C19.6432 6.8764 18.2057 8.30719 16.4338 8.30719C16.0089 8.3075 15.5881 8.22346 15.1959 8.05994C14.8038 7.89642 14.4479 7.65668 14.1491 7.35461L9.70723 10.3791C9.83071 10.9953 9.77005 11.6343 9.53281 12.2162L14.4031 15.4171C14.9769 14.9495 15.6946 14.6946 16.4347 14.6954C16.8552 14.6944 17.2718 14.7763 17.6607 14.9363C18.0495 15.0964 18.403 15.3315 18.701 15.6282C18.9989 15.9249 19.2355 16.2774 19.3972 16.6656C19.5589 17.0538 19.6425 17.47 19.6432 17.8905C19.6432 19.6539 18.2057 21.0846 16.4338 21.0846C16.0134 21.0857 15.5969 21.0038 15.2081 20.8438C14.8193 20.6839 14.4658 20.4488 14.1679 20.1522C13.8699 19.8556 13.6333 19.5032 13.4716 19.1151C13.3098 18.7271 13.2262 18.3109 13.2253 17.8905C13.2245 17.4426 13.3189 16.9997 13.5022 16.591L8.67031 13.418C8.08498 13.9265 7.33541 14.2059 6.56006 14.2048C6.13956 14.2058 5.72298 14.1239 5.33413 13.9639C4.94528 13.8038 4.59177 13.5687 4.29381 13.272C3.99584 12.9753 3.75927 12.6228 3.59759 12.2346C3.43592 11.8464 3.35232 11.4302 3.35156 11.0097C3.35244 10.5893 3.43614 10.1731 3.59787 9.78507C3.7596 9.397 3.9962 9.0446 4.29415 8.74798C4.59209 8.45137 4.94556 8.21635 5.33435 8.05637C5.72314 7.89638 6.13964 7.81456 6.56006 7.81556C7.57973 7.81556 8.48631 8.28802 9.07377 9.02402L13.3796 6.09248C13.2769 5.77585 13.2248 5.44498 13.2253 5.11211Z" fill="black"/></svg> Bagikan</button>
                <button class="btn btn-outline" data-action="compare" data-id="${car.id}">⇄ Bandingkan</button>
                <a class="btn btn-success btn-whatsapp-unit" href="${whatsappUnitUrl(car)}" target="_blank" rel="noreferrer"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:middle"><path d="M15.8776 4.09301C15.1135 3.32144 14.2035 2.70965 13.2005 2.29332C12.1976 1.87698 11.1218 1.66442 10.0359 1.66801C5.48594 1.66801 1.7776 5.37635 1.7776 9.92635C1.7776 11.3847 2.16094 12.8013 2.8776 14.0513L1.71094 18.3347L6.08594 17.1847C7.29427 17.843 8.6526 18.193 10.0359 18.193C14.5859 18.193 18.2943 14.4847 18.2943 9.93468C18.2943 7.72635 17.4359 5.65135 15.8776 4.09301ZM10.0359 16.793C8.8026 16.793 7.59427 16.4597 6.53594 15.8347L6.28594 15.6847L3.68594 16.368L4.3776 13.8347L4.21094 13.5763C3.52556 12.4822 3.16171 11.2174 3.16094 9.92635C3.16094 6.14301 6.24427 3.05968 10.0276 3.05968C11.8609 3.05968 13.5859 3.77635 14.8776 5.07635C15.5173 5.7129 16.0242 6.47013 16.369 7.30412C16.7137 8.13811 16.8894 9.03225 16.8859 9.93468C16.9026 13.718 13.8193 16.793 10.0359 16.793ZM13.8026 11.6597C13.5943 11.5597 12.5776 11.0597 12.3943 10.9847C12.2026 10.918 12.0693 10.8847 11.9276 11.0847C11.7859 11.293 11.3943 11.7597 11.2776 11.893C11.1609 12.0347 11.0359 12.0513 10.8276 11.943C10.6193 11.843 9.9526 11.618 9.16927 10.918C8.5526 10.368 8.14427 9.69301 8.01927 9.48468C7.9026 9.27635 8.0026 9.16801 8.11094 9.05968C8.2026 8.96801 8.31927 8.81801 8.41927 8.70135C8.51927 8.58468 8.56094 8.49301 8.6276 8.35968C8.69427 8.21801 8.66094 8.10135 8.61094 8.00135C8.56094 7.90135 8.14427 6.88468 7.9776 6.46801C7.81094 6.06801 7.63594 6.11801 7.51094 6.10968H7.11094C6.96927 6.10968 6.7526 6.15968 6.56094 6.36801C6.3776 6.57635 5.84427 7.07635 5.84427 8.09301C5.84427 9.10968 6.58594 10.093 6.68594 10.2263C6.78594 10.368 8.14427 12.4513 10.2109 13.343C10.7026 13.5597 11.0859 13.6847 11.3859 13.7763C11.8776 13.9347 12.3276 13.9097 12.6859 13.8597C13.0859 13.8013 13.9109 13.3597 14.0776 12.8763C14.2526 12.393 14.2526 11.9847 14.1943 11.893C14.1359 11.8013 14.0109 11.7597 13.8026 11.6597Z" fill="white"/></svg> Tanyakan Unit</a>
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
              <div class="recommend-row">${cars.filter(x => x.id !== car.id).slice(0, 3).map(carCard).join('')}</div>
            </div>
          </div>
        </div>
      </div>`;

    $('#galleryPrev').addEventListener('click', () => { appState.galleryIndex = (appState.galleryIndex + galleryImages.length - 1) % galleryImages.length; renderDetail(); });
    $('#galleryNext').addEventListener('click', () => { appState.galleryIndex = (appState.galleryIndex + 1) % galleryImages.length; renderDetail(); });
    $$('[data-thumb]', view).forEach(btn => btn.addEventListener('click', () => { appState.galleryIndex = Number(btn.dataset.thumb); renderDetail(); }));
    $('#tdpInput').addEventListener('input', event => {
      const input = event.target;
      const wasFocused = document.activeElement === input;
      const selectionEnd = typeof input.selectionEnd === 'number' ? input.selectionEnd : input.value.length;
      const scrollTop = window.scrollY;
      const digitIndex = String(input.value).slice(0, selectionEnd).replace(/\D/g, '').length;

      const raw = numberOnly(input.value);
      appState.finance.tdp = raw;
      input.value = raw ? new Intl.NumberFormat('id-ID').format(raw) : '';
      saveState();
      renderDetail();

      if (wasFocused) {
        const nextInput = $('#tdpInput');
        nextInput.focus({ preventScroll: true });
        const formatted = nextInput.value;
        let newCaret = formatted.length;
        if (digitIndex < String(raw).length) {
          let count = 0;
          newCaret = formatted.length;
          for (let i = 0; i < formatted.length; i += 1) {
            if (/\d/.test(formatted[i])) {
              count += 1;
            }
            if (count === digitIndex) {
              newCaret = i + 1;
              break;
            }
          }
        }
        nextInput.setSelectionRange(newCaret, newCaret);
        window.scrollTo({ top: scrollTop, left: window.scrollX });
      }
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


  function renderDealers() {
    const location = appState.dealerLocation || '';
    const locations = dealerLocationOptions();
    const filteredDealers = location ? dealers.filter(dealer => cityFromLocation(dealer.location) === location) : dealers;
    const view = $('#view-dealers');
    view.innerHTML = `
      <div class="dealers-page">
        <section class="dealers-hero">
          <div class="container">
            <div>
              <h1 class="dealer-prime-logo" aria-label="Dealer Prime"><span>Dealer Pr</span><span class="dealer-prime-logo__i">i</span><span>me</span></h1>
              <p>Temukan dealer rekanan terkurasi berdasarkan lokasi dan ketersediaan unit.</p>
            </div>
            <div class="dealers-filter">
              <label for="dealerLocationSearch">Lokasi</label>
              <div class="dealer-location-combobox" id="dealerLocationCombobox">
                <button type="button" class="dealer-location-trigger" id="dealerLocationTrigger" aria-haspopup="listbox" aria-expanded="false">
                  <span>${location || 'Semua Lokasi'}</span>
                  <b aria-hidden="true"></b>
                </button>
                <div class="dealer-location-menu" id="dealerLocationMenu">
                  <input id="dealerLocationSearch" type="search" placeholder="Cari lokasi" autocomplete="off">
                  <div class="dealer-location-options" id="dealerLocationOptions" role="listbox">
                    <button type="button" class="${!location ? 'is-selected' : ''}" data-location-option="" role="option">Semua Lokasi</button>
                    ${locations.map(item => `<button type="button" class="${item === location ? 'is-selected' : ''}" data-location-option="${item}" role="option">${item}</button>`).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="container dealers-list-section">
          <div class="dealer-list-head">
            <div>
              <h2>${filteredDealers.length} Dealer Prime</h2>
              <p>${location ? `Menampilkan dealer di ${location}.` : 'Semua dealer rekanan aktif GARASI.'}</p>
            </div>
            ${location ? '<button class="link-button" id="resetDealerLocation">Reset Filter</button>' : ''}
          </div>
          <div class="cards-grid dealer-card-grid dealer-card-grid--page">${filteredDealers.map(dealerCard).join('')}</div>
          ${!filteredDealers.length ? `<div class="empty-state"><div><h3>Dealer tidak ditemukan</h3><p>Coba pilih lokasi lain.</p></div></div>` : ''}
        </section>
      </div>`;
    bindDealerLocationSearch();
    $('#resetDealerLocation')?.addEventListener('click', () => {
      appState.dealerLocation = '';
      saveState();
      renderDealers();
    });
  }

  function bindDealerLocationSearch() {
    const combobox = $('#dealerLocationCombobox');
    const trigger = $('#dealerLocationTrigger');
    const menu = $('#dealerLocationMenu');
    const input = $('#dealerLocationSearch');
    const optionsWrap = $('#dealerLocationOptions');
    if (!combobox || !trigger || !menu || !input || !optionsWrap) return;

    const closeMenu = () => {
      combobox.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('quick-combobox-open');
      input.value = '';
      $$('.dealer-location-options button', optionsWrap).forEach(button => button.hidden = false);
    };
    const openMenu = () => {
      combobox.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      document.body.classList.add('quick-combobox-open');
      setTimeout(() => input.focus(), 0);
    };

    trigger.addEventListener('click', event => {
      event.stopPropagation();
      combobox.classList.contains('is-open') ? closeMenu() : openMenu();
    });
    combobox.addEventListener('click', event => {
      if (event.target === combobox && combobox.classList.contains('is-open')) closeMenu();
    });
    menu.addEventListener('click', event => event.stopPropagation());
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      $$('.dealer-location-options button', optionsWrap).forEach(button => {
        button.hidden = q && !button.textContent.toLowerCase().includes(q);
      });
    });
    optionsWrap.addEventListener('click', event => {
      const option = event.target.closest('[data-location-option]');
      if (!option) return;
      appState.dealerLocation = option.dataset.locationOption;
      document.body.classList.remove('quick-combobox-open');
      saveState();
      renderDealers();
    });
    document.addEventListener('click', event => {
      if (!combobox.contains(event.target)) closeMenu();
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
    const q = ($('#dealerSearch')?.value || '').trim().toLowerCase();
    let dealerCars = cars.filter(car => car.dealer === dealer.name);
    if (q) dealerCars = dealerCars.filter(car => [car.title, car.brand, car.model, car.type, car.location].join(' ').toLowerCase().includes(q));
    const view = $('#view-dealer');
    let dealerSort = null;
    const filterDealerCars = () => {
      const keyword = ($('#dealerSearch')?.value || '').trim().toLowerCase();
      let nextCars = cars.filter(car => car.dealer === dealer.name);
      if (keyword) nextCars = nextCars.filter(car => [car.title, car.brand, car.model, car.type, car.location].join(' ').toLowerCase().includes(keyword));
      if (dealerSort) nextCars.sort(dealerSort);
      return nextCars;
    };
    const updateDealerInventory = () => {
      const nextCars = filterDealerCars();
      const grid = $('.dealer-grid');
      const title = $('#dealerInventoryTitle');
      const empty = $('#dealerEmptyState');
      if (title) title.textContent = `Menampilkan ${nextCars.length} Mobil Keren untuk Mu`;
      if (grid) {
        grid.innerHTML = nextCars.map(carCard).join('');
        bindCarActions(grid);
      }
      if (empty) {
        empty.innerHTML = !nextCars.length ? `<div class="empty-state"><div><div class="empty-illustration">🚗</div><h3>Unit tidak ditemukan</h3><p>Coba kata kunci lain atau lihat katalog utama.</p></div></div>` : '';
      }
    };
    view.innerHTML = `
      <div class="dealer-dashboard">
        <section class="dealer-hero-banner">
          <div class="container">
            <div class="breadcrumb light"><button class="back-link" data-nav="home">←</button><span>Beranda</span><span>›</span><strong>Top Dealer: ${dealer.name}</strong></div>
            <div class="dealer-profile-card">
              <img src="${dealer.img}" alt="${dealer.name}">
              <div>
                <div class="dealer-title-row"><h1>${dealer.name}</h1><span class="badge badge-certified">Terverifikasi GARASI</span></div>
                <p class="dealer-location">${dealer.location}</p>
                <p class="dealer-address">SouthCity Hive Unit 11, Jl Raya SouthCity Utara Lot 11, Pd Cabe Udik, Kec. Pamulang, Tangerang Selatan</p>
                <div class="dealer-stat-row"><span>★ ${dealer.rating} Rating</span><span>${dealer.units} Unit Aktif</span></div>
              </div>
            </div>
          </div>
        </section>
        <section class="container dealer-inventory">
          <div class="dealer-toolbar-card">
            <div>
              <h2 id="dealerInventoryTitle">Menampilkan ${dealerCars.length} Mobil Keren untuk Mu</h2>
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
          <div id="dealerEmptyState">${!dealerCars.length ? `<div class="empty-state"><div><div class="empty-illustration">🚗</div><h3>Unit tidak ditemukan</h3><p>Coba kata kunci lain atau lihat katalog utama.</p></div></div>` : ''}</div>
        </section>
      </div>`;
    $('#dealerSearch')?.addEventListener('input', updateDealerInventory);
    $('#dealerSortNewest')?.addEventListener('click', () => { dealerSort = (a,b)=>b.year-a.year; updateDealerInventory(); });
    $('#dealerSortLow')?.addEventListener('click', () => { dealerSort = (a,b)=>a.loanPrice-b.loanPrice; updateDealerInventory(); });
    $('#dealerSortHigh')?.addEventListener('click', () => { dealerSort = (a,b)=>b.loanPrice-a.loanPrice; updateDealerInventory(); });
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
            <button class="social-btn" id="googleAuth" type="button"><svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin-right:8px"><path opacity="0.987" fill-rule="evenodd" clip-rule="evenodd" d="M11.2672 1.65742C12.4 1.53086 13.0703 1.53086 14.2875 1.65742C16.4421 1.97632 18.4394 2.97224 19.9906 4.50117C18.9424 5.49201 17.9079 6.49731 16.8875 7.5168C14.9333 5.86055 12.7521 5.47826 10.3438 6.36992C8.57708 7.18242 7.34688 8.49909 6.65313 10.3199C5.51944 9.47591 4.40052 8.61223 3.29688 7.7293C3.22018 7.68892 3.13258 7.67414 3.04688 7.68711C4.8 4.3069 7.53958 2.29648 11.2656 1.65586" fill="#F44336"/><path opacity="0.997" fill-rule="evenodd" clip-rule="evenodd" d="M3.04102 7.68662C3.12956 7.67308 3.21341 7.68714 3.29258 7.72881C4.39623 8.61175 5.51514 9.47542 6.64883 10.3194C6.47043 11.0289 6.35798 11.7533 6.31289 12.4835C6.35144 13.1897 6.46341 13.883 6.64883 14.5632L3.12539 17.3679C1.59102 14.1616 1.56289 10.9345 3.04102 7.68662Z" fill="#FFC107"/><path opacity="0.999" fill-rule="evenodd" clip-rule="evenodd" d="M19.8172 20.7655C18.7201 19.798 17.5715 18.8904 16.3766 18.0468C17.5745 17.2009 18.3016 16.0405 18.5578 14.5655H12.6875V10.489C16.0729 10.4608 19.4568 10.4895 22.8391 10.5749C23.4807 14.0593 22.7396 17.2009 20.6156 19.9999C20.3631 20.2684 20.0955 20.5239 19.8172 20.7655Z" fill="#448AFF"/><path opacity="0.993" fill-rule="evenodd" clip-rule="evenodd" d="M6.64844 14.5654C7.92969 17.7498 10.2786 19.2363 13.6953 19.0248C14.6544 18.9138 15.574 18.5787 16.3797 18.0467C17.5755 18.8925 18.7224 19.7988 19.8203 20.7654C18.0807 22.3286 15.8627 23.2562 13.5281 23.3967C12.9977 23.4391 12.4648 23.4391 11.9344 23.3967C7.95729 22.9279 5.02083 20.9186 3.125 17.3686L6.64844 14.5654Z" fill="#43A047"/></svg>Google</button>
            ${!register ? `<button class="simetris-btn" id="simetrisAuth" type="button"><svg width="110" height="15" viewBox="0 0 152 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M27.9359 14.9789H30.1171C30.2652 14.9789 30.4396 14.9205 30.5863 14.818C32.4705 13.5011 34.0707 11.812 34.7498 9.58001C35.5028 6.81246 33.7111 4.93954 30.169 4.93954C26.6717 4.93954 21.6796 7.59093 19.5804 11.0279C19.5359 11.1008 19.5703 11.1604 19.6556 11.1604C19.741 11.1604 19.8443 11.1016 19.8896 11.0288C21.218 8.89212 24.6657 6.32986 28.4158 6.32986C29.7535 6.32986 32.2594 6.99219 31.677 9.79313C31.4614 10.8299 30.6397 12.5275 28.0118 14.2036C27.5596 14.492 27.495 14.9789 27.9359 14.9789Z" fill="white"/><path d="M30.3131 16.2576L33.7298 16.2576C33.8778 16.2576 34.0523 16.1991 34.1994 16.0971C36.7471 14.3321 38.9169 12.0626 39.8326 9.05372C40.8374 5.36091 38.4473 2.86183 33.7216 2.86183C29.0556 2.86183 22.3951 6.39965 19.5941 10.9857C19.5347 11.0829 19.5807 11.1624 19.6945 11.1624C19.8084 11.1624 19.9463 11.084 20.0067 10.9869C21.7792 8.13587 26.3792 4.71696 31.3824 4.71696C33.1671 4.71696 36.5103 5.60073 35.733 9.33809C35.4334 10.7782 34.2574 13.1739 30.3988 15.4981C29.9383 15.7754 29.8723 16.2576 30.3131 16.2576Z" fill="white"/><path d="M33.3122 18.0234H38.4296C38.5777 18.0234 38.752 17.9648 38.8997 17.8632C42.3612 15.4805 45.3162 12.411 46.5584 8.33091C47.9112 3.36241 44.6981 -4.57352e-07 38.3433 0C32.0687 4.51572e-07 23.1105 4.76005 19.3419 10.9305C19.2621 11.0612 19.3239 11.1681 19.477 11.1681C19.6301 11.1681 19.8155 11.0627 19.8968 10.932C22.2815 7.09609 28.4688 2.496 35.1969 2.496C37.5968 2.496 42.0922 3.68507 41.0454 8.71351C40.6302 10.7078 38.9661 14.0639 33.4056 17.2752C32.9398 17.5443 32.8714 18.0234 33.3122 18.0234Z" fill="white"/><path d="M18.9279 5.19784H16.7467C16.5987 5.19784 16.4242 5.25625 16.2775 5.35875C14.3933 6.67569 12.7932 8.36475 12.114 10.5967C11.3611 13.3643 13.1527 15.2372 16.6948 15.2372C20.1921 15.2372 25.1842 12.5858 27.2835 9.14883C27.3279 9.07599 27.2935 9.01638 27.2082 9.01638C27.1228 9.01638 27.0195 9.07514 26.9742 9.14797C25.6458 11.2846 22.1981 13.8469 18.448 13.8469C17.1103 13.8469 14.6044 13.1846 15.1868 10.3836C15.4024 9.34685 16.2242 7.64929 18.852 5.97321C19.3042 5.68478 19.3688 5.19784 18.9279 5.19784Z" fill="white"/><path d="M16.5507 3.91915L13.134 3.91915C12.986 3.91915 12.8116 3.9777 12.6644 4.07968C10.1167 5.8447 7.94688 8.11413 7.03124 11.123C6.02639 14.8158 8.41651 17.3149 13.1422 17.3149C17.8082 17.3149 24.4687 13.7771 27.2697 9.19103C27.3291 9.09384 27.2832 9.01432 27.1693 9.01432C27.0554 9.01432 26.9176 9.09271 26.8571 9.18987C25.0846 12.0409 20.4846 15.4598 15.4814 15.4598C13.6967 15.4598 10.3535 14.576 11.1308 10.8387C11.4304 9.39851 12.6064 7.00283 16.465 4.6787C16.9255 4.40134 16.9915 3.91915 16.5507 3.91915Z" fill="white"/><path d="M13.5516 2.15334L8.43418 2.15334C8.28609 2.15334 8.11177 2.21197 7.96414 2.31359C4.50265 4.69626 1.54763 7.76576 0.305407 11.8458C-1.04739 16.8144 2.16567 20.1768 8.52054 20.1768C14.7951 20.1768 23.7534 15.4167 27.5219 9.24629C27.6017 9.1156 27.5399 9.00866 27.3868 9.00866C27.2337 9.00866 27.0483 9.11408 26.9671 9.24474C24.5823 13.0807 18.395 17.6808 11.667 17.6808C9.267 17.6808 4.77158 16.4917 5.81844 11.4632C6.23362 9.46898 7.89776 6.1129 13.4582 2.90153C13.924 2.63251 13.9924 2.15334 13.5516 2.15334Z" fill="white"/><path d="M53.6488 17.8258C52.4776 17.8258 51.3926 17.7397 50.3936 17.5675C49.4119 17.3952 48.6713 17.1886 48.1719 16.9474L48.9986 12.9948C49.3603 13.2014 49.7994 13.3823 50.3161 13.5373C50.8501 13.6923 51.3754 13.8129 51.892 13.899C52.426 13.9851 52.8738 14.0281 53.2354 14.0281C53.6316 14.0281 53.9588 14.0195 54.2172 14.0023C54.4927 13.9851 54.6477 13.899 54.6822 13.744C54.7166 13.6062 54.6047 13.4942 54.3463 13.4081C54.088 13.322 53.7521 13.2273 53.3388 13.1239C52.9426 13.0206 52.5379 12.8914 52.1246 12.7364C51.2806 12.392 50.652 12.0217 50.2386 11.6255C49.8253 11.2122 49.6186 10.6697 49.6186 9.99796C49.6186 9.86017 49.6272 9.71378 49.6444 9.55877C49.6617 9.40376 49.6875 9.24015 49.7219 9.06791C50.0147 7.75897 50.7381 6.76864 51.892 6.09695C53.046 5.40803 54.8113 5.06357 57.1881 5.06357C57.7393 5.06357 58.3335 5.09801 58.9707 5.1669C59.608 5.21857 60.2108 5.28746 60.7791 5.37358C61.3475 5.45969 61.7867 5.56303 62.0967 5.68359L61.27 9.61044C60.7705 9.36932 60.2108 9.18848 59.5907 9.06791C58.9879 8.93013 58.4454 8.86124 57.9632 8.86124C57.722 8.86124 57.4551 8.86985 57.1623 8.88707C56.8867 8.88707 56.6456 8.91291 56.4389 8.96458C56.2322 8.99902 56.1117 9.07653 56.0772 9.19709C56.06 9.36932 56.3011 9.5071 56.8006 9.61044C57.3001 9.69656 57.8512 9.83434 58.454 10.0238C59.4185 10.3338 60.116 10.7041 60.5466 11.1347C60.9772 11.548 61.1925 12.0819 61.1925 12.7364C61.1925 12.8914 61.1753 13.055 61.1408 13.2273C61.1236 13.3823 61.0977 13.5545 61.0633 13.744C60.7877 15.0012 60.0644 16.0002 58.8932 16.7408C57.7393 17.4641 55.9911 17.8258 53.6488 17.8258Z" fill="white"/><path d="M64.4089 4.31436L65.3131 0H71.586L70.6818 4.31436H64.4089ZM61.6139 17.5675L63.2415 9.81712L63.7114 7.62118L64.2151 5.32191H70.4493L67.8659 17.5675H61.6139Z" fill="white"/><path d="M69.7068 17.5675L72.2902 5.32191H78.0771L78.0513 6.07111C78.6024 5.79554 79.2053 5.56303 79.8597 5.37358C80.5142 5.1669 81.2376 5.06357 82.0298 5.06357C83.3043 5.06357 84.1483 5.44247 84.5616 6.20028C85.1989 5.85582 85.8619 5.58026 86.5509 5.37358C87.257 5.1669 88.0579 5.06357 88.9535 5.06357C90.0558 5.06357 90.8825 5.33913 91.4336 5.89027C92.0019 6.42418 92.2861 7.19922 92.2861 8.21538C92.2861 8.64595 92.2345 9.13681 92.1311 9.68794L90.4777 17.5675H84.3549L85.8533 10.4371C85.8706 10.3683 85.8792 10.308 85.8792 10.2563C85.8964 10.1874 85.905 10.1357 85.905 10.1013C85.905 9.80851 85.7069 9.66211 85.3108 9.66211C85.018 9.66211 84.7511 9.77406 84.5099 9.99796L82.9082 17.5675H77.1471L78.6713 10.2821C78.6886 10.2132 78.6972 10.1271 78.6972 10.0238C78.6972 9.78267 78.5508 9.66211 78.258 9.66211C77.9135 9.66211 77.5863 9.81712 77.2763 10.1271L75.7004 17.5675H69.7068Z" fill="white"/><path d="M98.8091 17.8258C97.638 17.8258 96.5615 17.6364 95.5798 17.2575C94.6153 16.8786 93.8403 16.3188 93.2547 15.5782C92.6691 14.8376 92.3764 13.9162 92.3764 12.8139C92.3764 12.4006 92.428 11.9614 92.5314 11.4964C92.8241 10.1874 93.2806 9.0593 93.9006 8.11204C94.5378 7.14755 95.4162 6.39835 96.5357 5.86444C97.6552 5.33052 99.0933 5.06357 100.85 5.06357C102.021 5.06357 103.037 5.27024 103.899 5.68359C104.777 6.07972 105.449 6.63947 105.914 7.36284C106.396 8.06898 106.637 8.89569 106.637 9.84295C106.637 10.0324 106.62 10.2305 106.585 10.4371C106.568 10.6266 106.542 10.8247 106.508 11.0313L106.069 13.1239H97.9049C98.0944 13.4512 98.4302 13.7095 98.9125 13.899C99.3947 14.0712 100.187 14.1573 101.289 14.1573C102.064 14.1573 102.822 14.097 103.563 13.9765C104.321 13.8387 104.923 13.6923 105.371 13.5373L104.648 16.8958C103.235 17.5158 101.289 17.8258 98.8091 17.8258ZM98.5766 9.99796H101.393L101.444 9.76545C101.461 9.71378 101.47 9.63628 101.47 9.53294C101.47 9.32626 101.384 9.14542 101.212 8.99041C101.04 8.83541 100.73 8.7579 100.282 8.7579C99.765 8.7579 99.3689 8.86985 99.0933 9.09375C98.835 9.31765 98.6628 9.61905 98.5766 9.99796Z" fill="white"/><path d="M112.15 17.8258C110.755 17.8258 109.687 17.4986 108.946 16.8441C108.223 16.1724 107.861 15.2596 107.861 14.1056C107.861 13.6751 107.913 13.2273 108.016 12.7623L108.636 9.81712H107.164L108.119 5.32191H109.592L110.109 2.9193L116.619 1.65341L115.844 5.32191H118.35L117.265 9.81712H114.888L114.346 12.4264C114.328 12.4781 114.32 12.5384 114.32 12.6072C114.32 12.6589 114.32 12.702 114.32 12.7364C114.32 13.2531 114.656 13.5115 115.327 13.5115C115.878 13.5115 116.412 13.4253 116.929 13.2531L116.102 17.1283C115.517 17.3522 114.905 17.5244 114.268 17.645C113.648 17.7655 112.942 17.8258 112.15 17.8258Z" fill="white"/><path d="M116.935 17.5675L119.519 5.32191H125.642V6.01944C126.141 5.77832 126.77 5.56303 127.528 5.37358C128.303 5.1669 129.086 5.06357 129.879 5.06357L128.801 10.1788C128.371 10.1788 128.024 10.1788 127.502 10.1788C126.98 10.1788 126.502 10.1788 125.978 10.1788C125.453 10.1788 125.094 10.1788 124.738 10.1788L123.187 17.5675H116.935Z" fill="white"/><path d="M132.044 4.31436L132.948 0H139.639L138.735 4.31436H132.044ZM129.757 17.5675L131.288 10.1788H129.602L131.153 5.32191H138.593L136.009 17.5675H129.757Z" fill="white"/><path d="M143.45 17.6837C142.278 17.6837 141.193 17.5976 140.194 17.4254C139.213 17.2532 138.472 17.0465 137.973 16.8054L138.799 12.8527C139.161 13.0593 139.6 13.2402 140.117 13.3952C140.651 13.5502 141.176 13.6708 141.693 13.7569C142.227 13.843 142.675 13.8861 143.036 13.8861C143.432 13.8861 143.76 13.8774 144.018 13.8602C144.294 13.843 144.449 13.7569 144.483 13.6019C144.517 13.4641 144.405 13.3521 144.147 13.266C143.889 13.1799 143.553 13.0852 143.14 12.9818C142.743 12.8785 142.339 12.7493 141.925 12.5943C141.081 12.2499 140.453 11.8796 140.039 11.4834C139.626 11.0701 139.419 10.5276 139.419 9.85587C139.419 9.71808 139.428 9.57169 139.445 9.41668C139.462 9.26167 139.488 9.09806 139.523 8.92583C139.816 7.61688 140.539 6.62655 141.693 5.95486C142.847 5.26594 144.612 4.92148 146.989 4.92148C147.54 4.92148 148.134 4.95592 148.771 5.02481C149.409 5.07648 150.012 5.14537 150.58 5.23149C151.148 5.3176 151.587 5.42094 151.897 5.5415L151.071 9.46835C150.571 9.22723 150.012 9.04639 149.392 8.92583C148.789 8.78804 148.246 8.71915 147.764 8.71915C147.523 8.71915 147.256 8.72776 146.963 8.74498C146.688 8.74498 146.446 8.77082 146.24 8.82249C146.033 8.85693 145.912 8.93444 145.878 9.055C145.861 9.22723 146.102 9.36501 146.601 9.46835C147.101 9.55447 147.652 9.69225 148.255 9.8817C149.219 10.1917 149.917 10.562 150.347 10.9926C150.778 11.4059 150.993 11.9399 150.993 12.5943C150.993 12.7493 150.976 12.913 150.942 13.0852C150.924 13.2402 150.899 13.4124 150.864 13.6019C150.589 14.8592 149.865 15.8581 148.694 16.5987C147.54 17.322 145.792 17.6837 143.45 17.6837Z" fill="white"/></svg></button>` : ''}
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
