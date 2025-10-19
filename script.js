function toggleMenu() {
      document.getElementById('navLinks').classList.toggle('active');
    }
 

// Fade-in Scroll
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold:0.1, rootMargin:"0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    entry.target.classList.add("appear");
    observer.unobserve(entry.target);
  });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// Futuristic Glowing Lines Background
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");
let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

const numLines = 80;
const lines = [];
const mouse = { x: width/2, y: height/2 };

// Initialize random lines
for (let i = 0; i < numLines; i++) {
  lines.push({
    x: Math.random() * width,
    y: Math.random() * height,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
    length: 50 + Math.random() * 100,
    angle: Math.random() * Math.PI * 2,
    color: `rgba(0,255,255,0.2)`
  });
}

// Track mouse
window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

// Draw function
function drawLines() {
  ctx.clearRect(0, 0, width, height);

  lines.forEach(line => {
    line.x += line.dx;
    line.y += line.dy;
    line.angle += 0.002;

    if (line.x < 0 || line.x > width) line.dx *= -1;
    if (line.y < 0 || line.y > height) line.dy *= -1;

    const x2 = line.x + Math.cos(line.angle) * line.length;
    const y2 = line.y + Math.sin(line.angle) * line.length;

    const dist = Math.hypot(line.x - mouse.x, line.y - mouse.y);
    const alpha = Math.max(0.05, 0.5 - dist / 500);

    ctx.strokeStyle = `rgba(0,255,255,${alpha})`;
    ctx.lineWidth = 1.5;
    ctx.shadowColor = `rgba(0,255,255,${alpha})`;
    ctx.shadowBlur = 8;

    ctx.beginPath();
    ctx.moveTo(line.x, line.y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  requestAnimationFrame(drawLines);
}

drawLines();

// Responsive canvas
window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});


//counters
function animateCounter(id,target){
  let count=0;
  const el=document.getElementById(id);
  count++;
  el.innerText=count;
  if(count>=target) clearInterval(interval);
} Math.floor(2000/target);

animateCounter("project",120);
animateCounter("clients",120);
animateCounter("services",120);




// Contact form submit (demo)
const contactForm = document.getElementById('contact-form');
const formResponse = document.getElementById('form-response');
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  formResponse.textContent = "Thank you! We will contact you soon.";
  contactForm.reset();
});              








