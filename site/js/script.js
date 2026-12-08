// бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  const setOpen = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setOpen(false)));
}

/* ВРЕМЕННО ОТКЛЮЧЕНО: слайдер отзывов. Чтобы включить — убери // в начале строк */
// const cards = [...document.querySelectorAll('#revs .rev')];
// const dots = [...document.querySelectorAll('.dots i')];
// if (cards.length) {
//   let cur = 1;
//   const show = i => {
//     cur = (i + cards.length) % cards.length;
//     cards.forEach((c, k) => c.classList.toggle('on', k === cur));
//     dots.forEach((d, k) => d.classList.toggle('on', k === cur));
//   };
//   document.getElementById('prev').onclick = () => show(cur - 1);
//   document.getElementById('next').onclick = () => show(cur + 1);
//   cards.forEach((c, k) => c.onclick = () => show(k));
//   dots.forEach((d, k) => d.onclick = () => show(k));
// }

/* ВРЕМЕННО ОТКЛЮЧЕНО: калькулятор. Чтобы включить — убери // в начале строк */
// if (document.getElementById('range')) {
//   // Калькулятор стоимости курса
//   const BASE = 2000;            // базовая цена занятия 60 мин, ₽
//   let dur = 1;                  // коэффициент длительности
//   let tariff = 1.2;             // коэффициент тарифа
//
//   const range = document.getElementById('range');
//   const cnt = document.getElementById('cnt');
//   const total = document.getElementById('total');
//
//   function calc(animate) {
//     const n = +range.value;
//     const sum = Math.round(BASE * dur * tariff) * n;
//     cnt.textContent = n;
//     total.textContent = sum.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
//     range.style.setProperty('--p', ((n - range.min) / (range.max - range.min)) * 100 + '%');
//     if (animate) {
//       total.classList.remove('pop');
//       void total.offsetWidth;
//       total.classList.add('pop');
//     }
//   }
//
//   function group(id, cls, onPick) {
//     const box = document.getElementById(id);
//     box.addEventListener('click', e => {
//       const b = e.target.closest('.' + cls);
//       if (!b) return;
//       box.querySelectorAll('.' + cls).forEach(x => x.classList.toggle('on', x === b));
//       onPick(+b.dataset.k);
//       calc(true);
//     });
//   }
//
//   group('pills', 'pill', k => dur = k);
//   group('tariffs', 'tariff', k => tariff = k);
//   range.addEventListener('input', () => calc(true));
//
//   // Кнопка «Записаться на курс»
//   const order = document.getElementById('order');
//   order.addEventListener('click', () => {
//     const old = order.textContent;
//     order.textContent = 'Заявка отправлена ✓';
//     setTimeout(() => order.textContent = old, 2000);
//   });
//
//   calc(false);
// }
