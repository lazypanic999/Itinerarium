/* ---------------- PREMIUM PDF ---------------- */
function qrDataUrl(text){
  return new Promise((resolve)=>{
    const el = document.getElementById('qrHidden');
    el.innerHTML = '';
    new QRCode(el, { text, width:160, height:160, colorDark:'#1c1913', colorLight:'#ffffff' });
    setTimeout(()=>{
      const canvas = el.querySelector('canvas');
      const img = el.querySelector('img');
      if(canvas) resolve(canvas.toDataURL('image/png'));
      else if(img) resolve(img.src);
      else resolve(null);
    }, 200);
  });
}

async function generatePremiumPDF(){
  const { jsPDF } = window.jspdf;
  const dest = DESTINATIONS[state.destination];
  const doc = new jsPDF();
  const pageW = doc.internal.pageSize.getWidth();
  const accent = dest.accent;

  // Cover page
  doc.setFillColor(28,25,19);
  doc.rect(0,0,pageW,297,'F');
  doc.setTextColor(201,162,39);
  doc.setFont('times','italic');
  doc.setFontSize(12);
  doc.text('ITINERARIUM', pageW/2, 60, {align:'center'});
  doc.setFontSize(38);
  doc.setTextColor(240,235,220);
  doc.text(dest.city, pageW/2, 90, {align:'center'});
  doc.setFontSize(13);
  doc.setTextColor(190,180,155);
  doc.setFont('helvetica','normal');
  doc.text(state.subtitle || dest.defaultSubtitle, pageW/2, 102, {align:'center'});
  if(state.days.length){
    doc.text(`${state.days[0].date} — ${state.days[state.days.length-1].date}`, pageW/2, 112, {align:'center'});
  }
  try{
    const qr = await qrDataUrl(`Itinerarium: ${dest.city} ${t('printTitleSuffix')} — ${state.subtitle||''}`);
    if(qr) doc.addImage(qr, 'PNG', pageW/2-20, 130, 40, 40);
  }catch(e){}
  doc.setFontSize(9);
  doc.setTextColor(140,130,110);
  doc.text(t('pdfFooter'), pageW/2, 280, {align:'center'});

  // Day pages
  state.days.forEach((day, idx)=>{
    doc.addPage();
    doc.setFillColor(255,255,255);
    doc.rect(0,0,pageW,297,'F');
    const d = new Date(day.date+'T00:00:00');
    doc.setTextColor(30,25,20);
    doc.setFont('times','italic');
    doc.setFontSize(20);
    doc.text(t('dayHead')(toRoman(idx+1), fmtDate(d)), 15, 22);
    doc.setDrawColor(200,190,170);
    doc.line(15, 26, pageW-15, 26);
    let y = 38;
    const sorted = [...day.activities].sort((a,b)=>a.time.localeCompare(b.time));
    if(!sorted.length){
      doc.setFont('helvetica','italic');
      doc.setFontSize(11);
      doc.setTextColor(120,110,95);
      doc.text(t('pdfEmptyDay'), 15, y);
    }
    sorted.forEach(a=>{
      doc.setFont('courier','normal');
      doc.setFontSize(10);
      doc.setTextColor(120,110,95);
      doc.text(a.time, 15, y);
      doc.setFont('helvetica','bold');
      doc.setFontSize(12);
      doc.setTextColor(30,25,20);
      doc.text(a.title, 38, y);
      y += 6;
      if(a.place){
        doc.setFont('helvetica','normal');
        doc.setFontSize(9);
        doc.setTextColor(100,90,75);
        doc.text(a.place, 38, y);
        y += 5;
      }
      if(a.note){
        doc.setFont('helvetica','italic');
        doc.setFontSize(9);
        doc.setTextColor(120,110,95);
        const lines = doc.splitTextToSize(a.note, pageW-53);
        doc.text(lines, 38, y);
        y += 5*lines.length;
      }
      y += 6;
      if(y > 270){ doc.addPage(); y = 20; }
    });
  });

  // Flights & reservations
  if(state.flights.length || state.reservations.length){
    doc.addPage();
    doc.setTextColor(30,25,20);
    doc.setFont('times','italic');
    doc.setFontSize(20);
    doc.text(t('pdfFlightsRes'), 15, 22);
    doc.line(15, 26, pageW-15, 26);
    let y = 38;
    doc.setFont('helvetica','bold'); doc.setFontSize(12);
    if(state.flights.length){
      doc.text(t('pdfFlights'), 15, y); y+=8;
      state.flights.forEach(f=>{
        doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(60,55,45);
        doc.text(`${f.airline} ${f.no||''} · ${f.date||''} · ${f.dep||''} → ${f.arr||''} · ${f.from||''} → ${f.to||''}`, 15, y);
        y += 6;
        if(y>270){ doc.addPage(); y=20; }
      });
      y += 6;
    }
    if(state.reservations.length){
      const RES_LABELS = I18N[APP_LANG].resTypes;
      doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(30,25,20);
      doc.text(t('pdfReservations'), 15, y); y+=8;
      state.reservations.forEach(r=>{
        doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(60,55,45);
        doc.text(`${RES_LABELS[r.type]||r.type}: ${r.name} · ${r.date||''} · ${r.conf||''}`, 15, y);
        y += 6;
        if(y>270){ doc.addPage(); y=20; }
      });
    }
  }

  // Notes
  if(state.notes){
    doc.addPage();
    doc.setFont('times','italic'); doc.setFontSize(20); doc.setTextColor(30,25,20);
    doc.text(t('pdfNotes'), 15, 22);
    doc.line(15, 26, pageW-15, 26);
    doc.setFont('helvetica','normal'); doc.setFontSize(11); doc.setTextColor(60,55,45);
    const lines = doc.splitTextToSize(state.notes, pageW-30);
    doc.text(lines, 15, 40);
  }

  doc.save(`${dest.city}-${t('fileSuffixPdf')}.pdf`);
}
document.getElementById('pdfBtn').addEventListener('click', ()=>{
  document.getElementById('pdfBtn').textContent = t('pdfPreparing');
  generatePremiumPDF().finally(()=>{ document.getElementById('pdfBtn').textContent = t('pdfBtn'); });
});
