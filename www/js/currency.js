/* ---------------- CURRENCY ---------------- */
document.getElementById('curConvertBtn').addEventListener('click', async ()=>{
  const amount = document.getElementById('cur-amount').value || 1;
  const from = document.getElementById('cur-from').value;
  const to = document.getElementById('cur-to').value;
  const resultEl = document.getElementById('curResult');
  resultEl.textContent = t('calculating');
  try{
    if(from === to){
      resultEl.textContent = `${amount} ${from} = ${amount} ${to}`;
      return;
    }
    const res = await fetch(`https://api.frankfurter.app/latest?amount=${amount}&from=${from}&to=${to}`);
    const data = await res.json();
    const val = data.rates[to];
    resultEl.textContent = `${amount} ${from} = ${val.toFixed(2)} ${to}`;
  }catch(e){
    resultEl.textContent = t('rateError');
  }
});
