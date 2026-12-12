import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const media = gsap.matchMedia();

media.add('(prefers-reduced-motion: no-preference)', () => {
  const terrace = document.querySelector('.guide-banaue');
  const coast = document.querySelector('.guide-siquijor');
  const frame = document.querySelector('.aperture');
  const start = terrace ? 'inset(24% 0 8% 0)' : coast ? 'inset(0 22% 0 0 round 22% 0 0 0)' : 'inset(12% 0 16% 0)';
  const entrance = gsap.timeline({ defaults: { ease: 'power3.out' } });
  entrance.fromTo(frame, { clipPath: start }, { clipPath: 'inset(0% 0% 0% 0% round 0%)', duration: .82, clearProps: 'clipPath' })
    .from('h1', { x: coast ? -22 : 0, y: terrace ? 26 : 12, rotation: coast ? -1.5 : 0, duration: .6, clearProps: 'transform' }, 0);
  const italic = document.querySelector('h1 em');
  if (italic) entrance.from(italic, { x: 18, skewX: -5, duration: .58, clearProps: 'transform' }, .1);
  document.querySelectorAll('.chapters section').forEach(section => {
    gsap.from(section.querySelector('h2'), {
      x: coast ? -18 : 0, y: terrace ? 22 : 12, duration: .48, clearProps: 'transform',
      scrollTrigger: { trigger: section, start: 'top 88%', once: true },
    });
  });
});

media.add('(min-width: 760px) and (prefers-reduced-motion: no-preference)', () => {
  const frame = document.querySelector('.aperture');
  if (frame) gsap.fromTo(frame.querySelector('img'), { yPercent: -2, scale: 1.06 }, {
    yPercent: 2, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true },
  });

  const row = document.querySelector<HTMLElement>('.destination-grid');
  const controls = document.querySelector<HTMLElement>('.rail-controls');
  if (!row || !controls) return;
  row.classList.add('explore-row');
  controls.hidden = false;
  const [previous, next] = Array.from(controls.querySelectorAll('button'));
  const events = new AbortController();
  const options = { signal: events.signal };
  function sync() {
    previous.setAttribute('aria-disabled', String(row!.scrollLeft < 2));
    next.setAttribute('aria-disabled', String(row!.scrollLeft >= row!.scrollWidth - row!.clientWidth - 2));
  }
  for (const [button, direction] of [[previous, -1], [next, 1]] as const) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-disabled') === 'true') return;
      const cards = row.children;
      const step = cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
      row.scrollBy({ left: step * direction, behavior: 'smooth' });
    }, options);
  }
  row.addEventListener('scroll', sync, options);
  const resize = new ResizeObserver(sync);
  resize.observe(row);
  sync();
  return () => {
    events.abort();
    resize.disconnect();
    controls.hidden = true;
    row.classList.remove('explore-row');
    row.scrollLeft = 0;
  };
});
