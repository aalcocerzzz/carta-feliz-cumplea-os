/**
 * ============================================================
 * BADTZ-MARU BIRTHDAY CARD — script.js
 * Animaciones: GSAP + ScrollTrigger + TextPlugin
 * Extras: Lottie, Particles.js, canvas-confetti
 * ============================================================
 */

/* ============================================================
   0. REGISTRAR PLUGINS DE GSAP
============================================================ */
gsap.registerPlugin(ScrollTrigger, TextPlugin);


/* ============================================================
   1. CURSOR PERSONALIZADO
============================================================ */
(function initCursor() {
  const cursor         = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursorFollower');

  if (!cursor || !cursorFollower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // El cursor pequeño sigue inmediatamente
    gsap.to(cursor, { x: mouseX, y: mouseY, duration: 0.05 });
  });

  // El follower sigue con inercia
  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    gsap.set(cursorFollower, { x: followerX, y: followerY });
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Efecto hover en elementos interactivos
  const interactives = document.querySelectorAll('button, a, .gallery-item, .card-character');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => cursorFollower.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursorFollower.classList.remove('hovering'));
  });
})();


/* ============================================================
   2. PARTICLES.JS — fondo del hero
============================================================ */
(function initParticles() {
  if (typeof particlesJS === 'undefined') return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 70, density: { enable: true, value_area: 900 } },
      color: { value: ['#FFD600', '#FF003C', '#ffffff'] },
      shape: { type: ['circle', 'star'] },
      opacity: {
        value: 0.5,
        random: true,
        anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false }
      },
      size: {
        value: 3,
        random: true,
        anim: { enable: true, speed: 2, size_min: 0.5, sync: false }
      },
      line_linked: {
        enable: true,
        distance: 140,
        color: '#2a2a2a',
        opacity: 0.3,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.2,
        direction: 'none',
        random: true,
        straight: false,
        out_mode: 'out',
        bounce: false
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick:  { enable: true, mode: 'push' },
        resize: true
      },
      modes: {
        repulse: { distance: 80,  duration: 0.4 },
        push:    { particles_nb: 3 }
      }
    },
    retina_detect: true
  });
})();


/* ============================================================
   3. LOTTIE — personaje Badtz-Maru (Opción A)
   → Carga /assets/badtzmaru-animation.json
   → Si falla, muestra el SVG fallback automáticamente
============================================================ */
(function initLottie() {
  const lottieContainer = document.getElementById('lottieCharacter');
  const fallback        = document.getElementById('characterFallback');

  if (!lottieContainer) return;

  // Intentar cargar la animación Lottie
  const anim = lottie.loadAnimation({
    container: lottieContainer,
    renderer:  'svg',
    loop:      true,
    autoplay:  true,
    // ─── RUTA DEL ARCHIVO LOTTIE ───────────────────────────
    // Coloca el archivo JSON en: /assets/badtzmaru-animation.json
    // Tamaño exportado recomendado: 500×500 px
    // ──────────────────────────────────────────────────────
    path: '/assets/badtzmaru-animation.json'
  });

  anim.addEventListener('data_failed', () => {
    // Si el JSON no existe, mostramos el SVG fallback
    lottieContainer.style.display = 'none';
    if (fallback) fallback.style.display = 'flex';
  });

  anim.addEventListener('data_ready', () => {
    if (fallback) fallback.style.display = 'none';
  });
})();


/* ============================================================
   4. ANIMACIONES DE ENTRADA DEL HERO (GSAP)
============================================================ */
(function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  tl
    // Personaje entra desde abajo con bounce
    .fromTo('#characterWrapper',
      { y: 80, opacity: 0, scale: 0.8 },
      { y: 0,  opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.6)' }
    )
    // Subtítulo
    .to('#heroSubtitle',
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.4'
    )
    // Título principal
    .to('#heroTitle',
      { opacity: 1, y: 0, duration: 0.7 },
      '-=0.3'
    )
    // Descripción
    .to('#heroDesc',
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.2'
    )
    // Botón
    .to('#btnOpen',
      { opacity: 1, y: 0, duration: 0.5 },
      '-=0.1'
    )
    // Scroll hint
    .fromTo('#scrollHint',
      { opacity: 0 },
      { opacity: 1, duration: 0.8 },
      '+=0.3'
    );

  // Asegurarse de que los elementos inician en su posición correcta
  gsap.set(['#heroSubtitle', '#heroTitle', '#heroDesc', '#btnOpen'], { y: 30 });
})();


/* ============================================================
   5. ANIMACIÓN IDLE DEL PERSONAJE (flotante)
============================================================ */
(function characterIdle() {
  const wrapper = document.getElementById('characterWrapper');
  if (!wrapper) return;

  // Flotación suave
  gsap.to(wrapper, {
    y: -18,
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });

  // Rotación muy leve (respira)
  gsap.to(wrapper, {
    rotation: 2,
    duration: 3.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.5
  });
})();


/* ============================================================
   6. REACCIONES DEL PERSONAJE — HOVER y CLICK
============================================================ */
(function characterInteractions() {
  const wrapper = document.getElementById('characterWrapper');
  if (!wrapper) return;

  let isReacting = false;

  // ── HOVER: giro leve ──
  wrapper.addEventListener('mouseenter', () => {
    if (isReacting) return;
    gsap.to(wrapper, {
      rotation: -10,
      scaleX: -1.05,
      duration: 0.3,
      ease: 'back.out(2)'
    });
  });

  wrapper.addEventListener('mouseleave', () => {
    if (isReacting) return;
    gsap.to(wrapper, {
      rotation: 0,
      scaleX: 1,
      duration: 0.4,
      ease: 'elastic.out(1, 0.6)'
    });
  });

  // ── CLICK: shake + spin divertido ──
  wrapper.addEventListener('click', () => {
    if (isReacting) return;
    isReacting = true;

    // Reset flotación temporalmente
    gsap.killTweensOf(wrapper, 'y,rotation');

    const tl = gsap.timeline({
      onComplete: () => {
        isReacting = false;
        // Reanudar idle
        characterIdle();
      }
    });

    tl
      .to(wrapper, { rotation: -25, duration: 0.1, ease: 'power2.out' })
      .to(wrapper, { rotation:  25, duration: 0.1 })
      .to(wrapper, { rotation: -15, duration: 0.1 })
      .to(wrapper, { rotation:  15, duration: 0.1 })
      .to(wrapper, { rotation:   0, duration: 0.15, ease: 'elastic.out(1, 0.5)' })
      .to(wrapper, {
        scale: 1.25,
        y: -40,
        duration: 0.3,
        ease: 'back.out(2)'
      })
      .to(wrapper, {
        scale: 1,
        y: 0,
        duration: 0.5,
        ease: 'bounce.out'
      });
  });
})();


/* ============================================================
   7. OVERLAY DEL SOBRE — ANIMACIÓN AL ABRIR TARJETA
============================================================ */
(function envelopeAnimation() {
  const btnOpen        = document.getElementById('btnOpen');
  const overlay        = document.getElementById('envelopeOverlay');
  const flap           = document.getElementById('envelopeFlap');
  const cardFromEnv    = document.getElementById('cardFromEnvelope');
  const skipBtn        = document.getElementById('skipBtn');
  const cardSection    = document.getElementById('cardSection');

  if (!btnOpen || !overlay) return;

  function openEnvelopeAndScroll() {
    // Mostrar overlay
    overlay.classList.add('active');

    // Timeline del sobre
    const tl = gsap.timeline({
      onComplete: () => {
        // Ocultar overlay y hacer scroll a la tarjeta
        gsap.to(overlay, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            overlay.classList.remove('active');
            gsap.set(overlay, { opacity: '' });
            cardSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            // Disparar confetti de celebración
            fireCelebrationConfetti();
            // Reacción del personaje (bounce + celebración)
            characterCelebrate();
          }
        });
      }
    });

    tl
      // 1. El flap se abre (rotación en X hacia atrás)
      .fromTo(flap,
        { rotateX: 0, transformOrigin: 'top center' },
        { rotateX: -180, duration: 0.7, ease: 'power2.inOut' }
      )
      // 2. La tarjeta sube del sobre
      .to(cardFromEnv,
        { y: -80, opacity: 1, scale: 1.05, duration: 0.6, ease: 'back.out(1.5)' },
        '-=0.2'
      )
      // 3. Pequeño bounce de la tarjeta
      .to(cardFromEnv,
        { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.6)' }
      )
      // 4. Pausa y auto-cierre
      .to({}, { duration: 0.8 });
  }

  btnOpen.addEventListener('click', openEnvelopeAndScroll);
  skipBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
    cardSection.scrollIntoView({ behavior: 'smooth' });
  });
})();


/* ============================================================
   8. CONFETTI — CELEBRACIÓN
============================================================ */
function fireCelebrationConfetti() {
  if (typeof confetti === 'undefined') return;

  // Ráfaga inicial central
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { x: 0.5, y: 0.5 },
    colors: ['#FFD600', '#FF003C', '#ffffff', '#ff6b8a', '#FFE033']
  });

  // Cañones laterales con delay
  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#FFD600', '#FF003C', '#fff']
    });
  }, 200);

  setTimeout(() => {
    confetti({
      particleCount: 60,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#FFD600', '#FF003C', '#fff']
    });
  }, 400);

  // Lluvia de estrellas
  setTimeout(() => {
    confetti({
      particleCount: 40,
      spread: 360,
      gravity: 0.4,
      scalar: 1.3,
      shapes: ['star'],
      colors: ['#FFD600', '#ffffff'],
      origin: { x: 0.5, y: 0.3 }
    });
  }, 600);
}

/* ── Botón manual de confetti (sección finale) ── */
document.getElementById('btnConfetti')?.addEventListener('click', () => {
  fireCelebrationConfetti();
  // También anima el personaje finale
  gsap.fromTo('#finaleCharacter',
    { scale: 1, rotation: 0 },
    {
      keyframes: [
        { scale: 1.15, rotation: -8,  duration: 0.15 },
        { scale: 0.92, rotation:  8,  duration: 0.15 },
        { scale: 1.2,  rotation: -5,  duration: 0.15 },
        { scale: 1,    rotation:  0,  duration: 0.3, ease: 'elastic.out(1,0.5)' }
      ]
    }
  );
});


/* ============================================================
   9. CELEBRACIÓN DEL PERSONAJE AL ABRIR SOBRE
============================================================ */
function characterCelebrate() {
  const wrapper = document.getElementById('characterWrapper');
  if (!wrapper) return;

  gsap.killTweensOf(wrapper);

  const tl = gsap.timeline({
    onComplete: () => {
      // Volver al idle
      gsap.to(wrapper, {
        y: -18, duration: 2.5, ease: 'sine.inOut', yoyo: true, repeat: -1
      });
      gsap.to(wrapper, {
        rotation: 2, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5
      });
    }
  });

  tl
    .to(wrapper, { scale: 1.3, y: -50, duration: 0.3, ease: 'power2.out' })
    .to(wrapper, { rotation: 15, duration: 0.15 })
    .to(wrapper, { rotation: -15, duration: 0.15 })
    .to(wrapper, { rotation: 10, duration: 0.12 })
    .to(wrapper, { rotation: 0, duration: 0.12 })
    .to(wrapper, { scale: 1, y: 0, duration: 0.4, ease: 'bounce.out' });
}


/* ============================================================
   10. SCROLL ANIMATIONS (GSAP ScrollTrigger)
============================================================ */
(function initScrollAnimations() {

  // ── Tarjeta principal ──
  gsap.fromTo('#mainCard',
    { y: 80, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#cardSection',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Typewriter en la tarjeta ──
  const typewriterText = document.getElementById('typewriterText');
  if (typewriterText) {
    const message = 'Hola mi amor, quisiera decirte que cada momento contigo es hermoso y que este año se genere muchos recuerdos llenos de risas, aventuras y llenarte de toda la magia que mereces. Hoy el mundo brilla un poco más porque existes tú mi niña. ✨🐧';

    ScrollTrigger.create({
      trigger: '#mainCard',
      start: 'top 60%',
      onEnter: () => {
        gsap.to(typewriterText, {
          duration: message.length * 0.035,
          text: {
            value: message,
            delimiter: ''
          },
          ease: 'none'
        });
      },
      once: true
    });
  }

  // ── Sección carta (letter-paper) ──
  gsap.fromTo('#letterPaper',
    { y: 60, opacity: 0, rotation: -1 },
    {
      y: 0, opacity: 1, rotation: 0, duration: 1, ease: 'power3.out',
      scrollTrigger: {
        trigger: '#letterSection',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Animación de párrafos de la carta ──
  gsap.fromTo('#letterBody p',
    { x: -30, opacity: 0 },
    {
      x: 0, opacity: 1,
      stagger: 0.25,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '#letterBody',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Imagen de recuerdo ──
  gsap.fromTo('#memoryFigure',
    { scale: 0.92, opacity: 0 },
    {
      scale: 1, opacity: 1, duration: 0.8, ease: 'back.out(1.4)',
      scrollTrigger: {
        trigger: '#memoryFigure',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Galería: items entran con stagger ──
  gsap.fromTo('.gallery-item',
    { y: 60, opacity: 0, scale: 0.94 },
    {
      y: 0, opacity: 1, scale: 1,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#galleryGrid',
        start: 'top 75%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Sección finale: personaje sube ──
  gsap.fromTo('#finaleCharacter',
    { y: 60, opacity: 0, scale: 0.85 },
    {
      y: 0, opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.6)',
      scrollTrigger: {
        trigger: '#finaleSection',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  gsap.fromTo('.finale-text',
    { y: 40, opacity: 0 },
    {
      y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
      delay: 0.3,
      scrollTrigger: {
        trigger: '#finaleSection',
        start: 'top 70%',
        toggleActions: 'play none none reverse'
      }
    }
  );

  // ── Parallax en el header del hero ──
  gsap.to('.hero-content', {
    y: -60,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    }
  });

})();


/* ============================================================
   11. PERSONAJE MINI EN LA TARJETA — interacción
============================================================ */
(function cardCharacterInteraction() {
  const miniChar = document.getElementById('cardCharacter');
  if (!miniChar) return;

  // Idle bounce
  gsap.to(miniChar, {
    y: -6,
    duration: 1.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });

  miniChar.addEventListener('click', () => {
    gsap.timeline()
      .to(miniChar, { rotation: 360, duration: 0.6, ease: 'power2.inOut' })
      .to(miniChar, { rotation: 0, duration: 0 });
    // Mini confetti local
    if (typeof confetti !== 'undefined') {
      const rect = miniChar.getBoundingClientRect();
      confetti({
        particleCount: 30,
        spread: 60,
        origin: {
          x: (rect.left + rect.width / 2) / window.innerWidth,
          y: (rect.top  + rect.height / 2) / window.innerHeight
        },
        colors: ['#FFD600', '#FF003C', '#fff']
      });
    }
  });
})();


/* ============================================================
   12. ANIMACIÓN DEL PERSONAJE FINALE (idle)
============================================================ */
(function finaleIdle() {
  gsap.to('#finaleCharacter .finale-penguin', {
    y: -12,
    duration: 2.2,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
  });
  gsap.to('#finaleCharacter .finale-penguin', {
    rotation: 3,
    duration: 3,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
    delay: 0.7
  });
})();


/* ============================================================
   13. ELEMENTOS FLOTANTES DEL HERO — GSAP alternativo
   (además de CSS, los animamos con GSAP para más variedad)
============================================================ */
(function animateFloatingElements() {
  const elements = document.querySelectorAll('.float-el');
  elements.forEach((el, i) => {
    gsap.to(el, {
      y: gsap.utils.random(-20, -35),
      rotation: gsap.utils.random(-15, 15),
      duration: gsap.utils.random(2.5, 4.5),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: i * 0.2
    });
  });
})();


/* ============================================================
   14. DOODLES DE LA TARJETA — GSAP
============================================================ */
(function animateDoodles() {
  document.querySelectorAll('.doodle').forEach((el, i) => {
    gsap.to(el, {
      y: gsap.utils.random(-12, 12),
      x: gsap.utils.random(-8, 8),
      rotation: gsap.utils.random(-20, 20),
      duration: gsap.utils.random(3, 5),
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: i * 0.3
    });
  });
})();


/* ============================================================
   15. AUDIO OPCIONAL
   Descomenta este bloque si agregas /assets/music.mp3
============================================================ */
(function initAudio() {
  const music    = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');
  if (!music || !musicBtn) return;

  music.volume = 0.45;
  let playing = false;

  // ── Función para iniciar música ──
  function startMusic() {
    music.play().then(() => {
      playing = true;
      musicBtn.textContent = '🔇';
    }).catch(() => {
      // Silenciosamente ignorar si aún está bloqueado
    });
  }

  // 1. Intentar autoplay inmediato al cargar la página
  window.addEventListener('load', () => {
    startMusic();
  });

  // 2. Si el navegador lo bloqueó, arrancar en la primera interacción del usuario
  const autoplayFallback = () => {
    if (!playing) {
      startMusic();
    }
    // Remover listeners una vez que la música inició
    ['click', 'keydown', 'touchstart', 'mousemove'].forEach(evt =>
      document.removeEventListener(evt, autoplayFallback)
    );
  };
  ['click', 'keydown', 'touchstart', 'mousemove'].forEach(evt =>
    document.addEventListener(evt, autoplayFallback, { once: true })
  );

  // 3. Botón toggle manual (pausa / reanuda)
  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (playing) {
      music.pause();
      musicBtn.textContent = '🎵';
      playing = false;
    } else {
      startMusic();
    }
  });
})();


/* ============================================================
   16. EASTER EGG — Konami Code → confetti explosión
============================================================ */
(function konamiEasterEgg() {
  const code = [
    'ArrowUp','ArrowUp','ArrowDown','ArrowDown',
    'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
    'b','a'
  ];
  let idx = 0;

  document.addEventListener('keydown', (e) => {
    if (e.key === code[idx]) {
      idx++;
      if (idx === code.length) {
        idx = 0;
        // Mega confetti
        for (let i = 0; i < 5; i++) {
          setTimeout(() => fireCelebrationConfetti(), i * 300);
        }
        characterCelebrate();
      }
    } else {
      idx = 0;
    }
  });
})();


/* ============================================================
   17. RESIZE — refrescar ScrollTrigger
============================================================ */
window.addEventListener('resize', () => {
  ScrollTrigger.refresh();
});


/* ============================================================
   18. LOG DE BIENVENIDA EN CONSOLA 🐧
============================================================ */
console.log(
  '%c🐧 ¡Feliz Cumpleaños! Hecho con amor y GSAP ✨',
  'color: #FFD600; background: #1a1a1a; font-size: 1.1rem; padding: 8px 16px; border-radius: 8px; font-family: monospace;'
);
