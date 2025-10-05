// ===== Star Background =====
(function createStars() {
  const starsContainer = document.getElementById('stars');
  for (let i = 0; i < 100; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = (Math.random() * 3) + 's';
    starsContainer.appendChild(star);
  }
})();

// ===== Decorative particles over image =====
(function createParticles() {
  const wrapper = document.querySelector('.ndvi-image-wrapper');
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.top = Math.random() * 100 + '%';
    p.style.animationDelay = (Math.random() * 2) + 's';
    wrapper.appendChild(p);
  }
})();

// ===== Tooltip on image =====
const ndviImage = document.getElementById('ndviImage');
const tooltip = document.getElementById('tooltip');

ndviImage.addEventListener('mousemove', (e) => {
  const rect = ndviImage.getBoundingClientRect();
  tooltip.style.left = (e.clientX - rect.left + 18) + 'px';
  tooltip.style.top = (e.clientY - rect.top + 18) + 'px';
  tooltip.classList.add('show');
});
ndviImage.addEventListener('mouseleave', () => tooltip.classList.remove('show'));

// ===== State =====
let currentQuestion = 1;

// ===== Event delegation for options =====
document.addEventListener('click', (e) => {
  const option = e.target.closest('.option-card');
  if (!option) return;

  const grid = option.closest('.options-grid');
  if (!grid) return;

  // prevent multiple selections
  Array.from(grid.children).forEach(btn => btn.style.pointerEvents = 'none');

  // ripple animation
  const ripple = document.createElement('span');
  ripple.className = 'ripple';
  const r = option.getBoundingClientRect();
  ripple.style.left = (r.width / 2) + 'px';
  ripple.style.top = (r.height / 2) + 'px';
  option.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);

  option.classList.add('selected');

  const isCorrect = option.dataset.correct === 'true';
  setTimeout(() => showFeedback(Number(grid.dataset.question), isCorrect), 650);
});

// ===== Feedback Logic =====
function showFeedback(qNum, isCorrect) {
  const fbBlock = document.getElementById('feedback' + qNum);
  const fbIcon = document.getElementById('feedbackIcon' + qNum);
  const fbTitle = document.getElementById('feedbackTitle' + qNum);
  const fbText = document.getElementById('feedbackText' + qNum);

  if (qNum === 1) {
    if (isCorrect) {
      fbIcon.textContent = '✅';
      fbTitle.textContent = 'Correct!';
      fbText.innerHTML = 'The brown areas represent <strong>low NDVI</strong>, typical of regions with <strong>lack of irrigation or water stress</strong>. Green areas indicate <strong>good photosynthetic activity</strong>.';
    } else {
      fbIcon.textContent = '⚠️';
      fbTitle.textContent = 'Almost there!';
      fbText.innerHTML = 'That can have an influence, but the <strong>main indicator</strong> is low NDVI, usually related to <strong>lack of water</strong>.';
    }
  } else {
    if (isCorrect) {
      fbIcon.textContent = '✅';
      fbTitle.textContent = 'Perfect!';
      fbText.innerHTML = '<strong>Smart irrigation</strong> (sensor-based) restores soil moisture and tends to <strong>increase NDVI</strong>.';
      // visual "improvement" effect
      ndviImage.style.filter = 'hue-rotate(30deg) saturate(1.25)';
    } else {
      fbIcon.textContent = '⚠️';
      fbTitle.textContent = 'Good attempt!';
      fbText.innerHTML = 'Without solving the <strong>water stress</strong>, other measures will have limited effect.';
    }
  }

  fbBlock.classList.add('show');

  // next step
  setTimeout(() => {
    if (qNum === 1) {
      document.getElementById('question2').classList.remove('hidden');
      currentQuestion = 2;
    } else {
      document.getElementById('summary').classList.add('show');
    }
  }, 2200);
}

// ===== Top & Bottom Buttons =====
document.getElementById('endMissionBtn').addEventListener('click', () => {
  if (confirm('🚪 Are you sure you want to end the mission and return to the main menu?')) {
    window.location.href = 'Planet2.html';
  }
});

document.getElementById('nextMissionBtn').addEventListener('click', () => {
  alert('Preparing next mission 🛰️');
  location.reload();
});
