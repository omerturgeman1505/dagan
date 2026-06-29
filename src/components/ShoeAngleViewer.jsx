import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import HologramPedestal from './HologramPedestal';
import useDragAngle from '../hooks/useDragAngle';

/**
 * Angle metadata. Order is exactly: front -> side -> back -> top.
 * scale / offsetY allow subtle per-angle centering without distorting the image.
 */
const ANGLES = [
  { id: 'front', src: '/shoe_views/viewFront.png', label: 'קדמי', alt: 'מבט קדמי על הסניקר', scale: 1.0, offsetY: 0 },
  { id: 'side', src: '/shoe_views/viewSide.png', label: 'צד', alt: 'מבט צד של הסניקר', scale: 1.06, offsetY: 0 },
  { id: 'back', src: '/shoe_views/viewBack.png', label: 'אחורי', alt: 'מבט אחורי של הסניקר', scale: 1.0, offsetY: 0 },
  { id: 'top', src: '/shoe_views/viewTop.png', label: 'על', alt: 'מבט על של הסניקר', scale: 0.92, offsetY: -6 },
];

const AUTO_MS = 3000; // auto-cycle every 3s
const RESUME_MS = 4000; // resume ~4s after the last interaction

const ShoeAngleViewer = forwardRef(function ShoeAngleViewer(_props, ref) {
  const [index, setIndex] = useState(0);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'error'
  const [autoEnabled, setAutoEnabled] = useState(true); // user intent (secondary CTA)
  const [paused, setPaused] = useState(false); // transient pause (hover / drag / click)

  const resumeTimer = useRef(null);

  const running = status === 'ready' && autoEnabled && !paused;

  /* ---------- preload all images before revealing the viewer ---------- */
  useEffect(() => {
    let alive = true;
    let loaded = 0;
    let failed = false;

    ANGLES.forEach((angle) => {
      const img = new Image();
      img.onload = () => {
        if (!alive || failed) return;
        loaded += 1;
        if (loaded === ANGLES.length) setStatus('ready');
      };
      img.onerror = () => {
        if (!alive) return;
        failed = true;
        console.warn(
          '[SUN68] Missing product image(s). Expected files:\n' +
            ANGLES.map((a) => `  public${a.src}`).join('\n')
        );
        setStatus('error');
      };
      img.src = angle.src;
    });

    return () => {
      alive = false;
    };
  }, []);

  /* ---------- navigation ---------- */
  const step = useCallback((dir) => {
    setIndex((i) => (i + dir + ANGLES.length) % ANGLES.length);
  }, []);
  const next = useCallback(() => step(1), [step]);
  const prev = useCallback(() => step(-1), [step]);

  /* ---------- pause / resume helpers ---------- */
  const pause = useCallback(() => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
  }, []);

  const scheduleResume = useCallback((ms = RESUME_MS) => {
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), ms);
  }, []);

  // run any user-driven nav then schedule auto-resume
  const userAction = useCallback(
    (fn) => {
      pause();
      fn();
      scheduleResume();
    },
    [pause, scheduleResume]
  );

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  /* ---------- auto cycling ---------- */
  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % ANGLES.length), AUTO_MS);
    return () => clearInterval(id);
  }, [running]);

  /* ---------- keyboard ---------- */
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') userAction(prev);
      else if (e.key === 'ArrowRight') userAction(next);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [userAction, prev, next]);

  /* ---------- drag / swipe ---------- */
  const drag = useDragAngle({
    threshold: 60,
    onForward: next,
    onBackward: prev,
    onStart: pause,
    onEnd: () => scheduleResume(),
  });

  /* ---------- imperative API for the hero CTA ---------- */
  useImperativeHandle(
    ref,
    () => ({
      toggleSpin: () => setAutoEnabled((v) => !v),
      next: () => userAction(next),
      prev: () => userAction(prev),
    }),
    [userAction, next, prev]
  );

  const dragProps = status === 'ready' ? drag : {};

  return (
    <div className="viewerShell">
      <div
        className="viewerStage"
        role="group"
        aria-roledescription="צופה זוויות מוצר"
        aria-label="סניקר SUN68 — תצוגת זוויות"
        tabIndex={0}
        onMouseEnter={pause}
        onMouseLeave={() => scheduleResume()}
        {...dragProps}
      >
        {/* 1. background atmosphere */}
        <div className="viewerAtmosphere" aria-hidden="true" />

        {/* 2-4. pedestal + glow ring + beam + ambient glow */}
        <HologramPedestal />

        {status === 'ready' && (
          <>
            {/* 5. floating shadow between shoe and pedestal */}
            <div className="floatingShadow" aria-hidden="true" />

            {/* 6. floating shoe layer */}
            <div className="floatingProduct">
              <div className="floatingImage">
                {ANGLES.map((a, i) => (
                  <img
                    key={a.id}
                    src={a.src}
                    alt={a.alt}
                    className={`shoeImg${i === index ? ' shoeImg--active' : ''}`}
                    style={{ transform: `scale(${a.scale}) translateY(${a.offsetY}px)` }}
                    draggable={false}
                  />
                ))}
              </div>
            </div>

            {/* 7. UI controls — prev / next arrows */}
            <button
              type="button"
              className="navArrow navArrow--prev"
              onClick={() => userAction(prev)}
              aria-label="זווית קודמת"
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              className="navArrow navArrow--next"
              onClick={() => userAction(next)}
              aria-label="זווית הבאה"
            >
              <span aria-hidden="true">›</span>
            </button>
          </>
        )}

        {/* loading placeholder */}
        {status === 'loading' && (
          <div className="loadingState" role="status" aria-live="polite">
            <span className="loadingSpinner" aria-hidden="true" />
            <span className="loadingText">טוען את החוויה…</span>
          </div>
        )}

        {/* fallback when images are missing */}
        {status === 'error' && (
          <div className="fallbackState" role="alert">
            יש להוסיף את תמונות הנעל לתיקייה public/shoe_views כדי להציג את הוויזואל
          </div>
        )}
      </div>

      {/* angle controls (pills) */}
      {status === 'ready' && (
        <div className="angleControls" role="tablist" aria-label="בחירת זווית">
          {ANGLES.map((a, i) => (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`angleButton${i === index ? ' angleButtonActive' : ''}`}
              onClick={() => userAction(() => setIndex(i))}
            >
              {a.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});

export default ShoeAngleViewer;
