// День 9. Форма записи: валидация строго по ТЗ
const RE_FIO   = /^[А-Яа-яЁё\s]+$/;                    // кириллица и пробелы
const RE_PHONE = /^\+7\(\d{3}\)-\d{3}-\d{2}-\d{2}$/;  // +7(XXX)-XXX-XX-XX
const RE_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;      // формат e-mail

const form   = document.getElementById('signup');
const fio    = document.getElementById('fio');
const phone  = document.getElementById('phone');
const email  = document.getElementById('email');
const course = document.getElementById('course');
const agree  = document.getElementById('agree');

function setError(input, msg){
  const field = input.closest('.field');
  field.classList.toggle('field--error', Boolean(msg));
  field.querySelector('.field__error').textContent = msg || '';
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

const rules = [
  [fio,    v => !v.trim() ? 'Введите ФИО' : RE_FIO.test(v.trim()) ? '' : 'Только кириллица и пробелы'],
  [phone,  v => !v ? 'Введите телефон' : RE_PHONE.test(v) ? '' : 'Формат +7(XXX)-XXX-XX-XX'],
  [email,  v => !v.trim() ? 'Введите e-mail' : RE_EMAIL.test(v.trim()) ? '' : 'Некорректный e-mail'],
  [course, v => v ? '' : 'Выберите курс'],
  [agree,  () => agree.checked ? '' : 'Необходимо согласие на обработку данных']
];

function check(input){
  const rule = rules.find(r => r[0] === input);
  const msg = rule[1](input.type === 'checkbox' ? '' : input.value);
  setError(input, msg);
  return !msg;
}
function validate(){
  return rules.map(r => check(r[0])).every(Boolean);   // проверяем все поля, не только до первой ошибки
}

// ---- маска телефона: +7(XXX)-XXX-XX-XX ----
function national(v){                       // 10 цифр без кода страны
  let d = v.replace(/\D/g, '');
  if (d[0] === '7' || d[0] === '8') d = d.slice(1);   // 8 → 7, код страны отбрасываем
  return d.slice(0, 10);
}
function format(n){
  let out = '+7';
  if (n.length > 0) out += '(' + n.slice(0, 3);
  if (n.length >= 3) out += ')';
  if (n.length > 3) out += '-' + n.slice(3, 6);
  if (n.length > 6) out += '-' + n.slice(6, 8);
  if (n.length > 8) out += '-' + n.slice(8, 10);
  return out;
}
let lastN = '';
phone.addEventListener('input', e => {
  let n = national(phone.value);
  const deleting = e.inputType && e.inputType.startsWith('delete');
  if (deleting && n === lastN) n = n.slice(0, -1);     // удалили скобку/дефис → удаляем цифру
  lastN = n;
  phone.value = (!n && deleting) ? '' : format(n);
});
phone.addEventListener('focus', () => { if (!phone.value) phone.value = '+7'; });
phone.addEventListener('blur',  () => { if (phone.value === '+7') phone.value = ''; });

// ---- проверка при blur и при submit ----
rules.forEach(([el]) => {
  el.addEventListener('blur', () => check(el));
  el.addEventListener('input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });
  el.addEventListener('change', () => check(el));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  if (!validate()) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;                                           // отправка блокируется до валидности
  }
  sendToServer();
});

const fields = {fio, phone, email, course};
const okBox  = document.getElementById('ok');
const submitBtn = form.querySelector('button[type="submit"]');

function showSuccess(msg){ okBox.className = 'form-ok'; okBox.textContent = msg; okBox.hidden = false; }
function showFormError(msg){ okBox.className = 'form-ok err'; okBox.textContent = msg; okBox.hidden = false; }

// День 10: отправка валидной формы на server/save.php
async function sendToServer(){
  okBox.hidden = true;
  submitBtn.disabled = true;
  try {
    const res = await fetch('../server/save.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        fio: fio.value.trim(),
        phone: phone.value,
        email: email.value.trim(),
        course_id: +course.value
      })
    });
    const data = await res.json();
    if (data.ok) {
      showSuccess('Вы записаны! Менеджер свяжется с вами.');
      form.reset();
      lastN = '';
      rules.forEach(r => setError(r[0]));
    } else {
      Object.entries(data.errors || {}).forEach(([k, msg]) => {
        if (fields[k]) setError(fields[k], msg); else showFormError(msg);
      });
    }
  } catch (err) {
    showFormError('Сервер недоступен. Попробуйте ещё раз.');
  } finally {
    submitBtn.disabled = false;
  }
}

// выбор курса из ссылки со страницы «Курсы»: signup.html?course=de
const pre = new URLSearchParams(location.search).get('course');
if (pre && [...course.options].some(o => o.value === pre)) course.value = pre;
