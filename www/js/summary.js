/* Trip summary card: a 1080x1920 story image with the city drawing, the route, stats and photos. */
const Summary = (() => {
  const W = 1080, H = 1920;

  function css(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }

  function loadImage(src) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  // The city drawing uses var(--gold); bake the colour in so it renders as a standalone image.
  async function artImage(place, color) {
    const svg = cityArt(place);
    if (!svg) return null;
    const baked = svg.replace(/var\(--gold\)/g, color).replace('<svg ', '<svg width="1200" height="212" ');
    return loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(baked));
  }

  function cover(ctx, img, x, y, w, h) {
    const r = Math.max(w / img.width, h / img.height);
    const sw = w / r, sh = h / r;
    ctx.drawImage(img, (img.width - sw) / 2, (img.height - sh) / 2, sw, sh, x, y, w, h);
  }

  async function build(trip) {
    await document.fonts.ready;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const bg = css('--bg'), bgAlt = css('--bg-alt'), gold = css('--gold'), marble = css('--marble'), dim = css('--marble-dim');

    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, bgAlt); g.addColorStop(1, bg);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    // Country pattern across the top.
    const motif = await loadImage(css('--motif').replace(/^url\("?/, '').replace(/"?\)$/, ''));
    if (motif) {
      ctx.save(); ctx.globalAlpha = 0.9;
      const pat = ctx.createPattern(motif, 'repeat');
      ctx.fillStyle = pat;
      const fade = ctx.createLinearGradient(0, 0, 0, 700);
      ctx.fillRect(0, 0, W, 640);
      ctx.restore();
      fade.addColorStop(0, 'rgba(0,0,0,0)'); fade.addColorStop(1, bg);
      ctx.fillStyle = fade; ctx.fillRect(0, 0, W, 700);
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = gold;
    ctx.font = '500 30px "IBM Plex Mono"';
    ctx.fillText(countryName(trip.place.cc, trip.place.country).toLocaleUpperCase(locale()).split('').join(' '), W / 2, 210);
    ctx.fillStyle = marble;
    ctx.font = 'italic 600 170px "Cormorant Garamond"';
    ctx.fillText(cityName(trip.place), W / 2, 380);

    const art = await artImage(trip.place, gold);
    if (art) ctx.drawImage(art, -60, 368, 1200, 212);

    const start = trip.days[0].date, end = trip.days[trip.days.length - 1].date;
    ctx.fillStyle = dim;
    ctx.font = '400 34px "IBM Plex Mono"';
    ctx.fillText(fmtRange(start, end), W / 2, 650);

    // Stats.
    const acts = trip.days.flatMap((d) => d.activities);
    const done = acts.filter((a) => a.done);
    const counted = done.length ? done : acts;
    const stats = [
      [String(trip.days.length), t('summary').days],
      [String(counted.filter((a) => a.cat !== 'yemek').length), t('summary').places],
      [String(counted.filter((a) => a.cat === 'yemek').length), t('summary').meals]
    ];
    stats.forEach(([n, l], i) => {
      const x = 200 + i * 340;
      ctx.fillStyle = gold; ctx.font = 'italic 700 120px "Cormorant Garamond"'; ctx.fillText(n, x, 820);
      ctx.fillStyle = dim; ctx.font = '500 26px "IBM Plex Mono"'; ctx.fillText(l.toLocaleUpperCase(locale()), x, 890);
    });

    // Route sketch: one dotted line per day, the way the plan walks it. Far-off day trips are left out.
    const dayPts = [];
    for (const d of trip.days) {
      const ps = (await Promise.all(d.activities.filter((a) => !/^(Günübirlik|Day trip)/i.test(a.title)).map((a) => Geo.locate(a, trip.place).catch(() => null)))).filter(Boolean)
        .filter((p) => Geo.km(p, trip.place) < 15);
      if (ps.length) dayPts.push(ps);
    }
    const pts = dayPts.flat();
    if (pts.length > 1) {
      const lat = pts.map((p) => p.lat), lon = pts.map((p) => p.lon);
      const [a0, a1, o0, o1] = [Math.min(...lat), Math.max(...lat), Math.min(...lon), Math.max(...lon)];
      const kx = Math.cos(((a0 + a1) / 2) * Math.PI / 180);
      const bw = 860, bh = 400, bx = 110, by = 960;
      const span = Math.max((o1 - o0) * kx / bw, (a1 - a0) / bh) || 1;
      const cx = bx + bw / 2, cy = by + bh / 2, mo = (o0 + o1) / 2, ma = (a0 + a1) / 2;
      const sx = (o) => cx + (o - mo) * kx / span;
      const sy = (a) => cy - (a - ma) / span;
      ctx.lineCap = 'round';
      dayPts.forEach((ps, di) => {
        ctx.strokeStyle = gold; ctx.globalAlpha = 0.35 + 0.65 * (di + 1) / dayPts.length;
        ctx.lineWidth = 4; ctx.setLineDash([2, 14]);
        ctx.beginPath(); ps.forEach((p, i) => (i ? ctx.lineTo(sx(p.lon), sy(p.lat)) : ctx.moveTo(sx(p.lon), sy(p.lat)))); ctx.stroke();
      });
      ctx.globalAlpha = 1; ctx.setLineDash([]);
      pts.forEach((p) => { ctx.beginPath(); ctx.arc(sx(p.lon), sy(p.lat), 8, 0, Math.PI * 2); ctx.fillStyle = marble; ctx.fill(); });
    }

    // Photos: the user's own first, then the city's highlights.
    const own = [...acts.filter((a) => a.photo).map((a) => a.photo), ...Store.journal(trip.id).filter((e) => e.photo).map((e) => e.photo)];
    const photoUrls = own.slice(0, 3);
    if (photoUrls.length < 3 && trip.place.id) {
      for (const h of (HIGHLIGHTS[trip.place.id] || []).slice(0, 6)) {
        if (photoUrls.length >= 3) break;
        try { const w = await Wiki.info(h[0]); if (w.thumb) photoUrls.push(await Offline.cachedUrl(w.thumb.replace(/\/\d+px-/, '/640px-'))); } catch { /* skip */ }
      }
    }
    const imgs = (await Promise.all(photoUrls.map(loadImage))).filter(Boolean);
    imgs.forEach((img, i) => {
      const w = 290, h = 300, x = 65 + i * 340, y = 1440;
      ctx.save();
      ctx.translate(x + w / 2, y + h / 2);
      ctx.rotate((i - 1) * 0.04);
      ctx.fillStyle = css('--paper') || '#f3ecdc';
      ctx.fillRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 60);
      try { cover(ctx, img, -w / 2, -h / 2, w, h); } catch { /* tainted image skipped */ }
      ctx.restore();
    });

    ctx.fillStyle = gold;
    ctx.font = '500 26px "IBM Plex Mono"';
    ctx.fillText('I T I N E R A R I U M', W / 2, H - 60);
    if (!Premium.isPro()) {
      // Free cards carry a small ribbon; Pro cards are clean.
      ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = gold;
      ctx.font = '500 24px "Jost"'; ctx.fillText(t('pro').watermark, W / 2, H - 100); ctx.restore();
    }

    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
  }

  async function open(trip) {
    toast(t('summary').making);
    try {
      const blob = await build(trip);
      const url = URL.createObjectURL(blob);
      Sheet.open({
        title: t('summary').title,
        className: 'summary-sheet',
        body: `<img class="summary-img" src="${url}" alt="">
          <button class="btn primary block" id="shareSummary">${icon('share')}<span>${t('summary').share}</span></button>`,
        onClose: () => setTimeout(() => URL.revokeObjectURL(url), 1000),
        render(sheet) {
          sheet.querySelector('#shareSummary').addEventListener('click', () => Native.saveFile(blob, `${slug(cityName(trip.place))}-itinerarium.png`, cityName(trip.place)).catch(() => toast(t('summary').failed)));
        }
      });
    } catch {
      toast(t('summary').failed);
    }
  }

  return { open, build };
})();
