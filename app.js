// Canvas with particles and stars
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');

// Adjusts the canvas to the element's size (and readjusts on resize)
function resizeCanvas() {
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const particles = [];
const numParticles = 150;
let mouseX = 0;
let mouseY = 0;

class Particle {
constructor() {
this.reset(true);
this.twinkle = Math.random() * Math.PI * 2;
}

reset(randomPos = false) {
this.size = Math.random() * 2 + 0.5; 
this.baseSpeedX = (Math.random() - 0.5) * 0.5; 
this.baseSpeedY = (Math.random() - 0.5) * 0.5; 
this.speedX = this.baseSpeedX; 
this.speedY = this.baseSpeedY; 
this.color = Math.random() > 0.7 ? 'rgba(0, 230, 118, 0.8)' : 'rgba(255, 255, 255, 0.8)'; 
if (randomPos || canvas.width === 0 || canvas.height === 0) {
this.x = Math.random() * (canvas.width || 1); 
this.y = Math.random() * (canvas.height || 1); 
} else {
// put it on the border when resizing
this.x = Math.random() < 0.5 ? 0 : canvas.width; 
this.y = Math.random() * canvas.height; 
}
}

update(mouseX, mouseY) {
// Parallax effect with mouse
const dx = mouseX - this.x; 
const dy = mouseY - this.y; 
const distance = Math.sqrt(dx * dx + dy * dy); 

if (distance < 150 && distance > 0) {
const force = (150 - distance) / 150; 
this.speedX = this.baseSpeedX - (dx / distance) * force * 2; 
this.speedY = this.baseSpeedY - (dy/distance) * force * 2; 
} else {
this.speedX = this.baseSpeedX; 
this.speedY = this.baseSpeedY; 
}

this.x += this.speedX; 
this.y += this.speedY; 

// Wrap around
if (this.x < 0) this.x = canvas.width; 
if (this.x > canvas.width) this.x = 0; 
if (this.y < 0) this.y = canvas.height; 
if (this.y > canvas.height) this.y = 0; 

this.twinkle += 0.05; 
}

draw() {
const opacity = (Math.sin(this.twinkle) + 1) / 2; 
ctx.fillStyle = this.color.replace('0.8', String(opacity * 0.8)); 
ctx.beginPath(); 
ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); 
ctx.fill(); 
}
}

for (let i = 0; i < numParticles; i++) {
particles.push(new Particle());
}

function animate() {
ctx.clearRect(0, 0, canvas.width, canvas.height); 
particles.forEach(p => { p.update(mouseX, mouseY); p.draw(); }); 
requestAnimationFrame(animate);
}
animate();

// Mouse tracking for parallax
canvas.addEventListener('mousemove', (e) => {
const rect = canvas.getBoundingClientRect();
mouseX = e.clientX - rect.left;
mouseY = e.clientY - rect.top;
});

// Toggle show/hide password
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

togglePassword.addEventListener('click', function () {
const type = passwordInput.type === 'password' ? 'text' : 'password';
passwordInput.type = type;
this.textContent = type === 'password' ? '👁️' : '🙈';
});

// Login Form
const loginForm = document.getElementById('loginForm');
const btnLogin = document.getElementById('btnLogin');
const btnText = document.getElementById('btnText');

loginForm.addEventListener('submit', function (e) {
e.preventDefault();

const email = document.getElementById('email').value;

// Loading animation
btnLogin.classList.add('loading');
btnText.textContent = 'Verifying credentials...';

setTimeout(() => {
btnLogin.classList.remove('loading');
btnLogin.classList.add('success');
btnText.textContent = '✅ Access granted';

setTimeout(() => {
alert(`Welcome to NASA Farm Navigators!\n\n👤 ${email}\n\n✨ Mission started successfully!`);
btnLogin.classList.remove('success');
btnText.textContent = 'Login';
}, 1000);
}, 2000);
});

// Secondary links

document.getElementById('createAccount').addEventListener('click', function (e) {
e.preventDefault();
alert('Create New Account\n\nFeature under development!');
});