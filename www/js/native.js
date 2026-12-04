/* Bridges to Android features through Capacitor plugins, with browser fallbacks. */
const Native = (() => {
  const cap = () => window.Capacitor;
  const isApp = () => !!(cap() && cap().isNativePlatform && cap().isNativePlatform());
  const plugin = (name) => (isApp() && cap().Plugins && cap().Plugins[name]) || null;

  function blobToBase64(blob) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(',')[1]);
      r.onerror = reject;
      r.readAsDataURL(blob);
    });
  }

  // Saves a file. In the app it is written to the cache folder and the share sheet opens,
  // so the user can save it to Files, send it on WhatsApp, or post it.
  async function saveFile(blob, filename, title) {
    const fs = plugin('Filesystem');
    const share = plugin('Share');
    if (fs && share) {
      const data = await blobToBase64(blob);
      const res = await fs.writeFile({ path: filename, data, directory: 'CACHE' });
      await share.share({ title: title || filename, files: [res.uri], dialogTitle: title || filename });
      return;
    }
    if (navigator.canShare && navigator.share) {
      const file = new File([blob], filename, { type: blob.type });
      if (navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file], title }); return; } catch { /* fall back */ } }
    }
    downloadBlob(blob, filename);
  }

  function position() {
    const geo = plugin('Geolocation');
    if (geo) {
      return geo.requestPermissions().catch(() => null)
        .then(() => geo.getCurrentPosition({ enableHighAccuracy: true, timeout: 12000 }))
        .then((p) => ({ lat: p.coords.latitude, lon: p.coords.longitude }));
    }
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) { reject(new Error('unsupported')); return; }
      navigator.geolocation.getCurrentPosition((p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }), reject, { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 });
    });
  }

  // Local notifications 30 minutes before each upcoming activity of a trip.
  function notifId(tripId, actId) {
    let h = 0;
    for (const ch of tripId + actId) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return Math.abs(h) % 2000000000;
  }
  async function scheduleReminders(trip) {
    const ln = plugin('LocalNotifications');
    if (!ln) return { ok: false, reason: 'web' };
    const perm = await ln.requestPermissions();
    if (perm.display !== 'granted') return { ok: false, reason: 'denied' };
    await cancelReminders(trip);
    const now = Date.now();
    const notifications = [];
    trip.days.forEach((d) => d.activities.forEach((a) => {
      const at = new Date(`${d.date}T${a.time}:00`).getTime() - 30 * 60000;
      if (at > now && !a.done) {
        notifications.push({ id: notifId(trip.id, a.id), title: `${a.time} ${a.title}`, body: t('reminderBody')(cityName(trip.place), a.note || a.place || ''), schedule: { at: new Date(at), allowWhileIdle: true } });
      }
    }));
    notifications.sort((a, b) => a.schedule.at - b.schedule.at);
    const batch = notifications.slice(0, 60);
    if (batch.length) await ln.schedule({ notifications: batch });
    return { ok: true, count: batch.length };
  }
  async function cancelReminders(trip) {
    const ln = plugin('LocalNotifications');
    if (!ln) return;
    const ids = trip.days.flatMap((d) => d.activities.map((a) => ({ id: notifId(trip.id, a.id) })));
    if (ids.length) await ln.cancel({ notifications: ids }).catch(() => {});
  }

  return { isApp, saveFile, position, scheduleReminders, cancelReminders };
})();
