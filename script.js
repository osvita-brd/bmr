// Клік по кнопці - розгорнути/згорнути деталі

document.addEventListener('DOMContentLoaded', function () {

  // =====================================
  // 1. РОЗГОРТАННЯ НОВИН
  // =====================================

  document.querySelectorAll('.news-item.window').forEach(card => {
    const btn = card.querySelector('.toggle-btn');
    const extra = card.querySelector('.news-extra');

    if (!btn || !extra) return;

    extra.classList.add('collapsed');
    btn.textContent = 'Показати деталі';
    card.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', function () {
      const isCollapsed = extra.classList.contains('collapsed');

      extra.classList.toggle('collapsed');

      btn.textContent = isCollapsed
        ? 'Згорнути'
        : 'Показати деталі';

      card.setAttribute(
        'aria-expanded',
        isCollapsed ? 'true' : 'false'
      );
    });
  });


  // =====================================
  // 2. МОБІЛЬНЕ МЕНЮ
  // =====================================

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const overlay = document.querySelector('.nav-overlay');

  function openMenu() {
    if (!menuToggle || !nav || !overlay) return;

    nav.classList.add('active');
    overlay.classList.add('active');
    menuToggle.classList.add('active');

    document.body.classList.add('menu-open');
    document.body.style.overflow = 'hidden';

    menuToggle.setAttribute('aria-expanded', 'true');
  }

  function closeMenu() {
    if (!menuToggle || !nav || !overlay) return;

    nav.classList.remove('active');
    overlay.classList.remove('active');
    menuToggle.classList.remove('active');

    document.body.classList.remove('menu-open');
    document.body.style.overflow = '';

    menuToggle.setAttribute('aria-expanded', 'false');

    document.querySelectorAll('.has-submenu').forEach(item => {
      item.classList.remove('open');
    });
  }

  if (menuToggle && nav && overlay) {
    menuToggle.addEventListener('click', function () {
      if (nav.classList.contains('active')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    overlay.addEventListener('click', closeMenu);
  }


  // =====================================
  // 3. ПІДМЕНЮ
  // =====================================

  document.querySelectorAll('.submenu-toggle').forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();

        const parent = link.closest('.has-submenu');

        if (parent) {
          parent.classList.toggle('open');
        }
      }
    });
  });


  // =====================================
  // 4. СНІГ ТІЛЬКИ ВЗИМКУ
  // =====================================

  const snowLayers = document.querySelectorAll('.snow');
  const month = new Date().getMonth();

  const isWinter = month === 11 || month === 0 || month === 1;

  snowLayers.forEach(layer => {
    layer.style.display = isWinter ? 'block' : 'none';
  });


  // =====================================
  // 5. ВІДКРИТТЯ ФОТО У ВЕЛИКОМУ РОЗМІРІ
  // =====================================

  const modal = document.getElementById('imgModal');
  const modalImg = document.getElementById('modalImg');

  function openModal(src, alt) {
    if (!modal || !modalImg) return;

    modalImg.src = src;
    modalImg.alt = alt || '';

    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal || !modalImg) return;

    modal.style.display = 'none';
    modalImg.src = '';

    document.body.style.overflow = '';
  }

  // Натискання на будь-яке фото новини
  document.addEventListener('click', function (e) {
    const image = e.target.closest('.news-img');

    if (image) {
      openModal(image.src, image.alt);
    }
  });

  // Закриття кнопкою
  const modalClose = document.getElementById('modalClose');

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Закриття натисканням на затемнений фон
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // Закриття клавішею Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeMenu();
    }
  });

});
