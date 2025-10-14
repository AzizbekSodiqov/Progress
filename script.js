const btn = document.getElementById("modeBtn");
const body = document.body;

btn.addEventListener("click", () => {
  body.classList.toggle("dark");

  if (body.classList.contains("dark")) {
    btn.textContent = "";
  } else {
    btn.textContent = "";
  }
});

// elementlarni aniqlaymiz
const menuBtn = document.getElementById('menuBtn'); // hamburger
const menu = document.getElementById('menu');       // fullscreen menu
const closeX = document.getElementById('x');        // X tugma inside menu

// ochish - faqat 998px va pastda
menuBtn && menuBtn.addEventListener('click', () => {
  if (window.innerWidth <= 998) {
    menu.classList.add('open');
    // optionally block body scroll
    document.body.style.overflow = 'hidden';
  }
});

// yopish — X tugma
closeX && closeX.addEventListener('click', () => {
  menu.classList.remove('open');
  document.body.style.overflow = ''; // restore
});

// yopish — agar foydalanuvchi menu ichidagi har qanday linkni bosganida ham
menu && menu.addEventListener('click', (e) => {
  const target = e.target;
  if (target.tagName === 'A' || target.tagName === 'LI') {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// responsiveda o‘lcham o‘zgarganda (misol: desktopga qaytsa) menyuni yopish
window.addEventListener('resize', () => {
  if (window.innerWidth > 998 && menu.classList.contains('open')) {
    menu.classList.remove('open');
    document.body.style.overflow = '';
  }
});


// Carousel

$(document).ready(function () {
  $(".owl-carousel").owlCarousel({
      loop: true,
      margin: 10,
      nav: true,
      autoplay: true,
      autoplayTimeout: 2000,
      responsive:{
        0:{ items:1 },
        576:{ items:2 },
        768:{ items:3 },
        1200:{ items:4 },
  });
});



