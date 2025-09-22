// script.js - crea pétalos animados y muestra mensaje sorpresa
document.addEventListener('DOMContentLoaded', () => {
  // Mensaje sorpresa: aparece después de 3s
  const msg = document.getElementById('extraMessage');
  setTimeout(() => {
    if (msg) {
      msg.style.opacity = '1';
      msg.style.transform = 'translateY(0)';
      // efecto breve de "latido"
      msg.animate([
        { transform: 'translateY(0) scale(1)' },
        { transform: 'translateY(0) scale(1.06)' },
        { transform: 'translateY(0) scale(1)' }
      ], { duration: 700, easing: 'ease-out' });
    }
  }, 3000);

  // Intentar reproducir la música (puede bloquearse por autoplay policies)
  const bg = document.getElementById('bgMusic');
  if (bg) {
    bg.volume = 0.25;
    // try play, ignore error if blocked
    bg.play().catch(() => {
      // Autoplay blocked — no pasa nada, usuario puede dar click en el botón para permitir sonido
    });
  }

  // Crear pétalos: uso de Web Animations API (funciona aunque el CSS no cargue)
  function createPetal() {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.textContent = '🌻'; // pétalo amarillo

    // Fallback inline styles (aseguran posicionamiento aunque el CSS tenga problemas)
    petal.style.position = 'fixed';
    petal.style.top = '-40px';
    petal.style.left = (Math.random() * 100) + 'vw';
    petal.style.pointerEvents = 'none';
    petal.style.zIndex = '9999';
    petal.style.fontSize = (14 + Math.random() * 20) + 'px';
    petal.style.opacity = '1';

    document.body.appendChild(petal);

    const dur = (3000 + Math.random() * 5000); // ms
    const endY = window.innerHeight + 120;

    // Si el navegador soporta Element.animate -> usamos Web Animations API
    if (petal.animate) {
      const animation = petal.animate([
        { transform: 'translateY(0px) rotate(0deg)', opacity: 1 },
        { transform: `translateY(${endY}px) rotate(${360 + Math.random() * 180}deg)`, opacity: 0 }
      ], {
        duration: dur,
        easing: 'linear',
        iterations: 1,
        fill: 'forwards'
      });

      animation.onfinish = () => {
        petal.remove();
      };
    } else {
      // Fallback simple: animar con setInterval (menos suave)
      const start = Date.now();
      const startTop = -40;
      const rotateStart = 0;
      const rotateEnd = 360;
      const interval = setInterval(() => {
        const t = Date.now() - start;
        const progress = Math.min(t / dur, 1);
        const y = startTop + (endY - startTop) * progress;
        const rot = rotateStart + (rotateEnd - rotateStart) * progress;
        petal.style.transform = `translateY(${y}px) rotate(${rot}deg)`;
        petal.style.opacity = `${1 - progress}`;
        if (progress >= 1) {
          clearInterval(interval);
          petal.remove();
        }
      }, 16);
    }
  }

  const petalInterval = setInterval(createPetal, 400);

  // Limpiar interval si el usuario sale
  window.addEventListener('beforeunload', () => {
    clearInterval(petalInterval);
  });

window.addEventListener("load", () => {
  const button = document.querySelector(".button a");
  setTimeout(() => {
    button.classList.add("visible");
  }, 3000); // después de 3s empieza a palpitar
});
});
