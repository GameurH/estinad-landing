/** The ESTINAD E mark, drawn from the official geometry in the current text colour. */
export function Mark({ className = "size-6", title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="currentColor" role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M12 11H18V29H43V35H18V53H12Z" />
      <path d="M21 4H52V21H30V15H46V10H27V26H21Z" />
      <path d="M21 38H27V54H46V49H30V43H52V60H21Z" />
    </svg>
  );
}
