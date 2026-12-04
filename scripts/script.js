// =========================================================
// Сайт-визитка «Пятачок» — интерактивность
// 1. Бургер-меню
// 2. Плавная прокрутка по якорям
// 3. Галерея в модальном окне
// 4. Проверка и отправка формы
// =========================================================


// ---------- 1. Бургер-меню ----------
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

// открыть или закрыть меню
function toggleMenu() {
  const isOpen = nav.classList.toggle('nav--open');
  burger.classList.toggle('burger--open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
}

// закрыть меню (нужно после клика по пункту меню)
function closeMenu() {
  nav.classList.remove('nav--open');
  burger.classList.remove('burger--open');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Открыть меню');
}

burger.addEventListener('click', toggleMenu);


// ---------- 2. Плавная прокрутка ----------
// Находим все ссылки, которые ведут на якорь внутри страницы (href начинается с #)
const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach(function (link) {
  link.addEventListener('click', function (event) {
    const targetId = link.getAttribute('href');   // например "#about"
    const target = document.querySelector(targetId);

    if (!target) {
      return; // такого блока нет — ничего не делаем
    }

    event.preventDefault();                       // отменяем мгновенный переход
    target.scrollIntoView({ behavior: 'smooth' });
    closeMenu();                                  // на телефоне прячем меню
  });
});
