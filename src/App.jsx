import './App.css';
import HeroSection from './components/HeroSection';

/* Soft palm frond used as a blurred sunlight shadow overlay (decorative). */
function PalmFrond({ className }) {
  return (
    <div className={`palmShadow ${className}`} aria-hidden="true">
      <svg className="frondSvg" viewBox="0 0 230 210" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M30 190 L190 30 M30 190 L21.4 174.2 M30 190 L45.8 198.6 M50 170 L35.6 143.6 M50 170 L76.4 184.4 M70 150 L49.8 113 M70 150 L107 170.2 M90 130 L65 84.2 M90 130 L135.8 155 M110 110 L83.1 60.7 M110 110 L159.3 136.9 M130 90 L105 44.2 M130 90 L175.8 115 M150 70 L129.8 33 M150 70 L187 90.2 M170 50 L155.6 23.6 M170 50 L196.4 64.4 M190 30 L181.4 14.2 M190 30 L205.8 38.6"
          stroke="currentColor"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function App() {
  return (
    <div className="pageShell">
      {/* Decorative atmosphere — soft sunlight + palm leaf shadows */}
      <div className="pageGlow" aria-hidden="true" />
      <PalmFrond className="palmShadow--right" />
      <PalmFrond className="palmShadow--left" />

      <HeroSection />
    </div>
  );
}
