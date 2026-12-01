// ปุ่ม "สารบัญ" สำหรับหน้าบทเรียนบนจอแคบ
(() => {
  const doc = document.querySelector('.doc'), menu = document.getElementById('menu');
  if (!doc || !menu) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'sheet-btn';
  b.setAttribute('aria-controls', 'menu');
  const set = open => {
    doc.classList.toggle('open', open);
    b.setAttribute('aria-expanded', open);
    b.textContent = open ? '✕ ปิด' : '☰ สารบัญ';
  };
  b.onclick = () => set(!doc.classList.contains('open'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.body.append(b);
  document.documentElement.classList.add('has-sheet');
  set(false);
})();
