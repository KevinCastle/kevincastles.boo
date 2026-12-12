import { useEffect, useState } from 'react';
import { ShuffleIcon } from '@phosphor-icons/react';

interface Props {
  facts: string[];
  title: string;
  /** Texto del botón para pasar al siguiente dato. */
  nextLabel: string;
  /** Plantilla del contador para lectores de pantalla: "Fact {current} of {total}". */
  positionTemplate: string;
}

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Un dato curioso a la vez. Sin JavaScript se ve el primero y el botón no aparece.
 * El texto del dato es una región aria-live, así que el cambio se anuncia.
 */
export default function FunFacts({ facts, title, nextLabel, positionTemplate }: Props) {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const total = facts.length;
  if (total === 0) return null;
  const current = index + 1;
  const position = positionTemplate.replace('{current}', String(current)).replace('{total}', String(total));

  return (
    <div className="kc-facts">
      <div className="flex items-center justify-between">
        <h2 id="fun-facts-title" className="font-mono text-label text-ink-muted uppercase">
          {title}
        </h2>
        <span className="font-mono text-label text-ink-muted" aria-hidden="true">
          {pad(current)} / {pad(total)}
        </span>
      </div>

      <div className="kc-facts__body">
        <span className="kc-facts__number" aria-hidden="true">
          {pad(current)}
        </span>
        <p className="kc-facts__text" aria-live="polite">
          <span className="sr-only">{position}: </span>
          {facts[index]}
        </p>
      </div>

      {total > 1 && (
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-1.5" aria-hidden="true">
            {facts.map((_, i) => (
              <span key={i} className="kc-facts__dot" data-active={i === index || undefined} />
            ))}
          </div>
          {ready && (
            <button type="button" className="kc-facts__next" onClick={() => setIndex((i) => (i + 1) % total)}>
              <ShuffleIcon size={18} weight="duotone" aria-hidden="true" />
              {nextLabel}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
