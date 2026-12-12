// Control de la música
const musicBtn = document.getElementById('musicBtn');
const bgMusic = document.getElementById('bgMusic');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = '🎵 Reproducir nuestra canción';
  } else {
    bgMusic.play();
    musicBtn.textContent = '⏸️ Pausar canción';
  }
  isPlaying = !isPlaying;
});

// Control de la cartita desplegable
const openLetterBtn = document.getElementById('openLetterBtn');
const letter = document.getElementById('letter');
let isLetterOpen = false;

openLetterBtn.addEventListener('click', () => {
  letter.classList.toggle('open');
  isLetterOpen = !isLetterOpen;
  openLetterBtn.textContent = isLetterOpen ? 'Cerrar cartita ✉️' : 'Abrir cartita 💌';})