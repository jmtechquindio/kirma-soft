const PROJECTS = [
  {
    name: 'KirmaTech',
    category: 'kirma',
    tag: 'Equipos Empresariales',
    lang: 'Sitio Web',
    image: './assets/dell-3420.jpg',
    isProduct: true,
    description: 'Catálogo en línea de computadores portátiles empresariales revisados, con precios claros y atención directa.',
    repo: 'https://github.com/jmtechquindio/kirmatech',
    live: 'https://jmtechquindio.github.io/kirmatech/'
  },
  {
    name: 'Kirma Experiences',
    category: 'kirma',
    tag: 'Sonido y Eventos',
    lang: 'Sitio Web',
    image: './assets/cabina-activa.jpg',
    isProduct: true,
    description: 'Servicio de equipos de sonido, proyección y acompañamiento audiovisual para reuniones y eventos.',
    repo: 'https://github.com/jmtechquindio/kirma-experiences',
    live: 'https://jmtechquindio.github.io/kirma-experiences/'
  },
  {
    name: 'Colombia Fósil Web',
    category: 'territorio',
    tag: 'Educación y Ciencia',
    lang: 'Portal Web',
    image: './assets/fosil-eremotherium.jpg',
    isProduct: false,
    isContain: true,
    description: 'Portal informativo dedicado a dar a conocer los hallazgos fósiles y la historia natural de Colombia.',
    repo: 'https://github.com/jmtechquindio/colombia-fosil-web',
    live: 'https://jmtechquindio.github.io/colombia-fosil-web/'
  },
  {
    name: 'Colombia Ancestral',
    category: 'territorio',
    tag: 'Cultura e Historia',
    lang: 'Sitio Web',
    image: './assets/fosil-braquiopodo.jpg',
    isProduct: false,
    isContain: true,
    description: 'Espacio digital creado para compartir relatos, tradiciones e historia de nuestras regiones.',
    repo: 'https://github.com/jmtechquindio/colombia-ancestral',
    live: 'https://jmtechquindio.github.io/colombia-ancestral/'
  },
  {
    name: 'Colombia Turismo Guía',
    category: 'territorio',
    tag: 'Turismo',
    lang: 'Guía Digital',
    image: './assets/valle-cocora-salento.jpg',
    isProduct: false,
    description: 'Guía práctica para conocer destinos naturales, rutas recomendadas y lugares de interés en Colombia.',
    repo: 'https://github.com/jmtechquindio/colombia-turismo-guia',
    live: 'https://jmtechquindio.github.io/colombia-turismo-guia/'
  },
  {
    name: 'EventPass QR',
    category: 'ia',
    tag: 'Control de Acceso',
    lang: 'Aplicación Web',
    image: './assets/eventpass-qr.jpg',
    isProduct: false,
    description: 'Herramienta sencilla para crear y revisar entradas digitales con código QR en eventos.',
    repo: 'https://github.com/jmtechquindio/eventpass-qr',
    live: 'https://jmtechquindio.github.io/eventpass-qr/'
  },
  {
    name: 'Mi IA Libre',
    category: 'ia',
    tag: 'Asistente Digital',
    lang: 'Software',
    image: './assets/mi-ia-libre.jpg',
    isProduct: false,
    description: 'Proyecto abierto para usar herramientas de inteligencia artificial de forma práctica y sin complicaciones.',
    repo: 'https://github.com/jmtechquindio/mi-ia-libre',
    live: 'https://jmtechquindio.github.io/mi-ia-libre/'
  },
  {
    name: 'Justice IA',
    category: 'ia',
    tag: 'Consultas Legales',
    lang: 'Software',
    image: './assets/justice-ia.jpg',
    isProduct: false,
    description: 'Sistema de apoyo pensado para facilitar la búsqueda y lectura de información jurídica en lenguaje claro.',
    repo: 'https://github.com/jmtechquindio/justice-ia',
    live: ''
  }
];

function bindSpotlight(root = document) {
  root.querySelectorAll('.spotlight').forEach((el) => {
    if (el.dataset.spotBound) return;
    el.dataset.spotBound = '1';
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });
}

function renderProjects(filter = 'all') {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  const items = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  grid.innerHTML = items
    .map(
      (p) => `
      <article class="project-card spotlight">
        <div class="project-media ${p.isProduct ? 'is-product' : p.isContain ? 'is-contain' : ''}">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
        </div>
        <div class="project-body">
          <div>
            <div class="project-top">
              <span class="project-tag">${p.tag}</span>
              <span class="project-lang">${p.lang}</span>
            </div>
            <h3>${p.name}</h3>
            <p>${p.description}</p>
          </div>
          <div class="project-links">
            <a href="${p.repo}" target="_blank" rel="noopener noreferrer">Ver código ↗</a>
            ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener noreferrer">Abrir página ↗</a>` : ''}
          </div>
        </div>
      </article>
    `
    )
    .join('');
  bindSpotlight(grid);
}

document.querySelectorAll('.filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

// Menú móvil
const menuToggle = document.getElementById('menu-toggle');
const mobileDrawer = document.getElementById('mobile-drawer');
if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener('click', () => {
    const open = mobileDrawer.hidden;
    mobileDrawer.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Aparición suave al hacer scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
renderProjects('all');
bindSpotlight();

// Fondo animado sutil con los colores de Kirma
(function initRegenerativeCanvas() {
  const canvas = document.getElementById('regen-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0;
  let height = 0;
  let nodes = [];
  const pointer = { x: -9999, y: -9999 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function seedNodes() {
    const count = Math.min(52, Math.max(22, Math.floor((width * height) / 28000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      r: 1.4 + Math.random() * 1.8,
      gold: Math.random() > 0.74
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      if (!reduced) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const dxp = pointer.x - a.x;
        const dyp = pointer.y - a.y;
        const distP = Math.hypot(dxp, dyp);
        if (distP < 140 && distP > 1) {
          a.x += (dxp / distP) * 0.25;
          a.y += (dyp / distP) * 0.25;
        }
      }

      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (dist < 135) {
          const alpha = (1 - dist / 135) * 0.16;
          ctx.strokeStyle = a.gold ? `rgba(244, 187, 96, ${alpha})` : `rgba(104, 222, 210, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.gold ? 'rgba(244, 187, 96, 0.7)' : 'rgba(104, 222, 210, 0.7)';
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduced) requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => {
    resize();
    seedNodes();
    if (reduced) tick();
  });
  window.addEventListener('pointermove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  });

  resize();
  seedNodes();
  tick();
})();
