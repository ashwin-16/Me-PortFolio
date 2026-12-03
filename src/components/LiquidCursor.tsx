import { useEffect, useRef, useState } from 'react';

export function LiquidCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [label, setLabel] = useState<string>('Explore ✦');
  const [isAction, setIsAction] = useState(false);
  const [isInput, setIsInput] = useState(false);

  const labelRef = useRef(label);
  const actionRef = useRef(isAction);
  const inputRef = useRef(isInput);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('has-liquid-cursor');

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { x: target.x, y: target.y };
    const follower = { x: target.x, y: target.y };

    let rafId = 0;

    const resolveCursorContext = (el: HTMLElement | null) => {
      if (!el) return;

      const tag = el.tagName;
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
      if (inInput !== inputRef.current) {
        inputRef.current = inInput;
        setIsInput(inInput);
      }

      const customTarget = el.closest<HTMLElement>('[data-cursor]');
      const interactive = el.closest<HTMLElement>('a, button, [role="button"]');

      let nextLabel = 'Explore ✦';
      let nextAction = false;

      if (inInput) {
        nextLabel = 'Type';
        nextAction = false;
      } else if (customTarget?.dataset.cursor) {
        nextLabel = customTarget.dataset.cursor;
        nextAction = Boolean(interactive || customTarget.dataset.cursorActive === 'true');
      } else if (interactive) {
        nextLabel = interactive.getAttribute('href')?.startsWith('http') ? 'Open ↗' : 'Select';
        nextAction = true;
      }

      if (nextLabel !== labelRef.current) {
        labelRef.current = nextLabel;
        setLabel(nextLabel);
      }
      if (nextAction !== actionRef.current) {
        actionRef.current = nextAction;
        setIsAction(nextAction);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);
      resolveCursorContext(e.target as HTMLElement | null);
    };

    const onMouseDown = () => setPressed(true);
    const onMouseUp = () => setPressed(false);
    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    const tick = () => {
      dot.x += (target.x - dot.x) * 0.42;
      dot.y += (target.y - dot.y) * 0.42;

      follower.x += (target.x - follower.x) * 0.14;
      follower.y += (target.y - follower.y) * 0.14;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0)`;
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('has-liquid-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Core Precision Pointer Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`rounded-full transition-all duration-150 ${
            isInput
              ? 'h-5 w-0.5 rounded-full bg-indigo-500'
              : pressed
                ? 'h-2.5 w-2.5 scale-75 bg-indigo-500 shadow-[0_0_16px_rgba(99,102,241,0.85)]'
                : isAction
                  ? 'h-3 w-3 bg-indigo-500 shadow-[0_0_18px_rgba(99,102,241,0.75)] dark:bg-indigo-400'
                  : 'h-2.5 w-2.5 bg-zinc-900 shadow-[0_0_12px_rgba(99,102,241,0.45)] dark:bg-white'
          }`}
        />
      </div>

      {/* Trailing Liquid Glass Ring + Follow Text Pill */}
      <div
        ref={followerRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        {/* Soft Liquid Halo centered around trailing point */}
        <div
          className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-300 ${
            isInput
              ? 'h-0 w-0 opacity-0 border-transparent'
              : pressed
                ? 'h-8 w-8 border-indigo-500/50 bg-indigo-500/15 backdrop-blur-sm'
                : isAction
                  ? 'h-12 w-12 border-indigo-400/50 bg-indigo-500/12 shadow-[0_0_28px_rgba(99,102,241,0.28)] backdrop-blur-[3px]'
                  : 'h-9 w-9 border-white/65 bg-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),0_4px_18px_rgba(15,23,42,0.08)] backdrop-blur-[2px] dark:border-white/25 dark:bg-white/6'
          }`}
        />

        {/* Smooth Follow Text Liquid Pill */}
        {!isInput && (
          <div
            className={`ml-5 -mt-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wide transition-all duration-200 ${
              isAction
                ? 'border border-indigo-400/45 bg-indigo-600/90 text-white shadow-[0_8px_24px_rgba(79,70,229,0.35)] backdrop-blur-xl'
                : 'border border-white/75 bg-white/70 text-zinc-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_20px_rgba(15,23,42,0.08)] backdrop-blur-xl dark:border-white/15 dark:bg-zinc-900/75 dark:text-zinc-100'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAction ? 'bg-white animate-pulse' : 'bg-indigo-500 dark:bg-indigo-400'
              }`}
            />
            <span>{label}</span>
          </div>
        )}
      </div>
    </div>
  );
}
