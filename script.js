// ===== 1. 手機版選單開關 =====
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');

menuBtn.addEventListener('click', () => {
  const open = menuBtn.getAttribute('aria-expanded') === 'true';
  menuBtn.setAttribute('aria-expanded', String(!open));
  menuBtn.setAttribute('aria-label', open ? '開啟選單' : '關閉選單');
  nav.classList.toggle('is-open', !open);
});

// 點選選單項目後自動關閉
nav.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    menuBtn.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  })
);

// ===== 2. 捲動到畫面時淡入 =====
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// ===== 3. 頁尾年份自動更新 =====
document.getElementById('year').textContent = new Date().getFullYear();
