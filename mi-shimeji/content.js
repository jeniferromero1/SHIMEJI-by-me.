(function () {
  if (document.getElementById('mi-shimeji-web')) return;

  const pet = document.createElement('div');
  pet.id = 'mi-shimeji-web';
  pet.innerHTML = `
    <svg viewBox="0 0 100 100" width="80" height="80">
      <polygon points="20,40 28,12 45,32" fill="#ffffff" stroke="#222" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="80,40 72,12 55,32" fill="#ffffff" stroke="#222" stroke-width="4" stroke-linejoin="round"/>
      <rect x="18" y="28" width="64" height="54" rx="26" fill="#ffffff" stroke="#222" stroke-width="4"/>
      <circle cx="38" cy="52" r="5" fill="#222"/>
      <circle cx="62" cy="52" r="5" fill="#222"/>
      <ellipse cx="29" cy="60" rx="5" ry="3" fill="#ff9eb5"/>
      <ellipse cx="71" cy="60" rx="5" ry="3" fill="#ff9eb5"/>
      <path d="M 45 60 Q 50 65 55 60" fill="none" stroke="#222" stroke-width="3" stroke-linecap="round"/>
      <ellipse id="web-foot1" cx="36" cy="84" rx="8" ry="6" fill="#ffffff" stroke="#222" stroke-width="4"/>
      <ellipse id="web-foot2" cx="64" cy="84" rx="8" ry="6" fill="#ffffff" stroke="#222" stroke-width="4"/>
    </svg>
  `;
  document.body.appendChild(pet);

  const menu = document.createElement('div');
  menu.id = 'mi-shimeji-menu';
  menu.innerHTML = `
    <div id="web-btn-jump">Saltar</div>
    <div id="web-btn-hide">Ocultar en esta pestaña</div>
  `;
  document.body.appendChild(menu);

  const foot1 = pet.querySelector('#web-foot1');
  const foot2 = pet.querySelector('#web-foot2');

  const size = 80;
  let x = 100;
  let y = window.innerHeight - size;
  let vx = 2;
  let vy = 0;
  const gravity = 0.8;
  let isDragging = false;
  let frame = 0;

  pet.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isDragging = true;
    vy = 0;
    menu.style.display = 'none';
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    x = Math.max(0, Math.min(window.innerWidth - size, e.clientX - size / 2));
    y = Math.max(0, Math.min(window.innerHeight - size, e.clientY - size / 2));
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  pet.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    menu.style.left = `${x}px`;
    menu.style.top = `${Math.max(10, y - 70)}px`;
    menu.style.display = 'block';
  });

  menu.querySelector('#web-btn-jump').addEventListener('click', () => {
    vy = -15;
    menu.style.display = 'none';
  });

  menu.querySelector('#web-btn-hide').addEventListener('click', () => {
    pet.remove();
    menu.remove();
  });

  function update() {
    if (!document.body.contains(pet)) return;

    const floor = window.innerHeight - size;
    const maxRight = window.innerWidth - size;

    if (!isDragging) {
      if (y < floor || vy < 0) {
        vy += gravity;
        y += vy;
        if (y >= floor) {
          y = floor;
          vy = 0;
        }
      } else {
        x += vx;
        if (x <= 0 || x >= maxRight) {
          vx *= -1;
        }
        frame++;
        const step = Math.sin(frame * 0.25) * 4;
        foot1.setAttribute('cy', 84 + step);
        foot2.setAttribute('cy', 84 - step);
      }
    }

    pet.style.left = `${x}px`;
    pet.style.top = `${y}px`;

    requestAnimationFrame(update);
  }

  update();
})();
