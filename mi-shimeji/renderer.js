const { ipcRenderer } = require('electron');

const pet = document.getElementById('shimeji');
const menu = document.getElementById('menu');

const size = 96;
let x = 200;
let y = window.innerHeight - size;
let vx = 2;
let vy = 0;
const gravity = 0.8;

let isDragging = false;
let frame = 0;

function enableMouse() {
  ipcRenderer.send('set-ignore-mouse', false);
}
function disableMouse() {
  if (!isDragging && menu.style.display !== 'block') {
    ipcRenderer.send('set-ignore-mouse', true);
  }
}

pet.addEventListener('mouseenter', enableMouse);
pet.addEventListener('mouseleave', disableMouse);
menu.addEventListener('mouseenter', enableMouse);
menu.addEventListener('mouseleave', disableMouse);

pet.addEventListener('mousedown', (e) => {
  if (e.button !== 0) return;
  isDragging = true;
  vy = 0;
  menu.style.display = 'none';
  pet.src = 'sprites/drag.png';
});

window.addEventListener('mousemove', (e) => {
  if (!isDragging) return;
  x = e.clientX - size / 2;
  y = e.clientY - size / 2;
});

window.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
    disableMouse();
  }
});

pet.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  menu.style.left = `${x}px`;
  menu.style.top = `${Math.max(10, y - 70)}px`;
  menu.style.display = 'block';
  enableMouse();
});

document.getElementById('btn-jump').addEventListener('click', () => {
  vy = -15;
  menu.style.display = 'none';
  disableMouse();
});

document.getElementById('btn-close').addEventListener('click', () => {
  ipcRenderer.send('close-app');
});

function update() {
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
      pet.src = Math.floor(frame / 10) % 2 === 0 ? 'sprites/walk1.png' : 'sprites/walk2.png';
      pet.style.transform = vx < 0 ? 'scaleX(-1)' : 'scaleX(1)';
    }
  }

  pet.style.left = `${x}px`;
  pet.style.top = `${y}px`;

  requestAnimationFrame(update);
}

update();
