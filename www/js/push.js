/* Team notifications on Android: "Işıl added Trastevere", "the poll is closed". The device registers with
   Firebase Cloud Messaging and stores its token in push_tokens; the server's notify function does the rest.
   Permission is asked the first time the user plans a trip together, never at start-up. Builds without
   Firebase configured (no google-services.json) leave this switched off. */
const Push = (() => {
  const KEY = 'itinerarium-push';
  let listening = false;
  let token = null;

  const plugin = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.PushNotifications;
  const available = () => !!(window.ITINERARIUM_PUSH && Native.isApp() && plugin());
  const wanted = () => { try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; } };

  async function save() {
    const u = Auth.user(), db = Auth.client();
    if (!u || !db || !token) return;
    await db.from('push_tokens').upsert({ token, user_id: u.id, platform: 'android', lang: APP_LANG === 'en' ? 'en' : 'tr', updated_at: new Date().toISOString() }, { onConflict: 'token' });
  }

  function listen() {
    if (listening) return;
    listening = true;
    const P = plugin();
    P.addListener('registration', ({ value }) => { token = value; save().catch(() => null); });
    P.addListener('registrationError', () => null);
    // Tapping a notification opens that trip's team screen.
    P.addListener('pushNotificationActionPerformed', (action) => {
      const cloudId = action && action.notification && action.notification.data && action.notification.data.trip;
      const trip = cloudId && Store.trips().find((tr) => tr.cloud && tr.cloud.id === cloudId);
      if (trip) Router.go(`trip/${trip.id}/team`);
    });
  }

  // ask: may show the system permission prompt. Without it, only registers if permission was given before.
  async function enable(ask) {
    if (!available() || !Auth.user() || !wanted()) return false;
    const P = plugin();
    try {
      let perm = await P.checkPermissions();
      if (perm.receive !== 'granted') {
        if (!ask) return false;
        perm = await P.requestPermissions();
        if (perm.receive !== 'granted') return false;
      }
      if (P.createChannel) await P.createChannel({ id: 'team', name: t('push').channel, description: t('push').channelInfo, importance: 4, visibility: 1 }).catch(() => null);
      listen();
      await P.register();
      return true;
    } catch {
      return false;
    }
  }

  async function forget() {
    const db = Auth.client();
    if (db && token) await db.from('push_tokens').delete().eq('token', token).catch(() => null);
  }
  async function setWanted(on) {
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch { /* storage blocked */ }
    if (on) return enable(true);
    await forget();
    try { await plugin().unregister(); } catch { /* not registered */ }
    return false;
  }

  Auth.onChange((u) => { if (u) enable(false); else token = null; });
  window.addEventListener('itinerarium:language', () => save().catch(() => null));

  return { available, wanted, enable, setWanted, forget };
})();
