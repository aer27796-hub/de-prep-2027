// День 8. Слайдер отзывов: стрелки, точки, зацикливание, автопрокрутка с паузой
let index = 0;
const track = document.querySelector('.slider__track');
const slides = track.children.length;
const dots = document.querySelectorAll('.slider__dot');
const box = document.querySelector('.slider');

function go(i){
  index = (i + slides) % slides;                       // зацикливание
  track.style.transform = 'translateX(-' + index * 100 + '%)';
  dots.forEach((d, k) => {
    d.classList.toggle('active', k === index);
    d.setAttribute('aria-current', k === index ? 'true' : 'false');
  });
}
document.querySelector('.slider__prev').addEventListener('click', () => go(index - 1));
document.querySelector('.slider__next').addEventListener('click', () => go(index + 1));
dots.forEach((d, k) => d.addEventListener('click', () => go(k)));

// автопрокрутка: всегда ровно один таймер
let timer = null;
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function start(){ stop(); if (!reduce) timer = setInterval(() => go(index + 1), 4000); }
function stop(){ clearInterval(timer); timer = null; }

box.addEventListener('mouseenter', stop);
box.addEventListener('mouseleave', start);
box.addEventListener('focusin', stop);
box.addEventListener('focusout', start);
go(0);
start();
