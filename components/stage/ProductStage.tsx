/** A real app capture shown on a staged frame: corner light, optional depth cards, grain and a soft fade. */
export function ProductStage({
  children,
  depth = false,
  fade = false,
  light = true,
  className = "",
}: {
  children: React.ReactNode;
  depth?: boolean;
  fade?: boolean;
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={`ps-root relative ${className}`}>
      {light ? <span aria-hidden="true" className="ps-light" /> : null}
      {depth ? (
        <>
          <span aria-hidden="true" className="ps-depth ps-depth-3" />
          <span aria-hidden="true" className="ps-depth ps-depth-2" />
          <span aria-hidden="true" className="ps-depth ps-depth-1" />
        </>
      ) : null}
      <div className="ps-frame relative">
        <div className="ps-panel relative overflow-hidden">{children}</div>
        <span aria-hidden="true" className="ps-shine ps-shine-frame" />
        <span aria-hidden="true" className="ps-shine ps-shine-panel" />
        <span aria-hidden="true" className="ps-grain" />
      </div>
      {fade ? <span aria-hidden="true" className="ps-fade" /> : null}
    </div>
  );
}
