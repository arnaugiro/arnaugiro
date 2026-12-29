export default function Email({ className = "" }: { className?: string }) {
  return (
    <a className={`email ${className}`} href="mailto:hey@arnaugiro.com" aria-label="hey@arnaugiro.com">
      <span className="h">h</span>
      <span className="e">e</span>
      <span className="y">y</span>@arnaugiro.com
    </a>
  );
}
