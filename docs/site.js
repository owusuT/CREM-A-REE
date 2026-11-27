const search = document.querySelector('#store-search');
const clear = document.querySelector('#clear-search');
const status = document.querySelector('#store-status');
const stores = [...document.querySelectorAll('#stores .store')];

function filterStores() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  let matches = 0;

  for (const store of stores) {
    const text = store.textContent.toLowerCase();
    store.hidden = !words.every(word => text.includes(word));
    if (!store.hidden) matches += 1;
  }

  status.textContent = matches ? '' : 'No example locations match your search.';
}

search.addEventListener('input', filterStores);
clear.addEventListener('click', () => {
  search.value = '';
  filterStores();
  search.focus();
});

const menu = document.querySelector('.menu');
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { menu.open = false; });
});
