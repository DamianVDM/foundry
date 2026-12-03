export interface CarouselOptions {
  /** Selector for the slide elements. */
  slides: string;
  /** Selector for the indicator buttons (one per slide). */
  indicators: string;
  /** Optional selectors for previous/next buttons. */
  prev?: string;
  next?: string;
  /** Milliseconds between automatic slide changes. */
  interval: number;
  /** Where to look for the elements. Defaults to the document. */
  root?: ParentNode;
}

/** Auto-advancing carousel: toggles `.active` on slides and indicators. */
export function initCarousel({ slides, indicators, prev, next, interval, root = document }: CarouselOptions): void {
  const slideEls = root.querySelectorAll<HTMLElement>(slides);
  const indicatorEls = root.querySelectorAll<HTMLElement>(indicators);
  if (slideEls.length === 0 || indicatorEls.length === 0) return;

  let current = 0;
  let timer: number;

  const show = (index: number) => {
    slideEls[current].classList.remove('active');
    indicatorEls[current].classList.remove('active');
    current = (index + slideEls.length) % slideEls.length;
    slideEls[current].classList.add('active');
    indicatorEls[current].classList.add('active');
  };

  const start = () => {
    timer = window.setInterval(() => show(current + 1), interval);
  };

  const go = (index: number) => {
    show(index);
    clearInterval(timer);
    start();
  };

  indicatorEls.forEach((el, i) => el.addEventListener('click', () => go(i)));
  if (prev) root.querySelector(prev)?.addEventListener('click', () => go(current - 1));
  if (next) root.querySelector(next)?.addEventListener('click', () => go(current + 1));

  start();
}
