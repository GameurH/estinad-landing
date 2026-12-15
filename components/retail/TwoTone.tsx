/** Section heading with a bold first sentence and a quieter second one. */
export function TwoTone({ id, strong, rest, className = "" }: { id: string; strong: string; rest?: string; className?: string }) {
  return (
    <h2 id={id} className={`t-split max-w-3xl ${className}`}>
      <span className="text-ink">{strong}</span>
      {rest ? <span className="text-ink-3"> {rest}</span> : null}
    </h2>
  );
}
