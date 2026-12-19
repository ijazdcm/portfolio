(() => {
  const canvas = document.querySelector('#particle-field');
  const context = canvas.getContext('2d');
  const cursor = document.querySelector('.custom-cursor');
  const pointer = { x: -100, y: -100, ringX: -100, ringY: -100, visible: false };
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const dialog = document.querySelector('#project-dialog');
  const colors = ['8, 139, 80', '27, 116, 90', '104, 82, 185', '195, 133, 44'];
  let width = 0, height = 0, frame = 0, lastTime = 0, lastTrail = 0;
  let dust = [], sparks = [], hovered = null, tilted = null;

  function enabled() { return Boolean(context) && fine.matches && !reduced.matches; }
  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    if (context) context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(42, Math.round(width * height / 24000));
    dust = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * 13, vy: (Math.random() - .5) * 10 - 3,
      size: 1 + Math.random() * 1.6, phase: Math.random() * Math.PI * 2,
      color: colors[index % colors.length]
    }));
  }
  function hideCursor() {
    pointer.visible = false;
    document.body.classList.remove('cursor-active', 'cursor-hover', 'cursor-view', 'cursor-pressed');
    hovered = null;
  }
  function burst(x, y, count = 9) {
    if (!enabled()) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 25 + Math.random() * 70;
      sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        life: .35 + Math.random() * .45, age: 0, size: 1.5 + Math.random() * 2,
        color: colors[i % colors.length] });
    }
    if (sparks.length > 100) sparks.splice(0, sparks.length - 100);
  }
  function setHover(target) {
    if (target === hovered) return;
    hovered = target;
    document.body.classList.toggle('cursor-hover', Boolean(target));
    const view = Boolean(target && target.matches('.project-card, .show-card'));
    document.body.classList.toggle('cursor-view', view);
    cursor.querySelector('.cursor-label').textContent = view ? 'View' : '';
    if (target && pointer.visible) burst(pointer.x, pointer.y, 7);
  }
  document.addEventListener('pointermove', event => {
    if (!enabled() || event.pointerType !== 'mouse' || dialog.open) {
      hideCursor();
      return;
    }
    const first = !pointer.visible;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.visible = true;
    if (first) {
      pointer.ringX = pointer.x;
      pointer.ringY = pointer.y;
    }
    document.body.classList.add('cursor-active');
    const element = event.target instanceof Element ? event.target : null;
    setHover(element && element.closest('a, button, summary'));
    const now = performance.now();
    if (hovered && now - lastTrail > 35) {
      sparks.push({ x: pointer.x, y: pointer.y, vx: (Math.random() - .5) * 18,
        vy: -12 - Math.random() * 22, life: .35, age: 0, size: 2, color: colors[0] });
      lastTrail = now;
    }
    const card = element && element.closest('.project-card');
    if (tilted && tilted !== card) {
      tilted.style.removeProperty('--tilt-x');
      tilted.style.removeProperty('--tilt-y');
    }
    tilted = card;
    if (card) {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--tilt-x', ((.5 - (event.clientY - rect.top) / rect.height) * 5) + 'deg');
      card.style.setProperty('--tilt-y', (((event.clientX - rect.left) / rect.width - .5) * 5) + 'deg');
    }
  }, { passive: true });
  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && enabled() && !dialog.open) {
      document.body.classList.add('cursor-pressed');
      burst(event.clientX, event.clientY, 12);
    } else hideCursor();
  }, { passive: true });
  document.addEventListener('pointerup', () => document.body.classList.remove('cursor-pressed'), { passive: true });
  document.addEventListener('pointerleave', hideCursor);
  document.addEventListener('keydown', hideCursor);
  window.addEventListener('blur', hideCursor);
  document.addEventListener('click', () => { if (dialog.open) hideCursor(); });
  window.addEventListener('resize', resize);

  function draw(time) {
    frame = 0;
    if (!enabled() || document.hidden || !context) return;
    const dt = Math.min((time - (lastTime || time)) / 1000, .04);
    lastTime = time;
    context.clearRect(0, 0, width, height);
    if (!dialog.open) {
      for (const particle of dust) {
        if (pointer.visible) {
          const dx = pointer.x - particle.x, dy = pointer.y - particle.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 1 && distance < 135) {
            const force = (1 - distance / 135) * (hovered ? 38 : -23);
            particle.vx += dx / distance * force * dt;
            particle.vy += dy / distance * force * dt;
          }
        }
        particle.vx *= 1 - dt * .3;
        particle.vy *= 1 - dt * .3;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        if (particle.x < -8) particle.x = width + 8;
        if (particle.x > width + 8) particle.x = -8;
        if (particle.y < -8) particle.y = height + 8;
        if (particle.y > height + 8) particle.y = -8;
        const alpha = .19 + .09 * Math.sin(time / 900 + particle.phase);
        context.fillStyle = 'rgba(' + particle.color + ',' + alpha + ')';
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
      sparks = sparks.filter(spark => {
        spark.age += dt;
        if (spark.age >= spark.life) return false;
        spark.x += spark.vx * dt;
        spark.y += spark.vy * dt;
        const alpha = (1 - spark.age / spark.life) * .7;
        context.fillStyle = 'rgba(' + spark.color + ',' + alpha + ')';
        context.beginPath();
        context.arc(spark.x, spark.y, spark.size * (1 - spark.age / spark.life), 0, Math.PI * 2);
        context.fill();
        return true;
      });
      if (pointer.visible) {
        const follow = Math.min(1, dt * 18);
        pointer.ringX += (pointer.x - pointer.ringX) * follow;
        pointer.ringY += (pointer.y - pointer.ringY) * follow;
        cursor.style.transform = 'translate3d(' + pointer.ringX + 'px,' + pointer.ringY + 'px,0)';
        cursor.querySelector('.cursor-dot').style.left = (pointer.x - pointer.ringX) + 'px';
        cursor.querySelector('.cursor-dot').style.top = (pointer.y - pointer.ringY) + 'px';
      }
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (enabled() && !document.hidden && context) frame = requestAnimationFrame(draw);
    else {
      hideCursor();
      if (context) context.clearRect(0, 0, width, height);
    }
  }
  document.addEventListener('visibilitychange', sync);
  fine.addEventListener('change', sync);
  reduced.addEventListener('change', sync);
  resize();
  sync();

  if ('IntersectionObserver' in window && !reduced.matches) {
    const targets = document.querySelectorAll('.section-head, .project-grid > article, .impact-card, .timeline > article, .about-layout, .faq-section, .contact-section .wrap');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .08 });
    targets.forEach(target => {
      target.classList.add('reveal-item');
      if (target.getBoundingClientRect().top < window.innerHeight * .95) target.classList.add('is-visible');
      else observer.observe(target);
    });
    document.documentElement.classList.add('reveal-ready');
  }
})();
