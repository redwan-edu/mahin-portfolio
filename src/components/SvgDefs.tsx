/** Shared SVG symbols and blur filters used by several sections. */
export default function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <symbol id="spk" viewBox="0 0 100 100">
          <path d="M50 0C53 35 65 47 100 50C65 53 53 65 50 100C47 65 35 53 0 50C35 47 47 35 50 0Z" />
        </symbol>
        <filter id="bl1" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="80" /></filter>
        <filter id="bl2" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="30" /></filter>
        <filter id="bl3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="9" /></filter>
      </defs>
    </svg>
  );
}
