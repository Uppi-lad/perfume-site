// ===== Переключатель темы =====
var root = document.documentElement;
document.getElementById('theme-toggle').addEventListener('click', function () {
  var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});

// ===== Фильтр каталога =====
var filters = document.querySelectorAll('.filter');
var products = document.querySelectorAll('.product');

function applyFilter(group) {
  filters.forEach(function (b) {
    var on = b.dataset.filter === group;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
  products.forEach(function (p) {
    p.hidden = group !== 'all' && p.dataset.group !== group;
  });
}
filters.forEach(function (b) {
  b.addEventListener('click', function () { applyFilter(b.dataset.filter); });
});
// Ссылки меню «Женские / Мужские / Унисекс» тоже включают фильтр
document.querySelectorAll('[data-filter-link]').forEach(function (a) {
  a.addEventListener('click', function () { applyFilter(a.dataset.filterLink); });
});

// ===== Корзина (счётчик, хранится в браузере) =====
var countEl = document.getElementById('cart-count');
var count = parseInt(localStorage.getItem('cart') || '0', 10);
countEl.textContent = count;
document.querySelectorAll('.add-to-cart').forEach(function (btn) {
  btn.addEventListener('click', function () {
    count += 1;
    countEl.textContent = count;
    localStorage.setItem('cart', count);
    btn.textContent = 'Добавлено';
    setTimeout(function () { btn.textContent = 'В корзину'; }, 1200);
  });
});

// ===== Подписка (пока без отправки на сервер) =====
document.getElementById('subscribe-form').addEventListener('submit', function (e) {
  e.preventDefault();
  document.getElementById('form-msg').textContent = 'Спасибо! Мы пришлём письмо о новинках.';
  e.target.reset();
});
