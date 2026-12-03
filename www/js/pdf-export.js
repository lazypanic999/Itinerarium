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
  doc.addFileToVFS('Overpass-Regular.ttf', window.ITINERARIUM_PDF_FONTS.regular);
  doc.addFont('Overpass-Regular.ttf', 'Overpass', 'normal');
  doc.addFileToVFS('Overpass-Bold.ttf', window.ITINERARIUM_PDF_FONTS.bold);
  doc.addFont('Overpass-Bold.ttf', 'Overpass', 'bold');

  const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), M = 18;
  const ink = [16, 34, 43], soft = [80, 101, 111], route = [31, 69, 214], line = [214, 223, 227];
  const CAT_RGB = { muze: [107, 79, 216], yemek: [210, 70, 44], gezi: [31, 69, 214], manzara: [14, 140, 106], ulasim: [107, 122, 130] };
  const city = cityName(trip.place);
  const start = trip.days[0].date, end = trip.days[trip.days.length - 1].date;
  const setText = (rgb, size, weight) => { doc.setTextColor(...rgb); doc.setFontSize(size); doc.setFont('Overpass', weight || 'normal'); };

  // Cover: city, country, dates and a dashed route through the days.
  doc.setFillColor(207, 221, 227); doc.rect(0, 0, W, H, 'F');
  setText(soft, 12); doc.text(countryName(trip.place.cc, trip.place.country), M, 60);
  setText(ink, 44, 'bold'); doc.text(doc.splitTextToSize(city, W - 2 * M), M, 80);
  setText(ink, 14); doc.text(fmtRange(start, end) + ', ' + t('daysCount')(trip.days.length), M, 96);
  if (trip.title) { setText(soft, 13); doc.text(doc.splitTextToSize(trip.title, W - 2 * M), M, 106); }
  doc.setDrawColor(...route); doc.setLineWidth(0.8); doc.setLineDashPattern([1, 3], 0);
  const n = trip.days.length, y0 = 150;
  const xs = Array.from({ length: n }, (_, i) => M + (n === 1 ? 0 : i * (W - 2 * M) / (n - 1)));
  if (n > 1) doc.line(xs[0], y0, xs[n - 1], y0);
  doc.setLineDashPattern([], 0);
  xs.forEach((x, i) => {
    doc.setFillColor(...route); doc.circle(x, y0, 2.4, 'F');
    setText(ink, 9, 'bold'); doc.text(String(i + 1), x, y0 + 8, { align: 'center' });
  });
  setText(soft, 9); doc.text('Itinerarium', M, H - 14);

  trip.days.forEach((day, idx) => {
    doc.addPage();
    let y = 26;
    setText(route, 11, 'bold'); doc.text(t('dayN')(idx + 1), M, y);
    setText(ink, 20, 'bold'); doc.text(fmtDay(day.date, { weekday: 'long', day: 'numeric', month: 'long' }), M, y + 9);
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
    setText(ink, 20, 'bold'); doc.text(t('pdfFlightsStays'), M, y); y += 12;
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
      y += 8; setText(ink, 14, 'bold'); doc.text(t('pdfNotes'), M, y); y += 8;
      setText(ink, 10.5); doc.text(doc.splitTextToSize(trip.notes, W - 2 * M), M, y);
    }
  }
  doc.save(`${slug(city)}-${t('fileSuffix')}.pdf`);
}
