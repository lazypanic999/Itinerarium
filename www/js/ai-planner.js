/* AI itinerary: asks the Node backend for a plan built from verified OpenStreetMap places. */
const AIPlanner = (() => {
  let availability = null;

  function apiBaseUrl() { return (window.ITINERARIUM_API_URL || '').replace(/\/$/, ''); }

  // The button only appears when a backend with a configured key answers /api/health.
  function available() {
    if (availability) return availability;
    const base = apiBaseUrl();
    if (!base && location.protocol === 'file:') return (availability = Promise.resolve(false));
    availability = fetch(`${base}/api/health`, { signal: AbortSignal.timeout(5000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((h) => !!(h && h.ai))
      .catch(() => false);
    return availability;
  }

  function open(trip, onDone) {
    const opt = (obj, sel) => Object.entries(obj).map(([v, l]) => `<option value="${escapeHtml(v)}" ${v === sel ? 'selected' : ''}>${escapeHtml(l)}</option>`).join('');
    Sheet.open({
      title: t('aiTitle'),
      body: `
        <form class="form" id="aiForm">
          <p class="sheet-sub">${escapeHtml(t('aiHint')(cityName(trip.place), trip.days.length))}</p>
          <label class="field"><span>${t('aiStart')}</span><input name="startLocation" placeholder="${escapeHtml(t('aiStartPh'))}"></label>
          <div class="row">
            <label class="field grow"><span>${t('aiType')}</span><select name="tripType">${opt(t('aiTypes'), 'solo traveller')}</select></label>
            <label class="field"><span>${t('aiBudget')}</span><input name="budget" type="number" inputmode="numeric" placeholder="80"></label>
          </div>
          <label class="field"><span>${t('aiInterests')}</span><input name="interests" placeholder="${escapeHtml(t('aiInterestsPh'))}"></label>
          <label class="field"><span>${t('aiFood')}</span><input name="food" placeholder="${escapeHtml(t('aiFoodPh'))}"></label>
          <div class="row">
            <label class="field grow"><span>${t('aiWalk')}</span><select name="walkingLimit">${opt(t('levels'), 'orta')}</select></label>
            <label class="field grow"><span>${t('aiPace')}</span><select name="pace">${opt(t('paces'), 'medium')}</select></label>
          </div>
          <p class="ai-status" id="aiStatus" role="status"></p>
          <div class="form-actions"><button class="btn primary" type="submit" id="aiGo">${icon('spark')}<span>${t('aiGenerate')}</span></button></div>
        </form>`,
      render(sheet) {
        sheet.querySelector('#aiForm').addEventListener('submit', async (e) => {
          e.preventDefault();
          const status = sheet.querySelector('#aiStatus');
          const btn = sheet.querySelector('#aiGo');
          const prefs = Object.fromEntries(new FormData(e.target));
          btn.disabled = true;
          status.className = 'ai-status';
          status.textContent = t('aiPreparing');
          try {
            const response = await fetch(`${apiBaseUrl()}/api/ai-itinerary`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                ...prefs,
                destination: `${cityName(trip.place)}, ${countryName(trip.place.cc, trip.place.country)}`,
                startDate: trip.days[0].date,
                dayCount: Math.min(trip.days.length, 14),
                language: APP_LANG
              })
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || String(response.status));
            if (!Array.isArray(data.days)) throw new Error('format');
            data.days.forEach((day, i) => {
              if (!trip.days[i]) return;
              trip.days[i].activities = day.activities.map((a) => ({
                id: uid(), time: a.time || '10:00', title: a.title || '', cat: CATEGORY_KEYS.includes(a.category) ? a.category : 'gezi',
                place: (a.place && a.place.name) || '', note: a.note || '', done: false, photo: null
              }));
            });
            status.textContent = t('aiReady');
            setTimeout(() => { Sheet.close(); onDone(); }, 500);
          } catch (err) {
            status.className = 'ai-status error';
            status.textContent = err instanceof TypeError ? t('aiUnreachable') : t('aiError')(err.message);
            btn.disabled = false;
          }
        });
      }
    });
  }

  return { available, open };
})();
