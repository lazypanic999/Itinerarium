/* PDF export with an embedded font, so Turkish characters print correctly. Libraries load on first use. */
function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
    const s = document.createElement('script');
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });
}

async function exportPdf(trip) {
  toast(t('pdfPreparing'));
  await loadScript('vendor/jspdf.umd.min.js');
  await loadScript('vendor/pdf-fonts.js');
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const F = window.ITINERARIUM_PDF_FONTS;
  doc.addFileToVFS('Jost-Regular.ttf', F.regular); doc.addFont('Jost-Regular.ttf', 'Jost', 'normal');
  doc.addFileToVFS('Jost-SemiBold.ttf', F.bold); doc.addFont('Jost-SemiBold.ttf', 'Jost', 'bold');
  doc.addFileToVFS('Cormorant-Italic.ttf', F.display); doc.addFont('Cormorant-Italic.ttf', 'Cormorant', 'italic');

  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 18;
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const accent = hex((CITY_ACCENTS[trip.place.id] || ['#c9a227'])[0]);
  const ink = [42, 33, 25], soft = [107, 95, 76], route = accent, line = [217, 207, 180];
  const CAT_RGB = { muze: [70, 88, 63], yemek: [168, 86, 74], gezi: accent, manzara: [160, 68, 52], ulasim: [63, 100, 122] };
  const city = cityName(trip.place);
  const start = trip.days[0].date, end = trip.days[trip.days.length - 1].date;
  const setText = (rgb, size, weight) => { doc.setTextColor(...rgb); doc.setFontSize(size); if (weight === 'display') doc.setFont('Cormorant', 'italic'); else doc.setFont('Jost', weight || 'normal'); };

  // Cover: city, country, dates and a dashed route through the days.
  doc.setFillColor(28, 25, 19); doc.rect(0, 0, W, H, 'F');
  setText(accent, 11); doc.text(countryName(trip.place.cc, trip.place.country).toLocaleUpperCase(locale()), W / 2, 62, { align: 'center', charSpace: 2 });
  setText([236, 228, 211], 54, 'display'); doc.text(city, W / 2, 86, { align: 'center' });
  setText([185, 174, 151], 13); doc.text(fmtRange(start, end) + ', ' + t('daysCount')(trip.days.length), W / 2, 100, { align: 'center' });
  if (trip.title) { setText([185, 174, 151], 12); doc.text(doc.splitTextToSize(trip.title, W - 2 * M), W / 2, 110, { align: 'center' }); }
  doc.setDrawColor(...route); doc.setLineWidth(0.8); doc.setLineDashPattern([1, 3], 0);
  const n = trip.days.length, y0 = 150;
  const xs = Array.from({ length: n }, (_, i) => M + (n === 1 ? 0 : i * (W - 2 * M) / (n - 1)));
  if (n > 1) doc.line(xs[0], y0, xs[n - 1], y0);
  doc.setLineDashPattern([], 0);
  xs.forEach((x, i) => {
    doc.setFillColor(...route); doc.circle(x, y0, 2.4, 'F');
    setText([236, 228, 211], 14, 'display'); doc.text(toRoman(i + 1), x, y0 + 9, { align: 'center' });
  });
  setText(accent, 9); doc.text('ITINERARIUM', W / 2, H - 14, { align: 'center', charSpace: 3 });

  trip.days.forEach((day, idx) => {
    doc.addPage();
    let y = 26;
    setText(route, 26, 'display'); doc.text(t('dayN')(toRoman(idx + 1)), M, y + 2);
    setText(soft, 11); doc.text(fmtDay(day.date, { weekday: 'long', day: 'numeric', month: 'long' }), W - M, y + 2, { align: 'right' });
    doc.setDrawColor(...line); doc.setLineWidth(0.3); doc.line(M, y + 14, W - M, y + 14);
    y += 26;
    const acts = [...day.activities].sort((a, b) => a.time.localeCompare(b.time));
    if (!acts.length) { setText(soft, 11); doc.text(t('pdfEmptyDay'), M, y); }
    acts.forEach((a) => {
      const titleLines = doc.splitTextToSize(a.title, W - M - 44);
      const noteLines = a.note ? doc.splitTextToSize(a.note, W - M - 44) : [];
      const h = 6 * titleLines.length + (a.place ? 5 : 0) + 5 * noteLines.length + 8;
      if (y + h > H - 20) { doc.addPage(); y = 24; }
      doc.setFillColor(...(CAT_RGB[a.cat] || route)); doc.circle(M + 1.5, y - 1.5, 1.6, 'F');
      setText(ink, 11, 'bold'); doc.text(a.time, M + 6, y);
      doc.text(titleLines, M + 26, y);
      let yy = y + 6 * titleLines.length;
      if (a.place) { setText(soft, 9.5); doc.text(`${t('cats')[a.cat] || ''}, ${a.place}`, M + 26, yy); yy += 5; }
      if (noteLines.length) { setText(soft, 9.5); doc.text(noteLines, M + 26, yy); yy += 5 * noteLines.length; }
      y = yy + 6;
    });
  });

  if (trip.flights.length || trip.reservations.length || trip.notes) {
    doc.addPage();
    let y = 30;
    setText(ink, 26, 'display'); doc.text(t('pdfFlightsStays'), M, y); y += 12;
    trip.flights.forEach((f) => {
      setText(ink, 11, 'bold'); doc.text(`${f.from || ''} – ${f.to || ''}`, M, y);
      setText(soft, 10); doc.text([f.airline, f.no, f.date && fmtDay(f.date), [f.dep, f.arr].filter(Boolean).join('–'), f.conf].filter(Boolean).join(', '), M + 30, y);
      y += 8;
    });
    trip.reservations.forEach((r) => {
      setText(ink, 11, 'bold'); doc.text(t('resTypes')[r.type] || r.type, M, y);
      setText(soft, 10); doc.text([r.name, r.date && fmtDay(r.date), r.conf].filter(Boolean).join(', '), M + 30, y);
      y += 8;
    });
    if (trip.notes) {
      y += 8; setText(ink, 20, 'display'); doc.text(t('pdfNotes'), M, y); y += 8;
      setText(ink, 10.5); doc.text(doc.splitTextToSize(trip.notes, W - 2 * M), M, y);
    }
  }
  Native.saveFile(doc.output('blob'), `${slug(city)}-${t('fileSuffix')}.pdf`, city);
}
