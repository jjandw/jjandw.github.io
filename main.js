// Progressive enhancement: project copy and the default receipt are HTML.
const slider = document.querySelector('#discount');
const rate = document.querySelector('#rate');
const margin = document.querySelector('#margin');

function updateReceipt() {
  const discount = Number(slider.value);
  // Calculate in fen to keep whole-cent results; prices are illustrative.
  const salePrice = Math.round(2000 * (100 - discount) / 100);
  const marginYuan = (salePrice - 800) / 100;
  rate.textContent = discount + '%';
  margin.value = (marginYuan < 0 ? '−¥' : '¥') + Math.abs(marginYuan).toFixed(2);
  slider.setAttribute('aria-valuetext', discount + ' percent, margin ' + marginYuan.toFixed(2) + ' yuan');
}
if (slider && rate && margin) {
  slider.addEventListener('input', updateReceipt);
  updateReceipt();
  document.querySelector('#static-discount').hidden = true;
  document.querySelector('#controls').hidden = false;
}
// Open the native disclosure before following a project link to the note.
document.querySelectorAll('a[href="#research-note"]').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('#research-note').open = true;
  });
});

// Start each project artwork once, when the reader actually reaches it.
// The base style is visible, including when the observer is unavailable.
if ('IntersectionObserver' in window) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-in-view');
      arrivals.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('.project-image, .sdk-art').forEach(art => arrivals.observe(art));
}
