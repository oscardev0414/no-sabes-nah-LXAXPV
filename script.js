// ⏰ FECHA LANZAMIENTO
const target = new Date("2025-12-19T20:00:00").getTime();
let launched = false;

// ⏱️ COUNTDOWN
const timer = setInterval(() => {
  const diff = target - Date.now();

  if (diff <= 0 && !launched) {
    launched = true;
    launchEffect();
    clearInterval(timer);

    // Cambiar texto cuando se lance
    document.querySelector("p.uppercase").textContent = "YA DISPONIBLE";
    return;
  }

  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);

  ['d','h','m','s'].forEach((id,i)=>{
    document.getElementById(id).textContent =
      [d,h,m,s][i].toString().padStart(2,'0');
  });
}, 1000);


// 💥 EXPLOSIÓN VISUAL
function launchEffect() {
  for (let i = 0; i < 60; i++) {
    const p = document.createElement("span");
    p.className = "burst";
    p.style.left = Math.random() * 100 + "vw";
    p.style.top = Math.random() * 100 + "vh";
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}


// 🌀 PARALLAX (DESKTOP + MOBILE)
const parallax = document.querySelector('.neon-frame');

// Desktop (mouse)
document.addEventListener('mousemove', e => {
  if (window.innerWidth < 768) return; // desactivar en mobile
  const x = (window.innerWidth / 2 - e.clientX) / 30;
  const y = (window.innerHeight / 2 - e.clientY) / 30;
  parallax.style.transform = `translate(${x}px, ${y}px)`;
});

// Mobile (tilt)
if (window.DeviceOrientationEvent) {
  window.addEventListener("deviceorientation", e => {
    if (window.innerWidth >= 768) return;

    const x = e.gamma / 6;
    const y = e.beta / 10;

    parallax.style.transform = `translate(${x}px, ${y}px)`;
  });
}


// ✨ PARTÍCULAS (OPTIMIZADAS PARA MOBILE)
const particles = document.getElementById('particles');
const particleCount = window.innerWidth < 768 ? 25 : 50;

for (let i = 0; i < particleCount; i++) {
  const p = document.createElement('span');
  const size = Math.random() * 3 + 1;

  Object.assign(p.style, {
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: '999px',
    background: Math.random() > .5 ? '#facc15' : '#d946ef',
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    opacity: Math.random(),
    animation: `float ${10 + Math.random() * 20}s linear infinite`
  });

  particles.appendChild(p);
}


// 🔔 EMAILJS
const form = document.getElementById('notifyForm');
const msg = document.getElementById('msg');

if (typeof emailjs !== "undefined") {

  form.addEventListener('submit', e => {
    e.preventDefault();

    const emailInput = form.querySelector('input');
    const email = emailInput.value.trim();

    // Validación básica
    if (!email || !email.includes("@")) {
      alert("Ingresa un correo válido");
      return;
    }

    emailjs.send(
      'service_6icv6za',       // SERVICE ID
      'template_wc3upqc',      // TEMPLATE ID
      {
        user_email: email,
        song: 'NO SABES NA'
      }
    )
    .then(() => {
      msg.classList.remove('hidden');
      msg.textContent = "✅ Te avisaremos cuando salga 🔥";
      form.reset();
    })
    .catch(error => {
      console.error("EmailJS Error:", error);
      alert("Error al registrar el correo.");
    });
  });

} else {
  console.error("EmailJS no se cargó");
}
