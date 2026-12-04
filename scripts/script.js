// =========================================================
// Сайт-визитка «Пятачок» — интерактивность
// 1. Бургер-меню
// 2. Галерея в модальном окне
// 3. Проверка и отправка формы
// 4. Эффекты при прокрутке
// Плавная прокрутка по якорям сделана в CSS (scroll-behavior)
// =========================================================

// Класс js на <html>: только с ним блоки прячутся перед анимацией
document.documentElement.classList.add('js');


// ---------- 1. Бургер-меню ----------
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

// isOpen: true — открыть меню, false — закрыть
function setMenu(isOpen) {
  nav.classList.toggle('nav--open', isOpen);
  burger.classList.toggle('burger--open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
  burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
}

burger.addEventListener('click', function () {
  setMenu(!nav.classList.contains('nav--open'));
});

// после клика по пункту меню оно закрывается
document.querySelectorAll('.nav__link').forEach(function (link) {
  link.addEventListener('click', function () {
    setMenu(false);
  });
});


// ---------- 2. Галерея в модальном окне ----------
const items = document.querySelectorAll('.gallery__item');
const modal = document.querySelector('.modal');
const modalImage = modal.querySelector('.modal__image');
const modalCaption = modal.querySelector('.modal__caption');
const modalDots = modal.querySelector('.modal__dots');
const closeButton = modal.querySelector('.modal__button--close');

let current = 0; // номер открытой картинки

// Показать картинку с номером index (листание по кругу)
function showImage(index) {
  current = (index + items.length) % items.length;
  const item = items[current];

  modalImage.src = item.dataset.src;
  modalImage.alt = item.querySelector('img').alt;
  modalCaption.textContent = item.dataset.caption;

  // подсвечиваем точку открытой картинки
  Array.from(modalDots.children).forEach(function (dot, i) {
    dot.classList.toggle('modal__dot--active', i === current);
  });
}

// открыть или закрыть окно
function setModal(isOpen) {
  modal.classList.toggle('modal--open', isOpen);
  modal.setAttribute('aria-hidden', !isOpen);
  document.body.classList.toggle('no-scroll', isOpen);

  if (isOpen) {
    closeButton.focus();
  } else {
    items[current].focus(); // возвращаемся к картинке в галерее
  }
}

// Для каждой картинки: клик по ней и своя точка под окном
items.forEach(function (item, index) {
  item.addEventListener('click', function () {
    showImage(index);
    setModal(true);
  });

  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'modal__dot';
  dot.setAttribute('aria-label', 'Изображение ' + (index + 1));
  dot.addEventListener('click', function () {
    showImage(index);
  });
  modalDots.appendChild(dot);
});

modal.querySelector('.modal__button--prev').addEventListener('click', function () {
  showImage(current - 1);
});
modal.querySelector('.modal__button--next').addEventListener('click', function () {
  showImage(current + 1);
});
closeButton.addEventListener('click', function () {
  setModal(false);
});

// Клик по тёмному фону закрывает окно
modal.addEventListener('click', function (event) {
  if (event.target === modal) {
    setModal(false);
  }
});

// Клавиатура: Esc — закрыть, стрелки — листать
document.addEventListener('keydown', function (event) {
  if (!modal.classList.contains('modal--open')) return;

  if (event.key === 'Escape') setModal(false);
  if (event.key === 'ArrowLeft') showImage(current - 1);
  if (event.key === 'ArrowRight') showImage(current + 1);
});


// ---------- 3. Форма обратной связи ----------
const form = document.querySelector('.form');
const submitButton = form.querySelector('.form__button');
const statusText = form.querySelector('.form__status');
const fields = form.querySelectorAll('.form__input');

// Возвращает текст ошибки для поля или пустую строку, если всё верно
function getError(field) {
  const value = field.value.trim();

  if (value === '') return 'Заполните это поле.';
  if (field.name === 'name' && value.length < 2) return 'Имя должно быть не короче двух букв.';
  if (field.name === 'email' && !/^\S+@\S+\.\S+$/.test(value)) return 'Адрес должен выглядеть как name@example.com.';
  if (field.name === 'message' && value.length < 5) return 'Сообщение слишком короткое.';
  return '';
}

// Показать (или убрать, если text пустой) ошибку под полем
function setError(field, text) {
  document.getElementById(field.id + '-error').textContent = text;
  field.classList.toggle('form__input--error', text !== '');
  field.setAttribute('aria-invalid', text !== '');
}

// Сообщение под кнопкой: type — 'success' или 'error'
function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = 'form__status form__status--' + type;
}

// когда поле исправляют, ошибка исчезает
fields.forEach(function (field) {
  field.addEventListener('input', function () {
    setError(field, '');
  });
});

// после анимации «вздрагивания» убираем класс, чтобы она сработала ещё раз
form.addEventListener('animationend', function () {
  form.classList.remove('form--shake');
});

form.addEventListener('submit', async function (event) {
  event.preventDefault(); // не перезагружаем страницу
  showStatus('', 'success');

  let isValid = true;
  fields.forEach(function (field) {
    const error = getError(field);
    setError(field, error);
    if (error) isValid = false;
  });

  if (!isValid) {
    showStatus('Исправьте поля, отмеченные красным.', 'error');
    form.classList.add('form--shake');
    return;
  }

  // пока в index.html не вставлен свой адрес Formspree
  if (form.getAttribute('action').includes('ВАШ_ID')) {
    showStatus('Форма пока не подключена: вставьте свой адрес Formspree в атрибут action.', 'error');
    return;
  }

  submitButton.disabled = true;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) throw new Error();

    showStatus('Спасибо! Сообщение улетело, как воздушный шарик.', 'success');
    form.reset();
  } catch (error) {
    showStatus('Не получилось отправить сообщение. Попробуйте позже.', 'error');
  }

  submitButton.disabled = false;
});


// ---------- 4. Эффекты при прокрутке ----------
const header = document.querySelector('.header');
const toTop = document.querySelector('.to-top');

function onScroll() {
  header.classList.toggle('header--scrolled', window.scrollY > 10); // тень шапки
  toTop.classList.toggle('to-top--visible', window.scrollY > 600);  // кнопка «Наверх»
}

window.addEventListener('scroll', onScroll);
onScroll();

// Блоки с классом reveal плавно появляются, когда попадают на экран
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal--visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(function (block) {
  observer.observe(block);
});
