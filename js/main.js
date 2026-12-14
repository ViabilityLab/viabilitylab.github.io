// Viability Lab landing — минимальный JS без зависимостей.
(function () {
  'use strict';

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();

  // WhatsApp: номер собирается здесь, чтобы не лежать в HTML открытым текстом (от простых парсеров).
  var wa = document.getElementById('wa');
  if (wa) {
    var n = ['7', '777', '248', '45', '35'].join('');
    var t = 'Здравствуйте! Хочу получить ранний доступ к Viability Lab.';
    wa.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent(t);
    wa.hidden = false;
  }

  // Форма: пока endpoint не задан (data-endpoint), только показываем сообщение.
  var form = document.querySelector('.form');
  if (!form) return;
  var msg = form.querySelector('.form__msg');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var endpoint = form.getAttribute('data-endpoint');
    if (!endpoint) {
      msg.textContent = 'Форма в режиме предпросмотра: приём заявок ещё не подключён.';
      return;
    }
    fetch(endpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      form.reset();
      msg.textContent = 'Спасибо! Мы свяжемся с вами.';
    }).catch(function () {
      msg.textContent = 'Не удалось отправить. Попробуйте позже.';
    });
  });
})();
