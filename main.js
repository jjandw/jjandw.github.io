const slider = document.querySelector('#discount');
const rate = document.querySelector('#rate');
const margin = document.querySelector('#margin');

function updateReceipt() {
  const discount = Number(slider.value);
  // Work in fen so the receipt always rounds to whole cents.
  const salePrice = Math.round(2000 * (100 - discount) / 100);
  const marginYuan = (salePrice - 800) / 100;
  rate.textContent = discount + '%';
  margin.value = (marginYuan < 0 ? '−¥' : '¥') + Math.abs(marginYuan).toFixed(2);
  slider.setAttribute('aria-valuetext', discount + ' percent, margin ' + marginYuan.toFixed(2) + ' yuan');
}

slider.addEventListener('input', updateReceipt);
updateReceipt();
document.querySelector('#static-discount').hidden = true;
document.querySelector('#controls').hidden = false;
