const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal:not(.hero .reveal)').forEach((section) => observer.observe(section));

const opening = document.querySelector('#opening');
const openButton = document.querySelector('#open-invitation');
const music = document.querySelector('#invitation-music');
const musicToggle = document.querySelector('#music-toggle');
const musicLabel = musicToggle.querySelector('small');

async function playMusic() {
  try {
    await music.play();
    musicToggle.setAttribute('aria-pressed', 'true');
    musicToggle.setAttribute('aria-label', 'Pause background music');
    musicLabel.textContent = 'PAUSE MUSIC';
  } catch {
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'PLAY MUSIC';
  }
}

openButton.addEventListener('click', () => {
  opening.classList.add('is-open');
  opening.setAttribute('aria-hidden', 'true');
  document.body.classList.add('invitation-open');
  playMusic();
});

musicToggle.addEventListener('click', () => {
  if (music.paused) playMusic();
  else {
    music.pause();
    musicToggle.setAttribute('aria-pressed', 'false');
    musicToggle.setAttribute('aria-label', 'Play background music');
    musicLabel.textContent = 'PLAY MUSIC';
  }
});

function updateCountdowns() {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  document.querySelectorAll('[data-countdown]').forEach((counter) => {
    const [year, month, day] = counter.dataset.countdown.split('-').map(Number);
    const eventDay = new Date(year, month - 1, day);
    const days = Math.ceil((eventDay - today) / 86400000);
    const value = counter.querySelector('strong');
    const label = counter.querySelector('span');
    value.textContent = String(Math.max(days, 0));
    label.textContent = days < 0 ? 'CELEBRATED WITH LOVE' : days === 0 ? 'TODAY IS THE DAY' : 'DAYS TO GO';
  });
}

updateCountdowns();
window.setInterval(updateCountdowns, 60_000);

document.querySelectorAll('.petal-field').forEach((field) => {
  for (let index = 0; index < 10; index += 1) {
    const petal = document.createElement('i');
    const isLeft = index % 2 === 0;
    petal.style.setProperty('--petal-x', `${isLeft ? 4 + index * 1.7 : 76 + (index % 5) * 3.2}%`);
    petal.style.setProperty('--petal-y', `${8 + (index * 19) % 82}%`);
    petal.style.setProperty('--petal-delay', `${-((index * 2.7) % 19)}s`);
    petal.style.setProperty('--petal-duration', `${15 + (index % 5) * 2.5}s`);
    petal.style.setProperty('--petal-drift', `${(isLeft ? 1 : -1) * (26 + (index % 4) * 15)}px`);
    petal.style.setProperty('--petal-size', `${7 + (index % 3) * 2}px`);
    field.appendChild(petal);
  }
});

const confetti = document.querySelector('.cover-confetti');
if (confetti) {
  const paperColors = ['#b85f73', '#d59a9f', '#c8a26e', '#7e3045', '#ead2c3', '#f2e9df'];
  for (let index = 0; index < 28; index += 1) {
    const paper = document.createElement('i');
    const size = 7 + Math.random() * 7;
    const duration = 11 + Math.random() * 10;
    paper.style.setProperty('--confetti-x', `${Math.random() * 96 + 2}%`);
    paper.style.setProperty('--confetti-size', `${size}px`);
    paper.style.setProperty('--confetti-height', `${size * (1.3 + Math.random() * 1.2)}px`);
    paper.style.setProperty('--confetti-color', paperColors[index % paperColors.length]);
    paper.style.setProperty('--confetti-duration', `${duration}s`);
    paper.style.setProperty('--confetti-delay', `${-Math.random() * duration}s`);
    paper.style.setProperty('--confetti-drift', `${Math.round(Math.random() * 90 - 45)}px`);
    paper.style.setProperty('--confetti-rotation', `${Math.round(Math.random() * 400 + 250)}deg`);
    if (index % 3 === 0) paper.classList.add('paper-heart');
    confetti.appendChild(paper);
  }
}
