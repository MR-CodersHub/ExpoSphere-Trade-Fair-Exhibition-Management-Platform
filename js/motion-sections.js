/* ==========================================================================
   ExpoSphere — Framer Motion (Motion v11) Global Section & Choreography Engine
   ========================================================================== */

(() => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const markRevealsVisible = (root) => {
    const scope = root || document;
    scope.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
  };

  if (prefersReduced) {
    document.addEventListener('DOMContentLoaded', () => markRevealsVisible(document));
    return;
  }

  const M = window.Motion || {};
  const hasMotion = typeof M.animate === 'function' && typeof M.inView === 'function';
  document.documentElement.classList.add('expo-motion-active');

  // Smooth spring/easing curve matching ExpoSphere editorial pacing
  const EXPO_EASE = [0.22, 1, 0.36, 1];

  const runAnimate = (targets, keyframes, options = {}) => {
    const list = targets instanceof Element ? [targets] : Array.from(targets || []);
    if (!list.length) return;

    if (hasMotion) {
      const anim = M.animate(list, keyframes, {
        duration: options.duration ?? 0.65,
        delay: options.delay ?? 0,
        easing: options.easing ?? EXPO_EASE
      });
      if (options.clearTransform && anim?.finished) {
        anim.finished.then(() => {
          list.forEach((el) => {
            el.style.transform = '';
          });
        }).catch(() => {});
      }
      return anim;
    }

    // Native Web Animations API fallback (works offline / file:// / CDN-blocked)
    const baseDelayMs = typeof options.delay === 'number' ? options.delay * 1000 : 0;
    const durationMs = (options.duration ?? 0.65) * 1000;
    list.forEach((el, idx) => {
      const delayMs = typeof options.staggerStep === 'number' ? baseDelayMs + idx * options.staggerStep * 1000 : baseDelayMs;
      const from = {};
      const to = {};
      if (keyframes.opacity) {
        from.opacity = keyframes.opacity[0];
        to.opacity = keyframes.opacity[keyframes.opacity.length - 1];
      }
      const fromT = [];
      const toT = [];
      if (keyframes.y) {
        fromT.push(`translateY(${keyframes.y[0]}px)`);
        toT.push(`translateY(${keyframes.y[keyframes.y.length - 1]}px)`);
      }
      if (keyframes.x) {
        fromT.push(`translateX(${keyframes.x[0]}px)`);
        toT.push(`translateX(${keyframes.x[keyframes.x.length - 1]}px)`);
      }
      if (keyframes.scale) {
        fromT.push(`scale(${keyframes.scale[0]})`);
        toT.push(`scale(${keyframes.scale[keyframes.scale.length - 1]})`);
      }
      if (fromT.length) {
        from.transform = fromT.join(' ');
        to.transform = toT.join(' ');
      }
      if (typeof el.animate === 'function') {
        el.style.opacity = String(from.opacity ?? 1);
        const anim = el.animate([from, to], {
          duration: durationMs,
          delay: delayMs,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards'
        });
        anim.finished.then(() => {
          el.style.opacity = '';
          if (options.clearTransform) el.style.transform = '';
          try { anim.cancel(); } catch (_) {}
        }).catch(() => {
          el.style.opacity = '';
        });
      }
    });
  };

  const staggerFn = (step, start = 0) =>
    hasMotion && typeof M.stagger === 'function' ? M.stagger(step, { start }) : start;

  const observeOnce = (el, cb) => {
    if (!el || el.dataset.motionDone === '1') return;
    if (hasMotion) {
      const stop = M.inView(
        el,
        () => {
          if (el.dataset.motionDone === '1') return;
          el.dataset.motionDone = '1';
          cb(el);
          if (typeof stop === 'function') stop();
        },
        { amount: 0.08 }
      );
      return;
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              el.dataset.motionDone = '1';
              cb(el);
              obs.unobserve(el);
            }
          });
        },
        { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
      );
      io.observe(el);
    } else {
      el.dataset.motionDone = '1';
      cb(el);
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Reveal any .reveal elements inside headers immediately with Motion
    document.querySelectorAll('header .reveal').forEach((el) => {
      el.classList.add('visible');
    });

    // 1. Top Spring-Tracked Scroll Progress Hairline
    let bar = document.getElementById('expoMotionProgress');
    if (!bar && document.body) {
      bar = document.createElement('div');
      bar.id = 'expoMotionProgress';
      bar.setAttribute('aria-hidden', 'true');
      document.body.prepend(bar);
    }
    if (bar) {
      if (hasMotion && typeof M.scroll === 'function') {
        M.scroll((progress) => {
          bar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
        });
      } else {
        const updateBar = () => {
          const h = document.documentElement.scrollHeight - window.innerHeight;
          const pct = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
          bar.style.transform = `scaleX(${pct})`;
        };
        window.addEventListener('scroll', updateBar, { passive: true });
        updateBar();
      }
    }

    // 2. Hero Entrance Stagger (<header> on site pages + .auth-split-shell on login/register)
    const heroTargets = document.querySelectorAll(
      'header .hero-eyebrow, header h1, header .hero-subtitle, header .hero-ctas, header .hero-strip-item, header .gallery-triptych-panel, header .contact-hero-corner, .auth-card-inner > form, .auth-card-inner > .d-grid, .auth-card-inner > h1'
    );
    if (heroTargets.length) {
      runAnimate(
        heroTargets,
        { opacity: [0, 1], y: [18, 0] },
        {
          duration: 0.68,
          delay: staggerFn(0.065, 0.05),
          staggerStep: 0.065,
          clearTransform: true
        }
      );
    }

    // Note: Keep opacity-only on elements that already use CSS transform animations
    const opacityOnlyCards = (root) =>
      root.querySelectorAll('.team-wave-card, .sp-bento-tile, .moment-deck-card');

    // 3. Animate Every <section> Across All Pages
    const sections = document.querySelectorAll('section');
    sections.forEach((sec) => {
      // Skip hidden modal content or nested auth panel already handled above
      if (sec.closest('.modal')) return;

      observeOnce(sec, (target) => {
        markRevealsVisible(target);

        // Overall section subtle settle (avoid shifting transform if section holds fixed/sticky elements)
        const hasSticky = !!target.querySelector('[class*="sticky-top"]');
        if (!hasSticky) {
          runAnimate(
            target,
            { opacity: [0.35, 1], y: [14, 0] },
            { duration: 0.52, clearTransform: true }
          );
        } else {
          runAnimate(target, { opacity: [0.35, 1] }, { duration: 0.45 });
        }

        // Headers & copy blocks inside section
        const headers = Array.from(
          target.querySelectorAll('.eyebrow-label, .section-title, .display-4, .display-5, .display-6, .section-lead')
        ).slice(0, 6);
        if (headers.length) {
          runAnimate(
            headers,
            { opacity: [0, 1], y: [18, 0] },
            { duration: 0.6, delay: staggerFn(0.05, 0.04), staggerStep: 0.05, clearTransform: true }
          );
        }

        // Split-color editorial wings
        const splitLeft = target.querySelector('.split-left');
        const splitRight = target.querySelector('.split-right');
        const splitCenter = target.querySelector('.split-center-visual');
        if (splitLeft) runAnimate(splitLeft, { opacity: [0, 1], x: [-20, 0] }, { duration: 0.65, clearTransform: true });
        if (splitRight) runAnimate(splitRight, { opacity: [0, 1], x: [20, 0] }, { duration: 0.65, delay: 0.08, clearTransform: true });
        if (splitCenter) runAnimate(splitCenter, { opacity: [0, 1] }, { duration: 0.75, delay: 0.14 });

        // Cards, tiles, rows, steps, accordions inside section
        const rawItems = Array.from(
          target.querySelectorAll(
            '.row > [class*="col-"], .expo-spheres-row > .expo-sphere-item, .gallery-mosaic > .mosaic-item, .industry-tile, .blueprint-booth-grid > .bp-booth, .accordion-item, .why-exhibit-row, .timeline-item, .legal-card, .reg-step-panel'
          )
        ).filter((el) => {
          // Avoid double-animating a column if its children already carry continuous CSS transforms
          if (el.classList.contains('team-wave-card')) return false;
          // Avoid animating deeply nested form cols separately inside huge forms; animate up to 14 direct visual units
          return true;
        });

        const items = rawItems.slice(0, 14);
        if (items.length) {
          runAnimate(
            items,
            { opacity: [0, 1], y: [22, 0], scale: [0.975, 1] },
            {
              duration: 0.62,
              delay: staggerFn(0.055, 0.08),
              staggerStep: 0.055,
              clearTransform: true
            }
          );
        }

        // CSS-transform-animated cards get fade-only entrance so CSS keyframes keep running cleanly
        const fadeOnly = Array.from(opacityOnlyCards(target));
        if (fadeOnly.length) {
          runAnimate(
            fadeOnly,
            { opacity: [0, 1] },
            { duration: 0.65, delay: staggerFn(0.07, 0.08), staggerStep: 0.07 }
          );
        }
      });
    });

    // 4. Footer Entrance
    const footer = document.querySelector('footer#footer');
    if (footer) {
      observeOnce(footer, (target) => {
        markRevealsVisible(target);
        const cols = target.querySelectorAll('.row > [class*="col-"]');
        if (cols.length) {
          runAnimate(
            cols,
            { opacity: [0, 1], y: [18, 0] },
            { duration: 0.6, delay: staggerFn(0.07, 0.04), staggerStep: 0.07, clearTransform: true }
          );
        }
      });
    }
  });
})();
