const filters = [...document.querySelectorAll('.tags a')];
const pieces = document.querySelectorAll('.piece');

function filterWorks() {
  const selected = filters.find(link => link.hash === location.hash) || filters[0];
  const tag = selected.hash.slice(1);
  for (const filter of filters) {
    if (filter === selected) filter.setAttribute('aria-current', 'true');
    else filter.removeAttribute('aria-current');
  }
  let count = 0;
  for (const piece of pieces) {
    piece.hidden = tag !== 'all' && !piece.dataset.tags.split(' ').includes(tag);
    if (!piece.hidden) count++;
  }
  const title = tag === 'all' ? '全部作品' : selected.textContent;
  document.getElementById('result').textContent = `[${title} / ${String(count).padStart(2, '0')}]`;
}
window.addEventListener('hashchange', filterWorks);
filterWorks();
