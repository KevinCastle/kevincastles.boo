import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { AppleLogoIcon, HouseIcon, XIcon } from '@phosphor-icons/react';
import { completions, runCommand, type Line, type Segment, type TerminalContent } from '../../lib/terminal';

interface Props {
  content: TerminalContent;
  labels: {
    /** Botón que cubre la card y abre la terminal. */
    open: string;
    /** Nombre de la ventana para lectores de pantalla. */
    dialog: string;
    close: string;
    input: string;
  };
}

type NewEntry = { kind: 'command'; text: string } | { kind: 'output'; lines: Line[] };
type Entry = NewEntry & { id: number };

/** Prompt al estilo oh-my-zsh, igual al de la card. Es decorativo. */
function Prompt() {
  return (
    <span className="kc-term__prompt" aria-hidden="true">
      <AppleLogoIcon size={14} weight="fill" className="text-ink" />
      <HouseIcon size={14} weight="fill" className="text-link" />
      <span className="text-link">~</span>
      <span className="text-amber">❯</span>
    </span>
  );
}

/**
 * Terminal interactiva. En la card solo se ve la última línea del prompt con el cursor;
 * al hacer clic (o Enter) se abre una ventana modal con la sesión, donde se escriben
 * los comandos de src/lib/terminal.ts. La sesión sigue al cerrar y volver a abrir.
 */
export default function Terminal({ content, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const factIndex = useRef(Math.floor(Math.random() * Math.max(content.facts.length, 1)));

  const welcome = (): Entry[] => [
    {
      id: 0,
      kind: 'output',
      lines: [[content.strings.welcome], [{ text: content.strings.hint, tone: 'muted' }]],
    },
  ];

  const [entries, setEntries] = useState<Entry[]>(welcome);
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  // Posición al recorrer el historial con ↑/↓: null es la línea nueva.
  const [cursor, setCursor] = useState<number | null>(null);

  const push = (...items: NewEntry[]) =>
    setEntries((current) => [...current, ...items.map((item): Entry => ({ ...item, id: nextId.current++ }))]);

  const execute = useCallback(
    (input: string) => {
      const text = input.trim();
      const result = runCommand(text, content, { factIndex: factIndex.current });
      if (text.toLowerCase() === 'fact') factIndex.current += 1;
      if (text) setHistory((current) => (current.at(-1) === text ? current : [...current, text]));
      setCursor(null);
      setValue('');

      if (result.clear) {
        setEntries([]);
      } else {
        push({ kind: 'command', text }, ...(result.lines.length ? [{ kind: 'output' as const, lines: result.lines }] : []));
      }
      if (result.exit) dialogRef.current?.close();
      inputRef.current?.focus();
    },
    [content],
  );

  // La salida nueva queda siempre a la vista.
  useLayoutEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [entries]);

  // Clic en el fondo (fuera de la ventana) cierra.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onClick);
    return () => dialog.removeEventListener('click', onClick);
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      execute(value);
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      if (history.length === 0) return;
      event.preventDefault();
      const up = event.key === 'ArrowUp';
      const next = cursor === null ? (up ? history.length - 1 : null) : cursor + (up ? -1 : 1);
      if (next === null || next >= history.length) {
        setCursor(null);
        setValue('');
      } else {
        const clamped = Math.max(next, 0);
        setCursor(clamped);
        setValue(history[clamped]);
      }
    } else if (event.key === 'Tab' && value.trim()) {
      // Con la línea vacía, Tab sigue moviendo el foco (no atrapa el teclado).
      event.preventDefault();
      const options = completions(value);
      if (options.length === 1) setValue(`${options[0]} `);
      else if (options.length > 1) push({ kind: 'command', text: value }, { kind: 'output', lines: [[options.join('  ')]] });
    } else if (event.ctrlKey && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && event.key.toLowerCase() === 'c') {
      if (window.getSelection()?.toString()) return; // Copiar texto seleccionado sigue funcionando.
      event.preventDefault();
      push({ kind: 'command', text: `${value}^C` });
      setValue('');
      setCursor(null);
    }
  };

  const renderSegment = (segment: Segment, index: number): ReactNode => {
    if (typeof segment === 'string') return <span key={index}>{segment}</span>;
    if ('href' in segment) {
      return (
        <a
          key={index}
          className="kc-term__link"
          href={segment.href}
          {...(segment.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        >
          {segment.text}
        </a>
      );
    }
    if ('run' in segment) {
      return (
        <button key={index} type="button" className="kc-term__run" onClick={() => execute(segment.run)}>
          {segment.text}
        </button>
      );
    }
    return (
      <span key={index} className={`kc-term__tone--${segment.tone}`}>
        {segment.text}
      </span>
    );
  };

  return (
    <>
      <button type="button" className="kc-term__open" onClick={open} aria-label={labels.open} aria-haspopup="dialog">
        <span className="kc-term__line text-ink-muted" aria-hidden="true">
          <Prompt />
          <span className="kc-term__cursor" />
          <span className="kc-term__placeholder">help</span>
        </span>
      </button>

      <dialog ref={dialogRef} className="kc-term kc-term__window" data-theme="dark" aria-label={labels.dialog}>
        <div className="kc-term__bar">
          <span className="kc-term__light" aria-hidden="true" />
          <span className="kc-term__light" aria-hidden="true" />
          <span className="kc-term__light" aria-hidden="true" />
          <span className="ml-1.5 text-ink-muted" aria-hidden="true">
            ~ — zsh
          </span>
          <button type="button" className="kc-term__close" onClick={() => dialogRef.current?.close()} aria-label={labels.close}>
            <span aria-hidden="true">esc</span>
            <XIcon size={12} weight="bold" aria-hidden="true" />
          </button>
        </div>

        {/* Clic en cualquier parte vacía de la sesión devuelve el foco al input. */}
        <div
          ref={logRef}
          className="kc-term__session"
          onClick={(event) => {
            if (!(event.target as HTMLElement).closest('a, button') && !window.getSelection()?.toString()) {
              inputRef.current?.focus();
            }
          }}
        >
          <div role="log" aria-live="polite" className="flex flex-col gap-0.5">
            {entries.map((entry) =>
              entry.kind === 'command' ? (
                <div key={entry.id} className="kc-term__line kc-term__echo">
                  <Prompt />
                  <span>{entry.text}</span>
                </div>
              ) : (
                <div key={entry.id} className="kc-term__output">
                  {entry.lines.map((line, index) => (
                    <p key={index} className="kc-term__text">
                      {line.length ? line.map(renderSegment) : ' '}
                    </p>
                  ))}
                </div>
              ),
            )}
          </div>

          <label className="kc-term__line kc-term__input-row">
            <Prompt />
            <span className="sr-only">{labels.input}</span>
            <input
              ref={inputRef}
              className="kc-term__input"
              value={value}
              onChange={(event) => {
                setValue(event.target.value);
                setCursor(null);
              }}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
            />
          </label>
        </div>
      </dialog>
    </>
  );
}
