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


// ---------- 3. Галерея в модальном окне ----------
const galleryItems = document.querySelectorAll('.gallery__item');
const modal = document.querySelector('#modal');
const modalImage = modal.querySelector('.modal__image');
const modalCaption = modal.querySelector('.modal__caption');
const modalDots = modal.querySelector('.modal__dots');
const closeButton = modal.querySelector('.modal__button--close');
const prevButton = modal.querySelector('.modal__button--prev');
const nextButton = modal.querySelector('.modal__button--next');

let currentIndex = 0;      // номер открытой картинки
let lastFocused = null;    // элемент, на который вернём фокус после закрытия

// Создаём по одной точке на каждую картинку
galleryItems.forEach(function (item, index) {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'modal__dot';
  dot.setAttribute('aria-label', 'Изображение ' + (index + 1));
  dot.addEventListener('click', function () {
    showImage(index);
  });
  modalDots.appendChild(dot);
});

const dots = modalDots.querySelectorAll('.modal__dot');

// Показать картинку с номером index
function showImage(index) {
  // если вышли за границы — переходим на другой конец (листание по кругу)
  if (index < 0) {
    index = galleryItems.length - 1;
  }
  if (index >= galleryItems.length) {
    index = 0;
  }
  currentIndex = index;

  const item = galleryItems[index];
  const smallImage = item.querySelector('.gallery__image');

  modalImage.src = item.dataset.src;
  modalImage.alt = smallImage.alt;
  modalCaption.textContent = item.dataset.caption;

  // подсвечиваем точку открытой картинки
  dots.forEach(function (dot, dotIndex) {
    dot.classList.toggle('modal__dot--active', dotIndex === index);
  });
}

function openModal(index) {
  lastFocused = document.activeElement;
  showImage(index);
  modal.hidden = false;
  document.body.classList.add('no-scroll');
  closeButton.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove('no-scroll');
  if (lastFocused) {
    lastFocused.focus();
  }
}

galleryItems.forEach(function (item, index) {
  item.addEventListener('click', function () {
    openModal(index);
  });
});

closeButton.addEventListener('click', closeModal);

prevButton.addEventListener('click', function () {
  showImage(currentIndex - 1);
});

nextButton.addEventListener('click', function () {
  showImage(currentIndex + 1);
});

// Клик по тёмному фону (но не по картинке) закрывает окно
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    closeModal();
  }
});

// Управление с клавиатуры: Esc — закрыть, стрелки — листать
document.addEventListener('keydown', function (event) {
  if (modal.hidden) {
    return;
  }
  if (event.key === 'Escape') {
    closeModal();
  } else if (event.key === 'ArrowLeft') {
    showImage(currentIndex - 1);
  } else if (event.key === 'ArrowRight') {
    showImage(currentIndex + 1);
  }
});
