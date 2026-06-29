/**
 * HologramPedestal
 * Purely presentational. Builds the luxury hologram display entirely with CSS:
 * ambient glow, travertine pedestal, glowing ring, and a soft champagne beam
 * with very subtle scan lines. No canvas / WebGL. Holds no viewer logic.
 */
export default function HologramPedestal() {
  return (
    <div className="pedestalWrap" aria-hidden="true">
      {/* soft glow pooling around the base */}
      <div className="ambientGlow" />

      {/* transparent beam rising toward the product */}
      <div className="hologramBeam">
        <div className="beamScan" />
      </div>

      {/* travertine stone pedestal + glowing ring */}
      <div className="pedestalBase">
        <div className="pedestalRing" />
        <div className="pedestalTop" />
      </div>
    </div>
  );
}
