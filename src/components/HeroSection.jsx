import { useRef } from 'react';
import ShoeAngleViewer from './ShoeAngleViewer';

/**
 * HeroSection
 * Owns the overall two-column layout (text left, viewer right on desktop).
 * Holds a ref to the viewer so the secondary CTA can toggle angle rotation.
 */
export default function HeroSection() {
  const viewerRef = useRef(null);

  const handleRotate = () => viewerRef.current?.toggleSpin();

  return (
    <section className="heroSection" aria-label="SUN68 — סניקר תל אביבי">
      <div className="heroInner">
        {/* ---- Left: editorial text ---- */}
        <div className="heroText" dir="rtl">
          <span className="brandLabel">SUN&nbsp;68</span>

          <h1 className="heroTitle">סניקר תל אביבי</h1>

          <p className="heroSubtitle">
            נוח כדי לזוז, קליל כדי להרגיש חופש
          </p>

          <p className="heroSupport">
            עיצוב קיצי. נוחות יומיומית. נראות נקייה.
          </p>

          <div className="heroActions">
            <a href="#collection" className="primaryButton">
              לצפייה בקולקציה
            </a>
            <button
              type="button"
              className="secondaryButton"
              onClick={handleRotate}
            >
              סיבוב זוויות
            </button>
          </div>
        </div>

        {/* ---- Right: hologram product viewer ---- */}
        <ShoeAngleViewer ref={viewerRef} />
      </div>
    </section>
  );
}
