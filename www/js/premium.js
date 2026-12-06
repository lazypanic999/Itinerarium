/* Itinerarium Pro: purchases through Google Play Billing (cordova-plugin-purchase), the paywall, and the
   checks that decide which features are open. Payment details never reach the app: Google handles them,
   the app only learns whether Pro is owned. */
const Premium = (() => {
  const PRODUCTS = { yearly: 'itinerarium_pro_yearly', lifetime: 'itinerarium_pro_lifetime' };
  const FREE_TRIPS = 2;
  const FREE_PHRASES = 6;
  const KEY = 'itinerarium-pro';
  const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.dogukan.itinerarium';

  let state = read();
  let store = null;
  let ready = false;
  const listeners = new Set();

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { active: false }; } catch { return { active: false }; }
  }
  function write(next) {
    const changed = next.active !== state.active || next.product !== state.product;
    state = { ...next, checkedAt: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
    if (changed) listeners.forEach((fn) => { try { fn(state.active); } catch { /* listener error */ } });
  }

  const isNative = () => !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  function isPro() {
    // Local development only: ?pro=1 on localhost previews Pro without a purchase.
    if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]pro=1/.test(location.search)) return true;
    // Test builds shared outside Google Play cannot sell anything, so everything is open there.
    if (window.ITINERARIUM_TESTER_PRO) return true;
    return !!state.active;
  }
  function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

  // Recomputes ownership from what Google Play reports. A lifetime purchase or an active subscription
  // (including the free trial) counts.
  function refresh() {
    if (!store) return;
    const life = store.get(PRODUCTS.lifetime), year = store.get(PRODUCTS.yearly);
    const owned = (life && life.owned && PRODUCTS.lifetime) || (year && year.owned && PRODUCTS.yearly) || null;
    write({ active: !!owned, product: owned });
  }

  async function init() {
    if (!isNative()) return;
    await new Promise((resolve) => {
      if (window.CdvPurchase) return resolve();
      document.addEventListener('deviceready', resolve, { once: true });
      setTimeout(resolve, 4000);
    });
    if (!window.CdvPurchase) return;
    const { ProductType, Platform, LogLevel } = window.CdvPurchase;
    store = window.CdvPurchase.store;
    store.verbosity = LogLevel.WARNING;
    store.register([
      { id: PRODUCTS.yearly, type: ProductType.PAID_SUBSCRIPTION, platform: Platform.GOOGLE_PLAY },
      { id: PRODUCTS.lifetime, type: ProductType.NON_CONSUMABLE, platform: Platform.GOOGLE_PLAY }
    ]);
    store.when()
      .approved((tx) => tx.verify())
      .verified((receipt) => receipt.finish())
      .finished(refresh)
      .productUpdated(refresh)
      .receiptUpdated(refresh);
    try {
      await store.initialize([Platform.GOOGLE_PLAY]);
      ready = true;
      refresh();
    } catch { /* Play services missing: keep the last known state */ }
  }

  function priceInfo(id) {
    const p = store && store.get(id);
    const offer = p && p.offers && p.offers[0];
    if (!offer) return null;
    const phases = offer.pricingPhases || [];
    const trial = phases.find((ph) => ph.priceMicros === 0);
    const paid = phases.find((ph) => ph.priceMicros > 0) || phases[0];
    return { offer, price: paid && paid.price, trialDays: trial ? periodDays(trial.billingPeriod) : 0 };
  }
  // ISO 8601 period (P7D, P1W, P1Y) to days, for the trial label.
  function periodDays(p) {
    const m = /^P(?:(\d+)Y)?(?:(\d+)M)?(?:(\d+)W)?(?:(\d+)D)?$/.exec(p || '');
    if (!m) return 0;
    return (+m[1] || 0) * 365 + (+m[2] || 0) * 30 + (+m[3] || 0) * 7 + (+m[4] || 0);
  }

  async function buy(which, sheet) {
    const info = priceInfo(PRODUCTS[which]);
    if (!info) {
      // No product at all means the app is not (yet) set up in Google Play; no offers means a network problem.
      toast(store && store.get(PRODUCTS[which]) ? t('pro').unavailable : t('pro').notOnPlay);
      return;
    }
    sheet && sheet.classList.add('busy');
    try {
      const err = await info.offer.order();
      if (err && err.code !== window.CdvPurchase.ErrorCode.PAYMENT_CANCELLED) toast(t('pro').failed);
    } finally {
      sheet && sheet.classList.remove('busy');
    }
  }

  async function restore() {
    if (!store) { toast(t('pro').appOnly); return; }
    try { await store.restorePurchases(); refresh(); } catch { /* ignore */ }
    toast(isPro() ? t('pro').restored : t('pro').nothingToRestore);
  }
  function manage() {
    if (store && store.manageSubscriptions) store.manageSubscriptions();
    else window.open(`https://play.google.com/store/account/subscriptions?sku=${PRODUCTS.yearly}&package=com.dogukan.itinerarium`, '_blank');
  }

  // The paywall. `reason` names the feature that led here, so it can be shown first.
  function open(reason) {
    const P = t('pro');
    const yearly = priceInfo(PRODUCTS.yearly), life = priceInfo(PRODUCTS.lifetime);
    const perks = ['offline', 'trips', 'phrases', 'budget', 'reminders', 'card'];
    const order = reason && perks.includes(reason) ? [reason, ...perks.filter((k) => k !== reason)] : perks;
    Sheet.open({
      title: P.title,
      className: 'pro-sheet',
      body: `
        <div class="pro-crest">${icon('crown')}</div>
        <p class="pro-lead">${escapeHtml(reason && P.because[reason] ? P.because[reason] : P.lead)}</p>
        <ul class="pro-perks">${order.map((k, i) => `<li class="${i === 0 && reason ? 'hl' : ''}">${icon('check', 'small')}<span><strong>${escapeHtml(P.perks[k][0])}</strong>${escapeHtml(P.perks[k][1])}</span></li>`).join('')}</ul>
        ${isPro() ? `<p class="pro-owned">${icon('crown', 'small')} ${escapeHtml(window.ITINERARIUM_TESTER_PRO ? P.testerNote : P.owned)}</p>
          ${state.product === PRODUCTS.yearly ? `<button class="btn block" id="proManage">${P.manage}</button>` : ''}`
        : isNative() ? `
          <div class="pro-plans">
            <button class="pro-plan featured" data-buy="yearly">
              <span class="pro-plan-name">${P.yearly}</span>
              <span class="pro-plan-price">${escapeHtml(yearly && yearly.price ? yearly.price : '…')}<small>${P.perYear}</small></span>
              ${yearly && yearly.trialDays ? `<span class="pro-plan-tag">${escapeHtml(P.trial(yearly.trialDays))}</span>` : ''}
            </button>
            <button class="pro-plan" data-buy="lifetime">
              <span class="pro-plan-name">${P.lifetime}</span>
              <span class="pro-plan-price">${escapeHtml(life && life.price ? life.price : '…')}<small>${P.once}</small></span>
            </button>
          </div>
          <p class="pro-fine">${escapeHtml(P.fine)}</p>
          <button class="text-btn block" id="proRestore">${P.restore}</button>`
        : `<p class="pro-fine">${escapeHtml(P.webNote)}</p><a class="btn primary block" href="${PLAY_URL}" target="_blank" rel="noopener">${P.getApp}</a>`}
        <p class="pro-links"><a href="#" data-legal="terms">${t('legal').terms}</a> · <a href="#" data-legal="privacy">${t('legal').privacy}</a></p>`,
      render(sheet) {
        sheet.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => buy(b.dataset.buy, sheet.closest('.sheet'))));
        const r = sheet.querySelector('#proRestore'); if (r) r.addEventListener('click', restore);
        const m = sheet.querySelector('#proManage'); if (m) m.addEventListener('click', manage);
        sheet.querySelectorAll('[data-legal]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); Settings.openLegal(a.dataset.legal); }));
        // Prices arrive a moment after the store connects; redraw once they do.
        if (isNative() && !isPro() && (!yearly || !life) && store) {
          const off = () => store.off && store.off(redraw);
          const redraw = () => { off(); if (document.querySelector('.pro-sheet')) open(reason); };
          store.when().productUpdated(redraw);
        }
      }
    });
  }

  // Runs `fn` when the feature is open, otherwise shows the paywall for it.
  function gate(feature, fn) {
    if (isPro()) return fn();
    open(feature);
  }
  // Trips friends shared with you do not count towards the free limit.
  function canCreateTrip() { return isPro() || (typeof Sync !== 'undefined' ? Sync.ownedCount() : Store.trips().length) < FREE_TRIPS; }
  function guardNewTrip(fn) { if (canCreateTrip()) return fn(); open('trips'); }

  onChange((active) => { if (active) { toast(t('pro').welcome); if (document.querySelector('.pro-sheet')) Sheet.close(); Router.render(); } });

  return { init, isPro, open, gate, guardNewTrip, canCreateTrip, restore, manage, onChange, FREE_TRIPS, FREE_PHRASES, PRODUCTS, isNative };
})();
