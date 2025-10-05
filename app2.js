// ===== Starfield Background =====
const canvas = document.getElementById('earthCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();

const stars = [];
const STAR_COUNT = 200;

function seedStars() {
  stars.length = 0;
  for (let i = 0; i < STAR_COUNT; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2,
      speed: Math.random() * 0.5 + 0.1
    });
  }
}
seedStars();

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  for (const star of stars) {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fill();
    star.y += star.speed;
    if (star.y > canvas.height) {
      star.y = 0;
      star.x = Math.random() * canvas.width;
    }
  }
  requestAnimationFrame(animateStars);
}
animateStars();

window.addEventListener('resize', () => {
  resizeCanvas();
  seedStars();
});

// ===== Hotspot Tooltips =====
const tooltip = document.getElementById('tooltip');
const ttTitle = document.getElementById('tooltipTitle');
const ttNDVI = document.getElementById('tooltipNDVI');
const ttTemp = document.getElementById('tooltipTemp');
const ttHumidity = document.getElementById('tooltipUmidade');

function bindHotspots() {
  const hotspots = document.querySelectorAll('.hotspot');

  hotspots.forEach(hotspot => {
    hotspot.addEventListener('mouseenter', () => {
      const { name, ndvi, temp, umidade } = hotspot.dataset;
      ttTitle.textContent = name;
      ttNDVI.textContent = `NDVI: ${ndvi}`;
      ttTemp.textContent = `Temperature: ${temp}`;
      ttHumidity.textContent = `Soil Humidity: ${umidade}`;
      tooltip.classList.add('active');
    });

    hotspot.addEventListener('mousemove', (e) => {
      tooltip.style.left = e.pageX + 20 + 'px';
      tooltip.style.top = e.pageY - 80 + 'px';
    });

    hotspot.addEventListener('mouseleave', () => {
      tooltip.classList.remove('active');
    });

    hotspot.addEventListener('click', () => {
      const name = hotspot.dataset.name;
      alert(`🚀 Mission Selected!\n\nLocation: ${name}\n\nObjective: Analyze agricultural conditions and propose sustainable solutions.\n\nClick "Start Mission" to begin!`);
    });
  });
}
bindHotspots();

// ===== Welcome Modal =====
const welcomeModal = document.getElementById('welcomeModal');
document.getElementById('btnCloseWelcome').addEventListener('click', () => {
  welcomeModal.style.display = 'none';
});

// ===== Start Mission =====
document.getElementById('btnStartMission').addEventListener('click', () => {
  alert('🎯 Starting Mission!\n\nAnalyzing NASA data...\nPreparing simulation environment...\n\n✅ System ready for agricultural analysis!');
  window.location.href = 'Pergunta1.html';
});

// ===== Sidebar Navigation =====
const sectionsMap = {
  missions: '🧭 Mission Map',
  learning: '📚 Learning Center - NDVI, Soil, and Climate Concepts',
  simulations: '🧪 Agricultural Simulations',
  ranking: '🏆 Global Commander Ranking',
  settings: '⚙️ System Settings'
};

document.querySelectorAll('.menu-item').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.dataset.section;
    const label = sectionsMap[key] || 'Section';
    alert(`Navigating to:\n${label}\n\nFeature under development!`);
  });
});
