/* Spending tracker: amounts are entered in any currency and shown in the user's home currency (TRY),
   with a per-day budget bar and a breakdown by category. */
const Expenses = (() => {
  const CATS = ['yemek', 'ulasim', 'stay', 'ticket', 'shop', 'other'];
  const HOME = 'TRY';

  async function toHome(amount, cur) {
    if (cur === HOME) return amount;
    try { const r = await Tools.rate(cur, HOME); return amount * r.rate; } catch { return null; }
  }
  const fmt = (n, cur) => `${Math.round(n).toLocaleString(locale())} ${cur}`;

  function render(el, trip) {
    const E = t('expenses');
    trip.expenses = trip.expenses || [];
    const list = trip.expenses;
    const total = list.reduce((s, x) => s + (x.home || 0), 0);
    const budget = trip.budgetDaily || 0;
    const byDay = trip.days.map((d) => list.filter((x) => x.date === d.date).reduce((s, x) => s + (x.home || 0), 0));
    const byCat = CATS.map((c) => [c, list.filter((x) => x.cat === c).reduce((s, x) => s + (x.home || 0), 0)]).filter(([, v]) => v > 0);
    const maxDay = Math.max(budget, ...byDay, 1);
    const shared = Sync.isShared(trip);
    const D = t('team');
    el.innerHTML = `
      <section class="panel">
        <div class="panel-head"><h2>${E.title}</h2><button class="btn small primary" id="addExp">${icon('plus')}<span>${E.add}</span></button></div>
        <div class="exp-total">
          <div><span class="fact-label">${E.total}</span><strong>${fmt(total, HOME)}</strong></div>
          <button class="exp-budget" id="setBudget"><span class="fact-label">${E.daily}${Premium.isPro() ? '' : ' <span class="pro-chip">PRO</span>'}</span><strong>${budget ? fmt(budget, HOME) : E.setBudget}</strong></button>
        </div>
        <ol class="exp-days">${trip.days.map((d, i) => {
          const v = byDay[i];
          const over = budget && v > budget;
          return `<li class="${over ? 'over' : ''}"><span class="exp-d">${toRoman(i + 1)}</span>
            <span class="exp-bar"><span style="transform:scaleX(${(v / maxDay).toFixed(3)})"></span>${budget ? `<i style="left:${(budget / maxDay * 100).toFixed(1)}%"></i>` : ''}</span>
            <span class="exp-v">${v ? fmt(v, HOME) : ''}</span></li>`;
        }).join('')}</ol>
        ${shared ? `<div class="exp-settle"><h3 class="pf-label">${D.settle}</h3>${Team.settleHtml(trip).replace(`href="#/trip/${trip.id}/info"`, `href="#/trip/${trip.id}/team"`).replace(D.toExpenses, D.open)}</div>` : ''}
        ${byCat.length ? `<div class="exp-cats">${byCat.map(([c, v]) => `<span class="exp-cat"><b>${escapeHtml(E.cats[c])}</b>${Math.round(v / total * 100)}%</span>`).join('')}</div>` : ''}
        ${list.length ? `<ul class="exp-list">${[...list].reverse().slice(0, 30).map((x) => `
          <li><span class="exp-what"><strong>${escapeHtml(x.note || E.cats[x.cat])}</strong><small>${escapeHtml(E.cats[x.cat])}, ${escapeHtml(fmtDay(x.date))}${shared && (x.payer || x.by) ? `, ${escapeHtml(D.paidByName(Team.nameOf(trip, x.payer || x.by)))}` : ''}</small></span>
          <span class="exp-amt">${escapeHtml(x.amount.toLocaleString(locale()))} ${escapeHtml(x.cur)}${x.cur !== HOME && x.home ? `<small>${fmt(x.home, HOME)}</small>` : ''}</span>
          <button class="icon-btn tiny-x" data-del-exp="${x.id}" aria-label="${t('delete')}">${icon('close', 'small')}</button></li>`).join('')}</ul>` : `<p class="empty">${E.empty}</p>`}
        ${list.length ? `<button class="btn small" id="expCsv">${icon('download')}<span>${E.csv}</span>${Premium.isPro() ? '' : '<span class="pro-chip">PRO</span>'}</button>` : ''}
      </section>`;

    el.querySelectorAll('[data-del-exp]').forEach((b) => b.addEventListener('click', () => {
      trip.expenses = trip.expenses.filter((x) => x.id !== b.dataset.delExp);
      Store.touch(trip); render(el, trip);
    }));
    el.querySelector('#setBudget').addEventListener('click', () => Premium.gate('budget', () => {
      const v = prompt(E.budgetPrompt, budget || '');
      if (v === null) return;
      trip.budgetDaily = Math.max(0, Number(String(v).replace(',', '.')) || 0);
      Store.touch(trip); render(el, trip);
    }));
    const csv = el.querySelector('#expCsv');
    if (csv) csv.addEventListener('click', () => Premium.gate('budget', () => exportCsv(trip)));
    el.querySelector('#addExp').addEventListener('click', () => {
      const today = trip.days.find((d) => d.date === todayStr());
      const local = trip.place.cur || 'EUR';
      Sheet.open({
        title: E.add,
        body: `<form class="form" id="expForm">
          <div class="row">
            <label class="field grow"><span>${E.amount}</span><input name="amount" type="number" inputmode="decimal" step="any" min="0" required></label>
            <label class="field"><span>${E.currency}</span><select name="cur">${[...new Set([local, HOME, 'EUR', 'USD'])].map((c) => `<option>${c}</option>`).join('')}</select></label>
          </div>
          <fieldset class="field"><legend>${t('category')}</legend><div class="seg">${CATS.map((c, i) => `<label class="seg-opt"><input type="radio" name="cat" value="${c}" ${i === 0 ? 'checked' : ''}><span>${escapeHtml(E.cats[c])}</span></label>`).join('')}</div></fieldset>
          ${shared ? `<div class="row">
            <label class="field grow"><span>${D.paidBy}</span><select name="payer">${Team.members(trip).map((m) => `<option value="${m.id}" ${m.id === Team.me() ? 'selected' : ''}>${escapeHtml(m.id === Team.me() ? D.you : m.name)}</option>`).join('')}</select></label>
          </div>
          <fieldset class="field"><legend>${D.splitWith}</legend><div class="seg">${Team.members(trip).map((m) => `<label class="seg-opt"><input type="checkbox" name="split" value="${m.id}" checked><span>${escapeHtml(m.id === Team.me() ? D.you : m.name)}</span></label>`).join('')}</div></fieldset>` : ''}
          <div class="row">
            <label class="field grow"><span>${t('note')}</span><input name="note" placeholder="${escapeHtml(E.notePh)}"></label>
            <label class="field"><span>${t('date')}</span><input type="date" name="date" value="${(today || trip.days[0]).date}"></label>
          </div>
          <div class="form-actions"><button class="btn primary" type="submit">${t('save')}</button></div>
        </form>`,
        render(sheet) {
          sheet.querySelector('#expForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const f = new FormData(e.target);
            const amount = Number(f.get('amount'));
            if (!(amount > 0)) return;
            const cur = f.get('cur');
            const item = { id: uid(), amount, cur, cat: f.get('cat'), note: String(f.get('note')).trim(), date: f.get('date'), home: await toHome(amount, cur) };
            if (shared) {
              item.payer = f.get('payer') || Team.me();
              const split = f.getAll('split');
              if (split.length && split.length < Team.members(trip).length) item.split = split;
            }
            trip.expenses.push(item);
            Store.touch(trip);
            Sheet.close();
            render(el, trip);
          });
        }
      });
    });

    // Fill in conversions that failed while offline.
    const missing = list.filter((x) => x.home == null);
    if (missing.length) Promise.all(missing.map(async (x) => { x.home = await toHome(x.amount, x.cur); })).then(() => { if (missing.some((x) => x.home != null)) { Store.touch(trip); render(el, trip); } });
  }

  // Spreadsheet-friendly export: semicolon separated (opens cleanly in Turkish Excel), UTF-8 with BOM.
  function exportCsv(trip) {
    const E = t('expenses');
    const q = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const rows = [[t('date'), E.cat, t('note'), E.amount, E.currency, HOME].map(q).join(';')]
      .concat(trip.expenses.map((x) => [x.date, E.cats[x.cat], x.note, String(x.amount).replace('.', ','), x.cur, x.home != null ? String(Math.round(x.home * 100) / 100).replace('.', ',') : ''].map(q).join(';')));
    Native.saveFile(new Blob(['\ufeff' + rows.join('\r\n')], { type: 'text/csv;charset=utf-8' }), `${slug(cityName(trip.place))}-harcamalar.csv`, cityName(trip.place)).catch(() => {});
  }

  return { render };
})();
