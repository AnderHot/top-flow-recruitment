document.addEventListener('DOMContentLoaded', () => {

  // --- NUEVO CÓDIGO PARA MÚSICA DE FONDO ---
  const backgroundMusic = document.getElementById('backgroundMusic');
  
  // Función para quitar el silencio a la música en la primera interacción del usuario
  function startMusicOnFirstInteraction() {
    backgroundMusic.muted = false;
    backgroundMusic.play().catch(error => {
        // Esto podría pasar si el navegador es extremadamente estricto
        console.log("El navegador impidió la reproducción de audio. Se necesita interacción del usuario.");
    });
    
    // Quitamos el listener para que esta función solo se ejecute UNA VEZ
    document.body.removeEventListener('click', startMusicOnFirstInteraction);
    document.body.removeEventListener('keydown', startMusicOnFirstInteraction);
  }

  // Escuchamos el primer clic o la primera tecla presionada en cualquier parte de la página
  document.body.addEventListener('click', startMusicOnFirstInteraction);
  document.body.addEventListener('keydown', startMusicOnFirstInteraction);


  // --- FONDO "HYPER WARP" (SIN CAMBIOS) ---
  const canvas = document.getElementById('particle-canvas');
  // ... (el resto del código del fondo se mantiene igual)
  const ctx = canvas.getContext('2d');

  let width, height, stars;
  const numStars = 1200; 
  const speed = 5;       

  const COLORS = ['#FFFFFF', '#8e2de2', '#ff00c1'];

  function init() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push(createStar());
    }
  }

  function createStar() {
    return {
      x: (Math.random() - 0.5) * width,
      y: (Math.random() - 0.5) * height,
      z: Math.random() * width,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      lastZ: 0
    };
  }

  function update() {
    for (const star of stars) {
      star.lastZ = star.z;
      star.z -= speed;
      if (star.z < 1) {
        Object.assign(star, createStar());
        star.z = width; 
      }
    }
  }

  function draw() {
    ctx.fillStyle = 'rgba(13, 5, 24, 0.2)';
    ctx.fillRect(0, 0, width, height);

    ctx.save();
    ctx.translate(width / 2, height / 2);

    for (const star of stars) {
      const k = 128 / star.z;
      const px = star.x * k;
      const py = star.y * k;
      const lastK = 128 / star.lastZ;
      const lastPx = star.x * lastK;
      const lastPy = star.y * lastK;
      const size = (1 - star.z / width) * 4;

      ctx.beginPath();
      ctx.moveTo(lastPx, lastPy);
      ctx.lineTo(px, py);
      ctx.lineWidth = size > 0 ? size : 1;
      ctx.strokeStyle = star.color;
      ctx.stroke();
    }

    ctx.restore();
  }

  function animate() {
    update();
    draw();
    requestAnimationFrame(animate);
  }
  
  window.addEventListener('resize', init);
  init();
  animate();

  // --- LÓGICA DE MODALES Y SONIDO DE CLIC (SIN CAMBIOS) ---
  const clickSound = document.getElementById('clickSound');
  function playSound() {
    clickSound.currentTime = 0;
    clickSound.play().catch(error => console.log("El usuario debe interactuar con la página primero."));
  }

  const reqModal = document.getElementById('req-modal');
  const rulesModal = document.getElementById('rules-modal');
  const contactModal = document.getElementById('contact-modal');
  const allModals = [reqModal, rulesModal, contactModal];

  function closeModal() {
      allModals.forEach(modal => modal.style.display = 'none');
  }

  document.getElementById('req-btn').onclick = (event) => {
    event.stopPropagation();
    playSound();
    reqModal.style.display = 'flex';
  };
  document.getElementById('rules-btn').onclick = (event) => {
    event.stopPropagation();
    playSound();
    rulesModal.style.display = 'flex';
  };
  document.getElementById('contact-btn').onclick = (event) => {
    event.stopPropagation();
    playSound();
    contactModal.style.display = 'flex';
  };

  document.querySelectorAll('.close-btn').forEach(btn => {
    btn.onclick = (event) => {
      event.stopPropagation();
      playSound();
      closeModal();
    };
  });
  
  const whatsappButton = document.querySelector('a[href*="wa.me"]');
  if (whatsappButton) {
      whatsappButton.addEventListener('click', (event) => {
        event.stopPropagation();
        playSound();
      });
  }

  window.onclick = (event) => {
    if (allModals.includes(event.target)) {
      playSound();
      closeModal();
    }
  };
});