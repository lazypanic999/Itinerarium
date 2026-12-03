/* ---------------- THEME TOGGLE ---------------- */
function applyTheme(theme){
  APP_THEME = theme;
  document.documentElement.setAttribute('data-theme', theme==='light' ? 'light' : '');
  const isLight = theme==='light';
  const ico = isLight ? '☀️' : '🌙';
  const label = isLight ? t('themeLight') : t('themeDark');
  ['themeIco','themeIcoLanding'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent = ico; });
  ['themeLabel','themeLabelLanding'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent = label; });
  localStorage.setItem('itinerarium-theme', theme);
}
function toggleTheme(){ applyTheme(APP_THEME==='light' ? 'dark' : 'light'); }
document.getElementById('themeToggle').addEventListener('click', toggleTheme);
document.getElementById('themeToggleLanding').addEventListener('click', toggleTheme);

/* ---------------- LANGUAGE TOGGLE ---------------- */
function applyI18n(){
  const T = I18N[APP_LANG];
  document.documentElement.lang = APP_LANG;
  ['langLabel','langLabelLanding'].forEach(id=>{ const el=document.getElementById(id); if(el) el.textContent = T.langCode; });
  applyTheme(APP_THEME); // refresh theme label text in current language

  const setText = (id, val)=>{ const el=document.getElementById(id); if(el) el.textContent = val; };
  const setHtml = (id, val)=>{ const el=document.getElementById(id); if(el) el.innerHTML = val; };
  const setPh   = (id, val)=>{ const el=document.getElementById(id); if(el) el.placeholder = val; };

  setHtml('landingTitle', T.landingTitle);
  setText('landingSub', T.landingSub);
  setText('enterAppBtn', T.landingCta);
  setText('lf1', T.lf1); setText('lf2', T.lf2); setText('lf3', T.lf3); setText('lf4', T.lf4);
  setText('homeLink', T.homeLink);
  setText('heroSub', T.heroSub);
  setText('lbl-country', T.lblCountry); setText('lbl-city', T.lblCity);
  setText('lbl-start', T.lblStart); setText('lbl-daycount', T.lblDayCount);
  setText('buildBtn', T.buildBtn); setText('aiPlanBtn', T.aiPlanBtn);
  setText('tabBtn-plan', T.tabPlan); setText('tabBtn-docs', T.tabDocs); setText('tabBtn-tools', T.tabTools);
  setText('tabBtn-archive', T.tabArchive); setText('tabBtn-journal', T.tabJournal);
  setText('hdr-archive', T.hdrArchive);
  setText('hdr-journal', T.hdrJournal); setText('journalAddToggle', T.addJournal);
  setText('lbl-jphoto', T.lblJPhoto); setText('lbl-jpick', T.pickPhoto);
  setText('lbl-jplace', T.lblJPlace); setText('lbl-jdate', T.lblJDate);
  setText('lbl-jrating', T.lblJRating); setText('lbl-jreview', T.lblJReview);
  setPh('j-place', T.ph_jplace); setPh('j-review', T.ph_jreview);
  setText('journalCancel', T.cancel); setText('journalConfirm', T.journalSave);
  const jClear = document.getElementById('j-photo-clear'); if(jClear) jClear.textContent = T.removePhoto;
  if(document.getElementById('archiveGrid') && document.getElementById('tab-archive').classList.contains('active')) renderArchive();
  if(document.getElementById('journalGrid') && document.getElementById('tab-journal').classList.contains('active')) renderJournal();
  setText('hdr-flights', T.hdrFlights); setText('hdr-res', T.hdrRes); setText('hdr-notes', T.hdrNotes);
  setText('flightAddToggle', T.addFlight); setText('resAddToggle', T.addRes);
  setText('lbl-fl-airline', T.lblAirline); setText('lbl-fl-no', T.lblFlNo); setText('lbl-fl-date', T.lblFlDate);
  setText('lbl-fl-deparr', T.lblDepArr); setText('lbl-fl-from', T.lblFrom); setText('lbl-fl-to', T.lblTo);
  setText('lbl-fl-gate', T.lblGate); setText('lbl-fl-baggage', T.lblBaggage); setText('lbl-fl-conf', T.lblConf);
  setText('flightCancel', T.cancel); setText('flightConfirm', T.add);
  setText('lbl-res-type', T.lblResType); setText('lbl-res-name', T.lblResName); setText('lbl-res-date', T.lblResDate);
  setText('lbl-res-conf', T.lblResConf); setText('lbl-res-link', T.lblResLink); setText('lbl-res-note', T.lblResNote);
  setText('resCancel', T.cancel); setText('resConfirm', T.add);
  const resTypeSel = document.getElementById('res-type');
  if(resTypeSel){ Array.from(resTypeSel.options).forEach(opt=>{ opt.textContent = T.resTypes[opt.value] || opt.value; }); }
  setPh('tripNotes', T.notesPlaceholder);
  setText('hdr-currency', T.hdrCurrency); setText('lbl-amount', T.lblAmount);
  setText('lbl-curfrom', T.lblCurFrom); setText('lbl-curto', T.lblCurTo);
  setText('curConvertBtn', T.convert); setText('currencyNote', T.currencyNote);
  setText('hdr-weather', T.hdrWeather); setText('weatherNote', ''); 
  const wl = document.getElementById('weatherLoading'); if(wl) wl.textContent = T.weatherLoading;
  setText('hdr-map', T.hdrMap); setText('mapNote', T.mapNote);
  setText('printBtn', T.printBtn); setText('pdfBtn', T.pdfBtn);
  setText('exportBtn', T.exportBtn); setText('importBtn', T.importBtn);
  setText('aiModalTitle', T.aiModalTitle); setText('lbl-budget', T.lblBudget); setText('lbl-triptype', T.lblTripType);
  setText('lbl-interests', T.lblInterests); setText('lbl-food', T.lblFood); setText('lbl-walk', T.lblWalk);
  setText('aiCancelBtn', T.cancel); setText('aiGenerateBtn', T.aiGenerate);
  setPh('fl-airline', APP_LANG==='en' ? 'e.g. Turkish Airlines' : 'ör. Turkish Airlines');
  setPh('fl-no', APP_LANG==='en' ? 'e.g. TK1874' : 'ör. TK1874');
  setPh('fl-from', APP_LANG==='en' ? 'e.g. IST' : 'ör. IST');
  setPh('fl-to', APP_LANG==='en' ? 'e.g. FCO' : 'ör. FCO');
  setPh('fl-gate', APP_LANG==='en' ? 'e.g. T3 / Gate 12' : 'ör. T3 / Kapı 12');
  setPh('fl-baggage', APP_LANG==='en' ? 'e.g. 23kg' : 'ör. 23kg');
  setPh('fl-conf', 'ör. AB12CD'.replace('ör.', APP_LANG==='en' ? 'e.g.' : 'ör.'));
  setPh('res-name', APP_LANG==='en' ? 'e.g. Hotel Artemide' : 'ör. Hotel Artemide');
  setPh('res-conf', APP_LANG==='en' ? 'e.g. 987654' : 'ör. 987654');
  setPh('res-link', APP_LANG==='en' ? 'e.g. https://...' : 'ör. https://...');
  setPh('ai-budget', APP_LANG==='en' ? 'e.g. 120' : 'ör. 120');
  setPh('ai-interests', APP_LANG==='en' ? 'e.g. history, art, nightlife, nature' : 'ör. tarih, sanat, gece hayatı, doğa');
  setPh('ai-food', APP_LANG==='en' ? 'e.g. vegetarian, loves seafood' : 'ör. vejetaryen, deniz mahsulü sever');
  setPh('f-note', t('ph_note')); setPh('res-note', t('ph_note'));
  const tripTypeSel = document.getElementById('ai-type');
  if(tripTypeSel){
    const tripTypeLabels = APP_LANG==='en'
      ? {'romantik çift':'Romantic / couple','çocuklu aile':'Family with kids','solo traveller':'Solo traveller','backpacker':'Backpacker','arkadaş grubu':'Group of friends'}
      : {'romantik çift':'Romantik / çift','çocuklu aile':'Çocuklu aile','solo traveller':'Solo traveller','backpacker':'Backpacker','arkadaş grubu':'Arkadaş grubu'};
    Array.from(tripTypeSel.options).forEach(opt=>{ opt.textContent = tripTypeLabels[opt.value] || opt.value; });
  }
  const walkSel = document.getElementById('ai-walk');
  if(walkSel){
    const walkLabels = APP_LANG==='en' ? {'düşük':'Low','orta':'Medium','yüksek':'High'} : {'düşük':'Düşük','orta':'Orta','yüksek':'Yüksek'};
    Array.from(walkSel.options).forEach(opt=>{ opt.textContent = walkLabels[opt.value] || opt.value; });
  }

  if(document.getElementById('addFormHead')) renderDayPanel();
  renderStats();
  renderFlights();
  renderReservations();
}
function toggleLang(){
  APP_LANG = APP_LANG==='tr' ? 'en' : 'tr';
  localStorage.setItem('itinerarium-lang', APP_LANG);
  applyI18n();
}
document.getElementById('langToggle').addEventListener('click', toggleLang);
document.getElementById('langToggleLanding').addEventListener('click', toggleLang);
