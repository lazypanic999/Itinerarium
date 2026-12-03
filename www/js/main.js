/* ---------------- STARTUP ---------------- */
init();
document.getElementById('tripSubtitle').addEventListener('input', ()=>{
  state.subtitle = document.getElementById('tripSubtitle').value;
  saveStore();
});
