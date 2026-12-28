<script lang="ts">
  import { onMount } from 'svelte';
  import { enhance } from '$app/forms';
  import Particles from '$lib/components/Particles.svelte';
  import { 
    Zap, 
    Bot, 
    Layers, 
    ArrowRight, 
    Check, 
    Mail, 
    User, 
    Building, 
    MessageSquare,
    ExternalLink,
    LineChart,
    Shield,
    Gem,
    Cpu,
    Network,
    MousePointer2
  } from 'lucide-svelte';

  let { form } = $props();
  let loading = $state(false);
  let success = $state(false);
  let mobileMenuOpen = $state(false);
  let legalModal = $state<'privacidad' | 'terminos' | 'cookies' | null>(null);
  let scrollProgress = $state(0);
  let animatedStats = $state([0, 0, 0]);

  onMount(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Barra de progreso de scroll
    const updateScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      scrollProgress = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    };
    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();

    // 2. Contadores cinéticos en el Hero
    const targets = [50, 98, 3];
    if (prefersReduced) {
      animatedStats = targets;
    } else {
      const start = performance.now();
      const duration = 1100;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        animatedStats = targets.map((v) => Math.max(1, Math.round(v * eased)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    // 3. Scroll Reveal escalonado solo en tarjetas (nunca ocultar secciones completas)
    const revealTargets = Array.from(document.querySelectorAll('section .glass-card'));
    revealTargets.forEach((el, idx) => {
      el.classList.add('mg-reveal');
      (el as HTMLElement).style.transitionDelay = `${(idx % 4) * 60}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '80px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));

    // 4. Spotlight interactivo en tarjetas
    const onPointerMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest('.glass-card') as HTMLElement | null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', onPointerMove);
      io.disconnect();
    };
  });

  function handleStaticContact(e: SubmitEvent) {
    e.preventDefault();
    const formEl = e.currentTarget as HTMLFormElement;
    const data = new FormData(formEl);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const service = String(data.get('service') || '').trim();
    const message = String(data.get('message') || '').trim();

    const lines = [
      `Hola Kirma Soft, soy ${name}.`,
      email ? `Correo: ${email}` : '',
      company ? `Empresa: ${company}` : '',
      service ? `Servicio de interés: ${service}` : '',
      message ? `Mensaje: ${message}` : ''
    ].filter(Boolean);

    const waUrl = `https://wa.me/573212257107?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
    success = true;
    formEl.reset();
  }

  // Stats Counters (Static for now, matches legacy)
  const stats = [
    { label: 'Procesos automatizados', value: '50', suffix: '+' },
    { label: 'Satisfacción cliente', value: '98', suffix: '%' },
    { label: 'Más productividad', value: '3', suffix: 'x' }
  ];

  const services = [
    {
      id: '01',
      title: 'Automatización de Procesos',
      desc: 'Workflows inteligentes, integración de APIs, bots de automatización e IA para eliminar tareas repetitivas.',
      features: ['RPA y bots inteligentes', 'Integración de sistemas legacy', 'Workflows con n8n/Make/Zapier'],
      metric: '-60%',
      metricLabel: 'tiempo manual',
      icon: Zap
    },
    {
      id: '02',
      title: 'Soluciones Tecnológicas',
      featured: true,
      desc: 'Plataformas digitales personalizadas y sistemas empresariales que conectan a tus equipos y datos.',
      features: ['Aplicaciones web y móviles', 'Dashboards y analytics', 'Arquitecturas cloud-native'],
      metric: '+45%',
      metricLabel: 'eficiencia operativa',
      icon: Layers
    },
    {
      id: '03',
      title: 'Innovación con IA',
      desc: 'Soluciones de inteligencia artificial avanzada que aprenden de tus datos y optimizan decisiones.',
      features: ['Modelos de IA personalizados', 'NLP y procesamiento de docs', 'Agentes autónomos (LLMs)'],
      metric: '100%',
      metricLabel: 'escalable',
      icon: Bot
    }
  ];

  const cases = [
    {
      id: '01',
      tags: ['RPA', 'Automatización'],
      title: 'Automatización Empresarial',
      desc: 'Implementación de RPA y bots para eliminar procesos manuales repetitivos con sincronización automática.',
      metrics: [
        { label: 'Tiempo manual', value: '-60%' },
        { label: 'Velocidad proceso', value: 'x3' },
        { label: 'Errores humanos', value: '0' }
      ]
    },
    {
      id: '02',
      tags: ['Plataforma', 'Digital'],
      title: 'Plataformas Digitales',
      desc: 'Ecosistemas digitales que conectan equipos y departamentos en tiempo real con dashboards inteligentes.',
      metrics: [
        { label: 'Eficiencia equipo', value: '+45%' },
        { label: 'Silos de datos', value: '-80%' },
        { label: 'Escalabilidad', value: '∞' }
      ]
    }
  ];

  const whyKirma = [
    { icon: Zap, title: 'Optimización Real', desc: 'Medimos cada mejora con KPIs concretos. Demostramos con datos.' },
    { icon: LineChart, title: 'Reducción de Costos', desc: 'ROI positivo desde los primeros meses de implementación.' },
    { icon: Network, title: 'Integración Total', desc: 'Conectamos tus herramientas actuales sin fricción tecnológica.' },
    { icon: Gem, title: 'Personalización', desc: 'No usamos plantillas. Diseñamos desde cero para tus objetivos.' },
    { icon: Cpu, title: 'Innovación', desc: 'Adoptamos las últimas tecnologías de IA para mantenerte adelante.' },
    { icon: Shield, title: 'Soporte', desc: 'Acompañamiento continuo post-lanzamiento. Somos tu socio.' }
  ];
</script>

<svelte:head>
  <title>KIRMA | Innovación Tecnológica & Automatización</title>
  <meta name="description" content="Diseñamos soluciones tecnológicas y automatizamos procesos para que las empresas evolucionen." />
</svelte:head>

<div class="relative min-h-screen selection:bg-accent selection:text-black">
  <!-- Motion Graphic Scroll Progress -->
  <div
    class="fixed top-0 left-0 h-[2px] z-[1100] bg-gradient-to-r from-accent via-accent-orange to-accent transition-[width] duration-75"
    style={`width: ${scrollProgress}%`}
    aria-hidden="true"
  ></div>
  <Particles />

  <!-- Navigation -->
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-[1000] h-20 transition-all border-b border-[#68ded2]/15 bg-[#0d2431]/80 backdrop-blur-xl">
    <div class="container mx-auto px-6 h-full flex items-center justify-between">
      <a href="/" class="flex items-center gap-3 group">
        <div class="relative w-9 h-9 flex items-center justify-center">
            <!-- Original Logo SVG -->
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full transition-transform duration-700 group-hover:rotate-90">
                <circle cx="20" cy="20" r="18" stroke="url(#logoGrad)" stroke-width="2"/>
                <circle cx="20" cy="20" r="10" stroke="url(#logoGrad)" stroke-width="1.5" stroke-dasharray="3 2"/>
                <circle cx="20" cy="20" r="4" fill="url(#logoGrad)"/>
                <path d="M20 2 A18 18 0 0 1 38 20" stroke="url(#logoGrad)" stroke-width="2.5" stroke-linecap="round"/>
                <defs>
                  <linearGradient id="logoGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stop-color="#68ded2"/>
                    <stop offset="100%" stop-color="#f4bb60"/>
                  </linearGradient>
                </defs>
            </svg>
        </div>
        <span class="text-xl font-black text-white tracking-tighter">KIRMA</span>
      </a>
      
      <div class="hidden md:flex items-center gap-1">
        <a href="#services" class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all rounded-lg hover:bg-white/5">Servicios</a>
        <a href="#casos" class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all rounded-lg hover:bg-white/5">Casos</a>
        <a href="#proceso" class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all rounded-lg hover:bg-white/5">Proceso</a>
        <a href="#nosotros" class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all rounded-lg hover:bg-white/5">Nosotros</a>
        <a href="/portafolio/" data-sveltekit-reload class="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white transition-all rounded-lg hover:bg-white/5">Portafolio</a>
        <a href="#contact" class="ml-4 px-5 py-2.5 bg-gradient-to-r from-accent to-accent-orange rounded-lg text-sm font-bold text-black shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all">
          Contacto
        </a>
      </div>

      <button
        type="button"
        onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
        class="md:hidden px-3 py-2 rounded-lg border border-[#68ded2]/25 text-white text-xs font-bold tracking-wider uppercase hover:bg-white/5"
        aria-label="Abrir menú de navegación"
        aria-expanded={mobileMenuOpen}
      >
        {mobileMenuOpen ? 'Cerrar' : 'Menú'}
      </button>
    </div>

    {#if mobileMenuOpen}
      <div class="md:hidden border-t border-[#68ded2]/15 bg-[#0d2431]/95 backdrop-blur-xl px-6 py-4 flex flex-col gap-2">
        <a href="#services" onclick={() => (mobileMenuOpen = false)} class="py-2 text-sm text-gray-300 hover:text-white">Servicios</a>
        <a href="#casos" onclick={() => (mobileMenuOpen = false)} class="py-2 text-sm text-gray-300 hover:text-white">Casos</a>
        <a href="#proceso" onclick={() => (mobileMenuOpen = false)} class="py-2 text-sm text-gray-300 hover:text-white">Proceso</a>
        <a href="#nosotros" onclick={() => (mobileMenuOpen = false)} class="py-2 text-sm text-gray-300 hover:text-white">Nosotros</a>
        <a href="/portafolio/" data-sveltekit-reload class="py-2 text-sm font-semibold text-accent">Portafolio</a>
        <a href="#contact" onclick={() => (mobileMenuOpen = false)} class="mt-2 py-2.5 text-center bg-gradient-to-r from-accent to-accent-orange rounded-lg text-sm font-bold text-black">
          Contacto
        </a>
      </div>
    {/if}
  </nav>

  <!-- Hero Section -->
  <header class="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    <!-- Glow & Motion Graphic Effects -->
    <div class="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div class="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/20 blur-[100px] rounded-full animate-pulse-slow"></div>
        <div class="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-[#0c7a7d]/25 blur-[90px] rounded-full mg-float"></div>
        <svg viewBox="0 0 800 800" class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[780px] opacity-25">
          <g class="mg-orbit">
            <circle cx="400" cy="400" r="340" fill="none" stroke="#68ded2" stroke-width="1" stroke-dasharray="6 14" />
            <circle cx="740" cy="400" r="4" fill="#68ded2" />
            <circle cx="60" cy="400" r="3" fill="#f4bb60" />
          </g>
          <g class="mg-orbit-rev">
            <circle cx="400" cy="400" r="245" fill="none" stroke="#f4bb60" stroke-width="1" stroke-dasharray="3 10" />
            <circle cx="400" cy="155" r="3.5" fill="#f4bb60" />
          </g>
        </svg>
        <div class="absolute inset-0 opacity-[0.04]" style="background-image: radial-gradient(#68ded2 0.75px, transparent 0.75px); background-size: 24px 24px;"></div>
    </div>

    <div class="container mx-auto px-6 text-center relative z-10">
      <div class="inline-flex items-center gap-2 px-4 py-1.5 bg-accent/10 border border-accent/25 rounded-full text-xs font-mono font-medium text-accent mb-8 tracking-[0.16em] uppercase animate-fade-in">
        <span class="w-1.5 h-1.5 bg-accent rounded-full animate-pulse"></span>
        Automate. Build. Innovate.
      </div>
      
      <h1 class="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.95] tracking-tight animate-fade-in-up">
        Innovación tecnológica<br />
        <span class="gradient-text mg-gradient-flow">& automatización</span>
      </h1>
      
      <p class="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
        Diseñamos soluciones tecnológicas y automatizamos procesos para que las empresas evolucionen al siguiente nivel.
      </p>
      
      <div class="flex flex-wrap items-center justify-center gap-4 mb-16 animate-fade-in-up">
        <a href="#services" class="px-9 py-4 bg-gradient-to-r from-accent to-accent-orange text-[#0d2431] font-bold rounded-xl shadow-2xl shadow-accent/20 hover:scale-[1.03] transition-all flex items-center gap-2">
          Explorar soluciones <ArrowRight size={18} />
        </a>
        <a href="#contact" class="px-9 py-4 bg-white/5 border border-[#68ded2]/25 text-white font-semibold rounded-xl hover:bg-white/10 hover:border-[#68ded2]/50 transition-all">
          Solicitar asesoría
        </a>
      </div>

      <!-- Stats Grid -->
      <div class="max-w-4xl mx-auto glass-card rounded-2xl p-7 flex flex-wrap justify-center items-center gap-10 md:gap-20">
        {#each stats as stat, i}
            <div class="text-center">
                <div class="text-4xl font-black gradient-text mb-1">{animatedStats[i] ?? stat.value}{stat.suffix}</div>
                <div class="text-xs font-semibold text-slate-300 uppercase tracking-widest">{stat.label}</div>
            </div>
        {/each}
      </div>
    </div>

    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-50">
        <div class="w-px h-12 bg-gradient-to-b from-transparent via-accent to-transparent animate-bounce"></div>
        <span class="text-[10px] font-mono uppercase tracking-[0.3em]">scroll</span>
    </div>
  </header>

  <!-- Technology Section (Intro) -->
  <section id="tecnologia" class="py-20 md:py-24 border-t border-white/5">
    <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div class="order-2 lg:order-1 relative">
                <div class="grid grid-cols-2 gap-4">
                    <div class="glass-card p-6 rounded-2xl translate-y-3 hover:translate-y-0 transition-all duration-500">
                        <div class="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4"><Zap size={20} /></div>
                        <div class="text-xs font-mono text-slate-300 uppercase tracking-wider">Automatización</div>
                    </div>
                    <div class="glass-card p-6 rounded-2xl hover:-translate-y-2 transition-all duration-500">
                        <div class="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4"><Bot size={20} /></div>
                        <div class="text-xs font-mono text-slate-300 uppercase tracking-wider">I.A. Avanzada</div>
                    </div>
                    <div class="glass-card p-6 rounded-2xl translate-y-6 hover:translate-y-3 transition-all duration-500">
                        <div class="w-10 h-10 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center mb-4"><Network size={20} /></div>
                        <div class="text-xs font-mono text-slate-300 uppercase tracking-wider">Integración API</div>
                    </div>
                    <div class="glass-card p-6 rounded-2xl translate-y-3 hover:translate-y-0 transition-all duration-500">
                        <div class="w-10 h-10 rounded-xl bg-accent-orange/10 text-accent-orange flex items-center justify-center mb-4"><LineChart size={20} /></div>
                        <div class="text-xs font-mono text-slate-300 uppercase tracking-wider">Analytics</div>
                    </div>
                </div>
            </div>
            <div class="order-1 lg:order-2">
                <div class="flex items-center gap-3 mb-5">
                    <div class="w-10 h-px bg-accent"></div>
                    <span class="text-xs font-mono font-bold text-accent uppercase tracking-widest">Nuestra misión</span>
                </div>
                <h2 class="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                    Tecnología que <br />
                    <span class="gradient-text">transforma</span>
                </h2>
                <p class="text-slate-300 text-lg leading-relaxed mb-5">
                    En KIRMA creemos que la tecnología debe trabajar para las personas, no al revés. Combinamos inteligencia artificial, automatización avanzada y desarrollo de plataformas digitales para mejorar la productividad.
                </p>
                <p class="text-slate-300 text-lg leading-relaxed">
                    Cada proyecto es único. Analizamos tu contexto, diseñamos soluciones a medida y las implementamos con métricas claras de impacto.
                </p>
            </div>
        </div>
    </div>
  </section>

  <!-- Services Section -->
  <section id="services" class="py-20 md:py-24 bg-white/[0.02]">
    <div class="container mx-auto px-6 text-center max-w-4xl mb-14">
        <div class="flex items-center justify-center gap-3 mb-5">
            <div class="w-10 h-px bg-accent"></div>
            <span class="text-xs font-mono font-bold text-accent uppercase tracking-widest">Lo que hacemos</span>
            <div class="w-10 h-px bg-accent"></div>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-white mb-5">Nuestros <span class="gradient-text">Servicios</span></h2>
        <p class="text-slate-300 text-lg">Soluciones integrales diseñadas para maximizar el rendimiento y la eficiencia de tu empresa.</p>
    </div>

    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each services as service}
          <div class="group p-10 glass-card rounded-[2rem] hover:border-accent/40 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden {service.featured ? 'border-accent/30 bg-accent/[0.02]' : ''}">
            {#if service.featured}
                <div class="absolute top-0 right-0 p-6">
                    <span class="text-[9px] font-black bg-accent text-black px-3 py-1 rounded-full uppercase tracking-widest">Popular</span>
                </div>
            {/if}
            <div class="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-black transition-all">
              <service.icon size={28} />
            </div>
            <div class="text-[10px] font-mono text-gray-500 mb-2">{service.id}</div>
            <h3 class="text-2xl font-bold text-white mb-4">{service.title}</h3>
            <p class="text-gray-400 text-sm leading-relaxed mb-8">
              {service.desc}
            </p>
            <ul class="space-y-4 mb-10 border-t border-white/5 pt-8">
              {#each service.features as feature}
                <li class="flex items-center gap-3 text-xs text-gray-400 group-hover:text-white transition-colors">
                    <Check size={14} class="text-accent" /> {feature}
                </li>
              {/each}
            </ul>
            <div class="p-4 bg-accent/5 rounded-xl border border-accent/10 flex items-baseline gap-2">
                <span class="text-2xl font-black text-accent">{service.metric}</span>
                <span class="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{service.metricLabel}</span>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- Use Cases Section -->
  <section id="casos" class="py-20 md:py-24">
    <div class="container mx-auto px-6 mb-14 text-center md:text-left">
        <div class="flex items-center gap-3 mb-5 justify-center md:justify-start">
            <div class="w-10 h-px bg-accent"></div>
            <span class="text-xs font-mono font-bold text-accent uppercase tracking-widest">Resultados reales</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-white">Casos de <span class="gradient-text">Uso</span></h2>
    </div>

    <div class="container mx-auto px-6 space-y-8">
      {#each cases as kase}
        <div class="group relative glass-card p-10 rounded-3xl border-white/5 hover:border-accent/20 transition-all overflow-hidden">
            <div class="flex flex-col lg:flex-row gap-10 items-center">
                <div class="text-5xl font-black text-white/5 font-mono">{kase.id}</div>
                <div class="flex-1">
                    <div class="flex gap-2 mb-4">
                        {#each kase.tags as tag}
                            <span class="text-[9px] font-mono font-bold text-gray-500 border border-white/10 px-2 py-1 rounded uppercase tracking-widest">{tag}</span>
                        {/each}
                    </div>
                    <h3 class="text-3xl font-bold text-white mb-4">{kase.title}</h3>
                    <p class="text-gray-400 max-w-2xl leading-relaxed">{kase.desc}</p>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-6 w-full lg:w-auto">
                    {#each kase.metrics as metric}
                        <div class="text-center p-4 rounded-2xl bg-white/5 border border-white/5">
                            <div class="text-2xl font-black text-accent">{metric.value}</div>
                            <div class="text-[9px] font-bold text-gray-500 uppercase tracking-widest mt-1">{metric.label}</div>
                        </div>
                    {/each}
                </div>
            </div>
            <div class="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                <ArrowRight size={24} class="text-accent" />
            </div>
        </div>
      {/each}
    </div>
  </section>

  <!-- Why / Nosotros Section (Kirma Paper Contrast Band) -->
  <section id="nosotros" class="py-20 md:py-24 bg-[#f7f8f5] text-[#112330] relative z-10">
    <div class="container mx-auto px-6 text-center mb-14">
        <div class="flex items-center justify-center gap-3 mb-5">
            <div class="w-10 h-px bg-[#0c6672]"></div>
            <span class="text-xs font-mono font-bold text-[#0c6672] uppercase tracking-widest">Ventajas competitivas</span>
            <div class="w-10 h-px bg-[#0c6672]"></div>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-[#112330] mb-4">¿Por qué <span class="text-[#0c7a7d]">KIRMA</span>?</h2>
    </div>

    <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {#each whyKirma as item}
                <div class="bg-white border border-[#dfe7e4] p-8 rounded-3xl hover:-translate-y-1 hover:border-[#0c7a7d]/40 hover:shadow-xl transition-all">
                    <div class="w-12 h-12 rounded-2xl bg-[#0c6672]/10 text-[#0c6672] flex items-center justify-center mb-6">
                      <item.icon size={24} />
                    </div>
                    <h3 class="text-xl font-bold text-[#112330] mb-3">{item.title}</h3>
                    <p class="text-[#4a5e66] text-sm leading-relaxed">{item.desc}</p>
                </div>
            {/each}
        </div>
    </div>
  </section>

  <!-- Process Section -->
  <section id="proceso" class="py-20 md:py-24 bg-white/[0.01]">
    <div class="container mx-auto px-6 mb-14">
        <div class="flex items-center gap-3 mb-5">
            <div class="w-10 h-px bg-accent"></div>
            <span class="text-xs font-mono font-bold text-accent uppercase tracking-widest">Metodología</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-black text-white">Nuestro <span class="gradient-text">Proceso</span></h2>
    </div>

    <div class="container mx-auto px-6 relative space-y-12">
        <!-- Steps -->
        {#each [
            { id: '01', icon: MousePointer2, title: 'Diagnóstico', desc: 'Analizamos tus procesos actuales e identificamos cuellos de botella.', dur: '~1-2 semanas' },
            { id: '02', icon: Cpu, title: 'Diseño', desc: 'Desarrollamos la arquitectura y el plan detallado de implementación.', dur: '~1-3 semanas' },
            { id: '03', icon: Network, title: 'Implementación', desc: 'Construimos con metodología ágil y entregas iterativas.', dur: '~2-8 semanas' },
            { id: '04', icon: Zap, title: 'Optimización', desc: 'Monitoreamos y ajustamos continuamente la solución.', dur: 'Continuo' }
        ] as step}
            <div class="relative pl-12 md:pl-0">
                <div class="md:grid md:grid-cols-[1fr_auto_1fr] items-center gap-10">
                    <div class="hidden md:block text-right">
                        <div class="text-3xl font-black text-white/5 italic">{step.id}</div>
                    </div>
                    <div class="absolute left-0 top-0 md:relative w-12 h-12 rounded-full bg-accent text-black flex items-center justify-center font-black shadow-[0_0_20px_rgba(255,184,0,0.3)] shrink-0 z-10">
                        <step.icon size={20} />
                    </div>
                    <div class="glass-card p-8 rounded-3xl">
                        <h3 class="text-xl font-bold text-white mb-2">{step.title}</h3>
                        <p class="text-gray-400 text-sm mb-4 leading-relaxed">{step.desc}</p>
                        <span class="text-[9px] font-mono font-bold text-accent uppercase tracking-[0.2em]">{step.dur}</span>
                    </div>
                </div>
            </div>
        {/each}
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-20 md:py-24 overflow-hidden relative">
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
            <div class="flex items-center gap-3 mb-6">
                <div class="w-10 h-px bg-accent"></div>
                <span class="text-[10px] font-mono font-bold text-accent uppercase tracking-widest">Hablemos</span>
            </div>
            <h2 class="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                Inicia tu <br /> <span class="gradient-text">Proyecto</span>
            </h2>
            <p class="text-gray-400 mb-12 text-lg">
                Cuéntanos tu desafío. En menos de 24 horas tendrás una respuesta con una propuesta inicial de cómo podríamos ayudarte.
            </p>
          
            <div class="space-y-8 mb-12">
                <div class="flex items-center gap-6 group">
                    <div class="w-12 h-12 glass-card rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all duration-500">
                        <Mail size={22} />
                    </div>
                    <div>
                        <div class="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-1">Escríbenos</div>
                        <a href="mailto:kirmatechquindio@gmail.com" class="text-white font-bold text-lg hover:text-accent transition-colors">kirmatechquindio@gmail.com</a>
                    </div>
                </div>
                <div class="flex items-center gap-6 group">
                    <div class="w-12 h-12 glass-card rounded-2xl flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-all duration-500">
                        <Zap size={22} />
                    </div>
                    <div>
                        <div class="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-1">Respuesta rápida</div>
                        <span class="text-white font-bold text-lg">Asesoría gratuita</span>
                    </div>
                </div>
            </div>

            <!-- WhatsApp Direct Card (Legacy Restoration) -->
            <div class="p-8 bg-[#25d366]/5 border border-[#25d366]/20 rounded-3xl flex items-center gap-6">
                <div class="w-12 h-12 bg-[#25d366] rounded-xl flex items-center justify-center text-white shadow-lg shadow-[#25d366]/20">
                    <MessageSquare size={24} />
                </div>
                <div>
                    <h4 class="font-bold text-white mb-1">¿Prefieres chat rápido?</h4>
                    <a href="https://wa.me/573212257107" target="_blank" class="text-sm font-bold text-[#25d366] hover:underline flex items-center gap-1">
                        Escríbenos al WhatsApp <ArrowRight size={14} />
                    </a>
                </div>
            </div>
        </div>

        <div class="relative">
            <!-- Form Card -->
            <div class="bg-white/[0.03] border border-white/5 p-10 rounded-[2.5rem] backdrop-blur-2xl shadow-3xl relative z-10 overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent pointer-events-none"></div>

                {#if form?.success || success}
                    <div class="text-center py-20 animate-scale-in">
                        <div class="w-24 h-24 bg-accent rounded-full flex items-center justify-center text-black mx-auto mb-8 shadow-3xl shadow-accent/20">
                            <Check size={48} strokeWidth={3} />
                        </div>
                        <h3 class="text-3xl font-black text-white mb-4 tracking-tight">¡Solicitud lista!</h3>
                        <p class="text-gray-300">Se abrió WhatsApp con tu mensaje listo para enviar. También te responderemos en menos de 24 horas.</p>
                        <button 
                            onclick={() => (success = false)}
                            class="mt-10 px-8 py-3 glass-card rounded-xl text-xs font-bold text-accent uppercase tracking-widest hover:bg-accent/10 transition-all"
                        >
                            Enviar otro →
                        </button>
                    </div>
                {:else}
                    <form 
                        onsubmit={handleStaticContact}
                        class="space-y-6 relative z-10"
                    >
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div class="space-y-2">
                                <label for="name" class="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Nombre</label>
                                <div class="relative">
                                    <User class="absolute left-4 top-4 text-gray-600" size={16} />
                                    <input 
                                        id="name"
                                        name="name" 
                                        type="text" 
                                        placeholder="Tu nombre" 
                                        required
                                        class="w-full bg-[#0a1c26] border border-[#68ded2]/15 rounded-xl py-4 pl-12 pr-4 text-sm text-white focus:border-accent ring-0 outline-none transition-all placeholder:text-gray-500"
                                    />
                                </div>
                            </div>
                            <div class="space-y-2">
                                <label for="email" class="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Email</label>
                                <div class="relative">
                                    <Mail class="absolute left-4 top-4 text-gray-600" size={16} />
                                    <input 
                                        id="email"
                                        name="email" 
                                        type="email" 
                                        placeholder="tu@empresa.com" 
                                        required
                                        class="w-full bg-[#0a1c26] border border-[#68ded2]/15 rounded-xl py-4 pl-12 pr-4 text-sm text-white focus:border-accent ring-0 outline-none transition-all placeholder:text-gray-500"
                                    />
                                </div>
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label for="company" class="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Empresa</label>
                            <div class="relative">
                                <Building class="absolute left-4 top-4 text-gray-600" size={16} />
                                <input 
                                    id="company"
                                    name="company" 
                                    type="text" 
                                    placeholder="Nombre de tu empresa" 
                                    class="w-full bg-[#0a1c26] border border-[#68ded2]/15 rounded-xl py-4 pl-12 pr-4 text-sm text-white focus:border-accent ring-0 outline-none transition-all placeholder:text-gray-500"
                                />
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label for="service" class="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Interés principal</label>
                            <div class="relative">
                                <Layers class="absolute left-4 top-4 text-gray-600" size={16} />
                                <select 
                                    id="service"
                                    name="service" 
                                    class="w-full bg-[#0a1c26] border border-[#68ded2]/15 rounded-xl py-4 pl-12 pr-10 text-sm text-white focus:border-accent ring-0 outline-none transition-all appearance-none"
                                >
                                    <option value="">Selecciona un servicio...</option>
                                    <option value="automatizacion">Automatización de Procesos</option>
                                    <option value="plataformas">Soluciones Tecnológicas</option>
                                    <option value="ia">Innovación con IA</option>
                                    <option value="consulta">Consultoría Tecnológica</option>
                                </select>
                                <div class="absolute right-4 top-4 pointer-events-none text-gray-600">
                                    <ArrowRight size={16} class="rotate-90" />
                                </div>
                            </div>
                        </div>

                        <div class="space-y-2">
                            <label for="message" class="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Mensaje</label>
                            <textarea 
                                id="message"
                                name="message" 
                                placeholder="Cuéntanos brevemente sobre tu proyecto o desafío..." 
                                rows="4" 
                                required
                                class="w-full bg-[#0a1c26] border border-[#68ded2]/15 rounded-xl p-5 text-sm text-white focus:border-accent ring-0 outline-none transition-all placeholder:text-gray-500 resize-none"
                            ></textarea>
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            class="w-full py-5 bg-gradient-to-r from-accent to-accent-orange disabled:from-gray-800 disabled:to-gray-900 text-black font-black rounded-2xl shadow-2xl shadow-accent/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                        >
                            {loading ? 'Procesando...' : 'Enviar Mensaje'}
                            {#if !loading}<ArrowRight size={20} />{/if}
                        </button>

                        <div class="text-center">
                            <p class="text-[9px] font-mono text-gray-600 uppercase tracking-widest">Respuesta garantizada en menos de 24 horas</p>
                        </div>
                    </form>
                {/if}
            </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="py-20 border-t border-white/5 relative bg-white/[0.01]">
    <div class="container mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        <div class="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="/" class="flex items-center gap-3 mb-8">
                <div class="w-8 h-8 flex items-center justify-center">
                    <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full">
                        <circle cx="20" cy="20" r="18" stroke="url(#logoGradFooter)" stroke-width="2"/>
                        <circle cx="20" cy="20" r="4" fill="url(#logoGradFooter)"/>
                        <defs>
                          <linearGradient id="logoGradFooter" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stop-color="#68ded2"/>
                            <stop offset="100%" stop-color="#f4bb60"/>
                          </linearGradient>
                        </defs>
                    </svg>
                </div>
                <span class="text-xl font-black text-white tracking-tighter">KIRMA</span>
            </a>
            <p class="text-gray-500 text-sm leading-relaxed mb-6">
                Innovación tecnológica y automatización de procesos para empresas que quieren evolucionar.
            </p>
            <div class="text-[10px] font-mono text-accent uppercase tracking-[0.3em]">Automate. Build. Innovate.</div>
        </div>

        <div>
            <h4 class="text-white font-bold mb-8 uppercase text-xs tracking-widest">Navegación</h4>
            <ul class="space-y-4">
                <li><a href="#services" class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent">Servicios</a></li>
                <li><a href="#casos" class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent">Casos de uso</a></li>
                <li><a href="#proceso" class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent">Metodología</a></li>
                <li><a href="#nosotros" class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent">Nosotros</a></li>
                <li><a href="/portafolio/" data-sveltekit-reload class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent">Portafolio</a></li>
            </ul>
        </div>

        <div>
            <h4 class="text-white font-bold mb-8 uppercase text-xs tracking-widest">Legal</h4>
            <ul class="space-y-4">
                <li><button type="button" onclick={() => (legalModal = 'privacidad')} class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent cursor-pointer">Privacidad</button></li>
                <li><button type="button" onclick={() => (legalModal = 'terminos')} class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent cursor-pointer">Términos</button></li>
                <li><button type="button" onclick={() => (legalModal = 'cookies')} class="text-gray-500 hover:text-accent text-sm transition-all focus:outline-none focus:text-accent cursor-pointer">Cookies</button></li>
            </ul>
        </div>

        <div>
            <h3 class="text-white font-bold mb-8 uppercase text-xs tracking-widest">Contacto</h3>
            <p class="text-gray-500 text-sm mb-6">¿Listo para el siguiente nivel?</p>
            <a href="#contact" class="inline-flex px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-accent uppercase tracking-widest hover:bg-accent hover:text-black transition-all">
                Reserva tu cita
            </a>
        </div>
      </div>

      <div class="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5 pt-12">
        <p class="text-gray-600 text-[10px] font-mono uppercase tracking-widest">© 2026 Kirma Soft. Todos los derechos reservados.</p>
        <div class="flex gap-6">
            <!-- Socials would go here -->
        </div>
      </div>
    </div>
  </footer>

  <!-- WhatsApp Float Button (Official Restoration) -->
  <a 
    href="https://wa.me/573212257107" 
    target="_blank" 
    rel="noopener noreferrer"
    class="fixed bottom-6 right-6 w-16 h-16 bg-[#25d366] rounded-full flex items-center justify-center text-white shadow-2xl shadow-[#25d366]/40 hover:scale-110 active:scale-95 transition-all z-[1000] rotate-0 group"
    aria-label="Contactar por WhatsApp"
  >
    <div class="absolute -top-12 right-0 bg-white text-black text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-all pointer-events-none whitespace-nowrap">
        ¡Hablemos por WhatsApp!
    </div>
    <svg viewBox="0 0 24 24" width="32" height="32" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.488-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  </a>

  {#if legalModal}
    <div class="fixed inset-0 z-[1200] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div class="max-w-lg w-full bg-[#102f3e] border border-[#68ded2]/30 rounded-2xl p-8 text-left shadow-2xl">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-bold text-white capitalize">
            {legalModal === 'privacidad' ? 'Política de Privacidad' : legalModal === 'terminos' ? 'Términos de Uso' : 'Uso de Cookies'}
          </h3>
          <button type="button" onclick={() => (legalModal = null)} class="text-gray-400 hover:text-white text-sm font-bold px-2 py-1">Cerrar ✕</button>
        </div>
        {#if legalModal === 'privacidad'}
          <p class="text-sm text-gray-300 leading-relaxed">
            En Kirma Soft respetamos tu privacidad. Los datos que escribes en el formulario de contacto se utilizan únicamente para preparar tu mensaje directo hacia nuestro WhatsApp oficial o correo (<strong>kirmatechquindio@gmail.com</strong>) y responder tu solicitud.
          </p>
        {:else if legalModal === 'terminos'}
          <p class="text-sm text-gray-300 leading-relaxed">
            La información publicada en kirma-soft.lat tiene fines informativos sobre nuestros servicios de automatización, desarrollo web y asesoría tecnológica. Las propuestas comerciales se acuerdan de forma directa con cada cliente.
          </p>
        {:else}
          <p class="text-sm text-gray-300 leading-relaxed">
            Este sitio informativo no utiliza cookies de seguimiento ni publicidad de terceros. Solo emplea almacenamiento técnico mínimo del navegador para su correcto funcionamiento.
          </p>
        {/if}
      </div>
    </div>
  {/if}
</div>

<style>
  :global(html) {
    scroll-behavior: smooth;
    background-color: #0d2431;
  }
  
  .animate-spin-slow {
    animation: spin 8s linear infinite;
  }

  .animate-pulse-slow {
    animation: pulse-glow 4s ease-in-out infinite;
  }

  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  @keyframes pulse-glow {
    0%, 100% { opacity: 0.15; transform: scale(1) translateX(-50%); }
    50% { opacity: 0.25; transform: scale(1.1) translateX(-50%); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }

  .animate-fade-in { animation: fadeIn 1s ease both; }
  .animate-fade-in-up { animation: fadeInUp 1s ease both; }
  .animate-scale-in { animation: scaleIn 0.8s ease both; }
</style>
