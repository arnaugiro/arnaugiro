/** The small pixel arcade machine that opens the mini games. */
export default function Arcade() {
  return (
    <svg className="cab" viewBox="0 0 16 20" shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d="M2 0h12v1h-12zM2 1h1v1h-1zM13 1h1v1h-1zM2 2h1v1h-1zM4 2h2v1h-2zM7 2h2v1h-2zM10 2h2v1h-2zM13 2h1v1h-1zM2 3h1v1h-1zM13 3h1v1h-1zM1 4h14v1h-14zM1 5h2v1h-2zM13 5h2v1h-2zM1 6h2v1h-2zM13 6h2v1h-2zM1 7h2v1h-2zM13 7h2v1h-2zM1 8h2v1h-2zM13 8h2v1h-2zM1 9h2v1h-2zM13 9h2v1h-2zM1 10h2v1h-2zM13 10h2v1h-2zM1 11h14v1h-14zM0 12h16v1h-16zM0 13h1v1h-1zM15 13h1v1h-1zM0 14h16v1h-16zM1 15h14v1h-14zM1 16h5v1h-5zM10 16h5v1h-5zM1 17h5v1h-5zM7 17h2v1h-2zM10 17h5v1h-5zM1 18h14v1h-14zM1 19h14v1h-14z"/>
      <path className="scr" d="M3 5h10v6h-10z"/>
      <path className="bl" fill="currentColor" d="M7 9h2v2h-2z"/>
      <g className="joy">
      <path fill="currentColor" d="M3 11h2v2h-2zM3.5 13h1v1h-1z"/>
      </g>
      <path className="b1" fill="currentColor" d="M9 13h2v1h-2z"/>
      <path className="b2" fill="currentColor" d="M12 13h2v1h-2z"/>
    </svg>
  );
}
