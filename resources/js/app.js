/**
 * DEV_PORTFOLIO :: VANILLA JS RUNTIME
 * =====================================
 * No frameworks. Pure JavaScript.
 */

/* ─────────────────────────────────────────────────────────
   1. LIVE CLOCK
───────────────────────────────────────────────────────── */
(function initClock() {
    const el = document.getElementById('hero-clock');
    if (!el) return;

    function tick() {
        const now = new Date();
        const h = String(now.getHours()).padStart(2, '0');
        const m = String(now.getMinutes()).padStart(2, '0');
        const s = String(now.getSeconds()).padStart(2, '0');
        el.textContent = `${h}:${m}:${s}`;
    }

    tick();
    setInterval(tick, 1000);
})();


/* ─────────────────────────────────────────────────────────
   2. INTERSECTION OBSERVER — Scroll Fade-In
───────────────────────────────────────────────────────── */
(function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('.fade-in, .section-heading, .project-card, .experience-row, .education-row, .skill-group, .contact-bottom').forEach((el) => {
        el.classList.add('reveal');
        observer.observe(el);
    });
})();


/* ─────────────────────────────────────────────────────────
   3. ANALOG PARALLAX — restrained image movement
───────────────────────────────────────────────────────── */
(function initAnalogParallax() {
    const images = document.querySelectorAll('.project-image img');
    if (!images.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    function update() {
        const viewport = window.innerHeight;
        images.forEach((image) => {
            const rect = image.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > viewport) return;
            const offset = ((rect.top + rect.height / 2 - viewport / 2) / viewport) * -5;
            image.style.setProperty('--parallax-y', `${offset}px`);
        });
        ticking = false;
    }

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
        }
    }, { passive: true });
    update();
})();


/* ─────────────────────────────────────────────────────────
   3. MEMORY ALLOCATION BAR — Animated on scroll
───────────────────────────────────────────────────────── */
(function initMemoryBar() {
    const bar = document.getElementById('mem-bar');
    const pct = document.getElementById('mem-pct');
    if (!bar || !pct) return;

    const target = parseFloat(bar.style.getPropertyValue('--target-w') || '87%');
    let started = false;

    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting && !started) {
                started = true;
                let current = 0;
                const duration = 2000;
                const startTime = performance.now();

                function animate(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    current = eased * target;
                    bar.style.width = `${current}%`;
                    pct.textContent = `${Math.round(current)}%`;
                    if (progress < 1) requestAnimationFrame(animate);
                }

                requestAnimationFrame(animate);
            }
        },
        { threshold: 0.5 }
    );

    observer.observe(bar.closest('section') || bar);
})();


/* ─────────────────────────────────────────────────────────
   4. ACTIVE NAV LINK on Scroll
───────────────────────────────────────────────────────── */
(function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    navLinks.forEach((link) => {
                        link.style.color = '';
                        if (new URL(link.href, window.location.href).hash === `#${entry.target.id}`) {
                            link.style.color = '#ff572d';
                        }
                    });
                }
            });
        },
        { threshold: 0.4 }
    );

    sections.forEach((s) => observer.observe(s));
})();


/* ─────────────────────────────────────────────────────────
   5. GITHUB PAGES — Keep the public URL free of index.html
───────────────────────────────────────────────────────── */
(function initCleanHashNavigation() {
    const isPagesSite = window.location.pathname.includes('/portfolio');
    const basePath = isPagesSite ? '/portfolio/' : '/';

    if (window.location.pathname.endsWith('/index.html')) {
        window.history.replaceState({}, '', `${basePath}${window.location.hash}`);
    }

    document.querySelectorAll('a[href*="index.html#"], a[href^="#"]').forEach((link) => {
        const hash = new URL(link.href, window.location.href).hash;
        if (!hash) return;

        link.addEventListener('click', (event) => {
            event.preventDefault();
            window.history.pushState({}, '', `${basePath}${hash}`);
            document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
        });
    });
})();


/* ─────────────────────────────────────────────────────────
   6. CONTACT FORM — Real Laravel Mail submission
───────────────────────────────────────────────────────── */
(function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const csrfToken = document.querySelector('meta[name="csrf-token"]')?.content || '';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn     = document.getElementById('form-submit');
        const name    = document.getElementById('form-name').value.trim();
        const email   = document.getElementById('form-email').value.trim();
        const message = document.getElementById('form-message').value.trim();

        if (!name || !email || !message) {
            setBtn(btn, '// ALL_FIELDS_REQUIRED', '#f59e0b', false);
            setTimeout(() => resetBtn(btn), 3000);
            return;
        }

        setBtn(btn, '// TRANSMITTING...', '', true);

        try {
            const res = await fetch('/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept':       'application/json',
                    'X-CSRF-TOKEN': csrfToken,
                },
                body: JSON.stringify({ name, email, message }),
            });

            if (res.ok) {
                setBtn(btn, '// MESSAGE_SENT ✓', '#22c55e', false);
                form.reset();
                setTimeout(() => resetBtn(btn), 4000);
            } else {
                const data = await res.json().catch(() => ({}));
                const firstError = data?.errors
                    ? Object.values(data.errors)[0]?.[0]
                    : 'TRANSMISSION_FAILED';
                setBtn(btn, `// ${firstError.toUpperCase()}`, '#ef4444', false);
                setTimeout(() => resetBtn(btn), 4000);
            }
        } catch {
            setBtn(btn, '// CONNECTION_ERROR', '#ef4444', false);
            setTimeout(() => resetBtn(btn), 4000);
        }
    });

    function setBtn(btn, text, color, disabled) {
        btn.textContent = text;
        btn.disabled    = disabled;
        btn.style.opacity     = disabled ? '0.6' : '1';
        btn.style.color       = color || '';
        btn.style.borderColor = color || '';
    }

    function resetBtn(btn) {
        btn.textContent = 'TRANSMIT_MESSAGE //';
        btn.disabled    = false;
        btn.style.opacity     = '';
        btn.style.color       = '';
        btn.style.borderColor = '';
    }
})();



/* ─────────────────────────────────────────────────────────
   6. PARTICLE MORPHING HERO NAME
───────────────────────────────────────────────────────── */
(function initParticleName() {
    const stage = document.querySelector('.hero-editorial');
    const canvas = document.querySelector('.hero-particle-canvas');
    if (!stage || !canvas) return;

    const ctx = canvas.getContext('2d');
    const particles = [];
    let points = [];
    let morphStart = 0;
    let morphing = false;
    let introComplete = false;
    let introScheduled = false;
    let introTimer = null;
    let hasAmbientParticles = false;
    let width = 0;
    let height = 0;

    function randomInHero() {
        return {
            x: width * (0.01 + Math.random() * 0.98),
            y: height * (0.01 + Math.random() * 0.98),
        };
    }

    function buildPoints() {
        width = stage.clientWidth;
        height = stage.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const fontSize = Math.min(190, Math.max(70, width / 7.2));
        ctx.clearRect(0, 0, width, height);
        ctx.font = `600 ${fontSize}px Oswald, Arial Narrow, sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f3f1ed';
        ctx.fillText('HAZIM SHAH', width / 2, height / 2);

        const image = ctx.getImageData(0, 0, width * dpr, height * dpr);
        ctx.clearRect(0, 0, width, height);
        const stride = Math.max(4, Math.round(fontSize / 34));
        points = [];
        for (let y = 0; y < height; y += stride) {
            for (let x = 0; x < width; x += stride) {
                const alpha = image.data[((Math.floor(y * dpr) * canvas.width) + Math.floor(x * dpr)) * 4 + 3];
                if (alpha > 100) points.push({ x, y });
            }
        }

        particles.length = 0;
        points.forEach((point, index) => {
            const start = randomInHero();
            particles.push({ ...start, home: point, start, phase: Math.random() * Math.PI * 2, drift: 4 + Math.random() * 10, size: index % 11 === 0 ? 2.4 : 1.6, accent: index % 29 === 0, glow: index % 41 === 0, ambient: false, currentX: start.x, currentY: start.y });
        });
        const ambientCount = Math.max(28, Math.round(points.length * 0.1));
        for (let index = 0; index < ambientCount; index += 1) {
            const start = randomInHero();
            particles.push({ ...start, home: null, start, phase: Math.random() * Math.PI * 2, drift: 5 + Math.random() * 12, size: index % 7 === 0 ? 2 : 1.4, accent: index % 13 === 0, glow: false, ambient: true, currentX: start.x, currentY: start.y });
        }
        hasAmbientParticles = ambientCount > 0;
        introComplete = false;
        morphing = false;
        introScheduled = false;
        if (introTimer) window.clearTimeout(introTimer);
    }

    function draw(now) {
        if (!introComplete && !morphing && !introScheduled && particles.length) {
            introScheduled = true;
            introTimer = setTimeout(() => {
                particles.forEach((particle) => {
                    particle.start = { x: particle.currentX, y: particle.currentY };
                });
                morphStart = performance.now();
                morphing = true;
            }, 1800);
        }

        const elapsed = now - morphStart;
        const progress = Math.min(elapsed / 2400, 1);
        ctx.clearRect(0, 0, width, height);
        if (introComplete) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            particles.forEach((particle) => {
                if (!particle.glow || particle.ambient) return;
                const pulse = 0.78;
                ctx.globalAlpha = pulse;
                ctx.fillStyle = 'rgba(200, 107, 62, .95)';
                ctx.fillRect(particle.home.x - 1, particle.home.y - 1, particle.size + 2, particle.size + 2);
            });
            ctx.restore();
        }
        particles.forEach((particle) => {
            let x = particle.x;
            let y = particle.y;
            if (morphing && !particle.ambient) {
                const eased = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
                x = particle.start.x + (particle.home.x - particle.start.x) * eased;
                y = particle.start.y + (particle.home.y - particle.start.y) * eased;
            } else if (!introComplete || particle.ambient) {
                x = particle.x + Math.sin(now * .00045 + particle.phase) * particle.drift;
                y = particle.y + Math.cos(now * .00035 + particle.phase) * particle.drift;
                particle.currentX = x;
                particle.currentY = y;
            } else {
                x = particle.home.x;
                y = particle.home.y;
            }
            const movingAccent = introComplete && !particle.ambient && Math.sin(now * .0014 + particle.home.x * .018 + particle.home.y * .006) > 0.88;
            const isAccent = particle.accent || movingAccent;
            ctx.fillStyle = isAccent ? '#c86b3e' : '#7f8989';
            ctx.globalAlpha = isAccent ? 0.78 : (introComplete ? 0.58 : 0.36);
            ctx.fillRect(x, y, particle.size, particle.size);
        });
        ctx.globalAlpha = 1;
        if (morphing && progress >= 1) {
            morphing = false;
            introComplete = true;
            requestAnimationFrame(draw);
            return;
        }
        if (introComplete && !hasAmbientParticles) return;
        requestAnimationFrame(draw);
    }

    document.fonts.ready.then(buildPoints);
    new ResizeObserver(buildPoints).observe(stage);
    requestAnimationFrame(draw);
})();



/* ─────────────────────────────────────────────────────────
   7. PROJECT MODAL SYSTEM
───────────────────────────────────────────────────────── */
(function initProjectModal() {

    const modal      = document.getElementById('project-modal');
    const panel      = document.getElementById('modal-panel');
    const backdrop   = document.getElementById('modal-backdrop');
    const btnClose   = document.getElementById('modal-close');
    const elTitle    = document.getElementById('modal-title');
    const elYear     = document.getElementById('modal-year');
    const elRole     = document.getElementById('modal-role');
    const elDetails  = document.getElementById('modal-details');
    const elChall    = document.getElementById('modal-challenges');
    const elTags     = document.getElementById('modal-tags');
    const mainImg    = document.getElementById('gallery-main-img');
    const emptyMsg   = document.getElementById('gallery-empty');
    const thumbsWrap = document.getElementById('gallery-thumbs');
    const btnPrev    = document.getElementById('gallery-prev');
    const btnNext    = document.getElementById('gallery-next');
    const counter    = document.getElementById('gallery-counter');

    const btnLive    = document.getElementById('modal-live-btn');
    const elRestrict = document.getElementById('modal-restricted');

    if (!modal) return;

    const projects = window.PORTFOLIO_PROJECTS || [];
    let currentGallery = [];
    let currentIdx     = 0;

    /* ── Open Modal ─────────────────────────────── */
    function openModal(projectId) {
        const project = projects.find((p) => p.id === projectId);
        if (!project) return;

        // Populate text fields
        elTitle.textContent   = project.title   || '';
        elYear.textContent    = project.year    || '';
        elRole.textContent    = project.role    || '—';
        elDetails.textContent = project.details || project.description || '';
        elChall.textContent   = project.challenges || '—';

        // Tech tags
        elTags.innerHTML = (project.tags || [])
            .map((t) => `<span class="inline-flex items-center gap-1 px-2.5 py-1 border border-zinc-800 text-zinc-400 text-[10px] tracking-widest uppercase">${t}</span>`)
            .join('');

        // Live link — show button if a real URL is set (not null, not placeholder)
        const liveUrl = project.live;
        const isRealUrl = liveUrl && !liveUrl.includes('YOUR_LIVE_URL_HERE');

        if (isRealUrl) {
            btnLive.href = liveUrl;
            btnLive.classList.remove('hidden');
            elRestrict.classList.add('hidden');
        } else {
            btnLive.href = '#';
            btnLive.classList.add('hidden');
            elRestrict.classList.remove('hidden');
        }

        // Gallery
        currentGallery = project.gallery || [];
        currentIdx     = 0;
        renderGallery();

        // Show modal
        modal.style.removeProperty('display');
        document.body.classList.add('modal-active');
        requestAnimationFrame(() => {
            requestAnimationFrame(() => modal.classList.add('modal-open'));
        });

        // Focus management
        btnClose.focus();
    }

    /* ── Close Modal ────────────────────────────── */
    function closeModal() {
        modal.classList.remove('modal-open');
        document.body.classList.remove('modal-active');
        modal.style.display = 'none';
    }

    /* ── Render Gallery ─────────────────────────── */
    function renderGallery() {
        thumbsWrap.innerHTML = '';

        if (currentGallery.length === 0) {
            mainImg.classList.add('hidden');
            emptyMsg.classList.remove('hidden');
            thumbsWrap.classList.add('hidden');
            btnPrev.classList.add('hidden');
            btnNext.classList.add('hidden');
            counter.classList.add('hidden');
            return;
        }

        emptyMsg.classList.add('hidden');
        mainImg.classList.remove('hidden');
        thumbsWrap.classList.remove('hidden');
        counter.classList.remove('hidden');

        // Build thumbnails
        currentGallery.forEach((src, i) => {
            const img = document.createElement('img');
            img.src       = src;
            img.alt       = `Screenshot ${i + 1}`;
            img.className = `gallery-thumb${i === currentIdx ? ' active' : ''}`;
            img.addEventListener('click', () => goTo(i));
            thumbsWrap.appendChild(img);
        });

        // Show/hide nav arrows
        if (currentGallery.length > 1) {
            btnPrev.classList.remove('hidden');
            btnNext.classList.remove('hidden');
        } else {
            btnPrev.classList.add('hidden');
            btnNext.classList.add('hidden');
        }

        goTo(currentIdx, false);
    }

    /* ── Navigate Gallery ───────────────────────── */
    function goTo(idx, animate = true) {
        currentIdx = (idx + currentGallery.length) % currentGallery.length;

        // Update main image
        if (animate) {
            mainImg.style.opacity = '0';
            setTimeout(() => {
                mainImg.src = currentGallery[currentIdx];
                mainImg.style.opacity = '1';
            }, 150);
        } else {
            mainImg.src = currentGallery[currentIdx];
        }

        mainImg.style.transition = 'opacity 0.15s ease';

        // Update counter
        counter.textContent = `${currentIdx + 1} / ${currentGallery.length}`;

        // Update active thumb
        thumbsWrap.querySelectorAll('.gallery-thumb').forEach((t, i) => {
            t.classList.toggle('active', i === currentIdx);
        });
    }

    /* ── Event Listeners ────────────────────────── */

    // Card clicks
    document.querySelectorAll('[data-modal]').forEach((card) => {
        card.addEventListener('click', () => openModal(card.dataset.modal));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openModal(card.dataset.modal);
            }
        });
    });

    // Close button
    btnClose.addEventListener('click', closeModal);

    // Backdrop click
    backdrop.addEventListener('click', closeModal);

    // Arrow buttons
    btnPrev.addEventListener('click', () => goTo(currentIdx - 1));
    btnNext.addEventListener('click', () => goTo(currentIdx + 1));

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('modal-open')) return;

        if (e.key === 'Escape')      closeModal();
        if (e.key === 'ArrowLeft')   goTo(currentIdx - 1);
        if (e.key === 'ArrowRight')  goTo(currentIdx + 1);
    });

    // Swipe support (touch)
    let touchStartX = 0;
    panel.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    panel.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) goTo(currentIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });

})();
