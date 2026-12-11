// День 8. Калькулятор стоимости: мгновенный пересчёт при любом изменении
const PRICE  = {45: 1100, 60: 1400, 90: 1900};   // ₽ за занятие
const TARIFF = {value: 1, comfort: 1.35, power: 1.8};
const fmt = new Intl.NumberFormat('ru-RU');

function calc(){
  const dur    = +document.querySelector('#duration').value;
  const raw    = +document.querySelector('#count').value || 0;      // пустое поле -> 0, не NaN
  const count  = Math.min(Math.max(Math.floor(raw), 0), 99);
  const tariff = document.querySelector('input[name="tariff"]:checked').value;
  const total  = Math.round(PRICE[dur] * count * TARIFF[tariff]);
  const one    = Math.round(PRICE[dur] * TARIFF[tariff]);

  const out = document.querySelector('#total');
  out.textContent = fmt.format(total) + ' ₽';
  out.classList.remove('pop'); void out.offsetWidth; out.classList.add('pop');

  document.querySelector('#note').textContent = count
    ? fmt.format(one) + ' ₽ за занятие · ' + PRICE[dur] + ' × ' + count + ' × ' + TARIFF[tariff]
    : 'Укажите количество занятий';
}

document.querySelectorAll('#duration, #count, input[name="tariff"]')
  .forEach(el => el.addEventListener('input', calc));

// кнопки длительности
const duration = document.querySelector('#duration');
document.querySelectorAll('#pills .pill').forEach(b => b.addEventListener('click', () => {
  document.querySelectorAll('#pills .pill').forEach(x => x.classList.toggle('on', x === b));
  duration.value = b.dataset.v;
  duration.dispatchEvent(new Event('input'));
}));

// стрелки − / +
const count = document.querySelector('#count');
function step(d){
  count.value = Math.min(Math.max((+count.value || 0) + d, 1), 99);
  count.dispatchEvent(new Event('input'));
}
document.querySelector('#minus').addEventListener('click', () => step(-1));
document.querySelector('#plus').addEventListener('click', () => step(1));

calc();   // пересчёт сразу при загрузке
