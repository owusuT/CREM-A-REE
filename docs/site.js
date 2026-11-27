const search = document.querySelector('#store-search');
const locator = document.querySelector('#store-locator');
const clear = document.querySelector('#clear-search');
const status = document.querySelector('#store-status');
const stores = [...document.querySelectorAll('#stores .store')];

function filterStores() {
  const words = search.value.toLowerCase().trim().split(/[\s,]+/);
  let matches = 0;

  for (const store of stores) {
    const text = store.textContent.toLowerCase();
    store.hidden = !words.every(word => text.includes(word));
    if (!store.hidden) matches += 1;
  }

  const label = matches === 1 ? 'location' : 'locations';
  status.textContent = matches ? `Showing ${matches} example ${label}` : 'No example locations match your search.';
}

locator.addEventListener('submit', event => {
  event.preventDefault();
  filterStores();
});
clear.addEventListener('click', () => {
  search.value = '';
  filterStores();
  search.focus();
});

const menu = document.querySelector('.menu');
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => { menu.open = false; });
});
