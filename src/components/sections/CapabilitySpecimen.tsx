import { Check, CheckCircle2, Loader2, Play, RotateCcw, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useCopy } from '@/i18n/LanguageContext';
import { cn } from '@/lib/utils';

type FeState = 'idle' | 'loading' | 'ready';

function FrontEndSpecimen() {
  const copy = useCopy();
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<FeState>('idle');

  const states: FeState[] = ['idle', 'loading', 'ready'];

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-text-muted">
          {copy.capabilities.specimen.feTitle}
        </span>

        <div
          role="group"
          aria-label={copy.capabilities.specimen.feTitle}
          className="inline-flex rounded-full border border-border-hairline bg-bg-surface p-1"
        >
          {states.map((key) => {
            const active = state === key;
            return (
              <button
                key={key}
                type="button"
                aria-pressed={active}
                onClick={() => setState(key)}
                className={cn(
                  'min-h-11 cursor-pointer rounded-full px-3.5 font-mono text-xs font-medium transition-colors',
                  active
                    ? 'bg-accent text-bg-surface'
                    : 'text-text-secondary hover:text-text-primary',
                )}
              >
                {copy.capabilities.specimen.feStates[key]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Interactive Component Preview */}
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-hairline bg-bg-surface p-5 sm:flex-row sm:items-center">
        <button
          type="button"
          aria-busy={state === 'loading'}
          onClick={() =>
            setState((prev) =>
              prev === 'idle' ? 'loading' : prev === 'loading' ? 'ready' : 'idle',
            )
          }
          className={cn(
            'inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-semibold transition-all duration-200',
            state === 'ready'
              ? 'bg-success-bg text-success'
              : 'bg-accent text-bg-surface hover:bg-accent-hover',
          )}
        >
          {state === 'loading' ? (
            <Loader2
              className={cn('h-4 w-4', !reducedMotion && 'animate-spin')}
              aria-hidden="true"
            />
          ) : state === 'ready' ? (
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{copy.capabilities.specimen.feButton[state]}</span>
        </button>

        <div className="font-mono text-xs leading-relaxed text-text-secondary">
          <p>
            <span className="text-text-muted">status:</span>{' '}
            <span className="font-semibold text-accent">&apos;{state}&apos;</span>
          </p>
          <p>
            <span className="text-text-muted">aria-busy:</span>{' '}
            <span className="text-text-primary">{String(state === 'loading')}</span>
          </p>
        </div>
      </div>

      {/* Typed JSX Anatomy Bar */}
      <div className="overflow-x-auto rounded-xl border border-border-hairline bg-bg-surface px-4 py-3 font-mono text-xs text-text-secondary">
        <code>
          <span className="text-accent">&lt;Button</span>{' '}
          <span className="text-text-muted">state=</span>
          <span className="font-semibold text-text-primary">&quot;{state}&quot;</span>{' '}
          <span className="text-text-muted">disabled=</span>
          <span className="text-accent">{`{${String(state === 'loading')}}`}</span>{' '}
          <span className="text-accent">/&gt;</span>
        </code>
      </div>
    </div>
  );
}

const DESIGN_TOKENS = [
  {
    id: 'accent',
    token: '--color-accent',
    value: '#2563EB',
    ratio: '4.9 : 1 · AA',
    swatchClass: 'bg-accent',
    textClass: 'text-bg-surface',
  },
  {
    id: 'ink',
    token: '--color-text-primary',
    value: '#0F172A',
    ratio: '17.0 : 1 · AAA',
    swatchClass: 'bg-text-primary',
    textClass: 'text-bg-surface',
  },
  {
    id: 'input',
    token: '--color-border-input',
    value: '#64748B',
    ratio: '4.7 : 1 · UI AA',
    swatchClass: 'bg-border-input',
    textClass: 'text-bg-surface',
  },
  {
    id: 'canvas',
    token: '--color-bg-canvas',
    value: '#F8FAFC',
    ratio: null,
    swatchClass: 'bg-bg-canvas border border-border-hairline',
    textClass: 'text-text-primary',
  },
] as const;

function DesignSystemSpecimen() {
  const copy = useCopy();
  const [selectedId, setSelectedId] = useState<(typeof DESIGN_TOKENS)[number]['id']>('accent');
  const active = DESIGN_TOKENS.find((t) => t.id === selectedId) ?? DESIGN_TOKENS[0];
  const activeRatio = active.ratio ?? copy.capabilities.specimen.dsCanvasRole;

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-text-muted">
          {copy.capabilities.specimen.dsTitle}
        </span>
        <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent">
          {activeRatio}
        </span>
      </div>

      {/* Interactive Token Swatches */}
      <div
        role="group"
        aria-label={copy.capabilities.specimen.dsSelectToken}
        className="grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {DESIGN_TOKENS.map((item) => {
          const isSelected = item.id === selectedId;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                'flex min-h-16 cursor-pointer flex-col justify-between rounded-2xl p-3 text-left transition-all duration-200',
                item.swatchClass,
                item.textClass,
                isSelected
                  ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg-canvas'
                  : 'opacity-85 hover:opacity-100',
              )}
            >
              <span className="font-mono text-[11px] font-semibold tracking-[0.04em]">
                {item.value}
              </span>
              <span className="truncate font-mono text-[10px] opacity-85">{item.id}</span>
            </button>
          );
        })}
      </div>

      {/* Live Token Mapping & Typography Specimen */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border-hairline bg-bg-surface px-4 py-3.5">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs font-semibold text-accent">{active.token}</p>
          <p className="mt-0.5 text-xs text-text-secondary">
            {copy.capabilities.specimen.dsRatioLabel}: {activeRatio}
          </p>
        </div>

        <div className="flex items-baseline gap-2 text-lg tracking-[-0.02em] text-text-primary">
          <span className="font-bold">Aa</span>
          <span className="font-serif text-xl italic text-accent">Serif</span>
          <span className="font-mono text-xs text-text-muted">01 · 42dot</span>
        </div>
      </div>
    </div>
  );
}

function FullStackSpecimen() {
  const copy = useCopy();
  const reducedMotion = useReducedMotion();
  const [step, setStep] = useState<number>(3);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    if (reducedMotion) {
      const doneTimer = window.setTimeout(() => {
        setStep(3);
        setRunning(false);
      }, 60);
      return () => window.clearTimeout(doneTimer);
    }

    const timers = [
      window.setTimeout(() => setStep(1), 240),
      window.setTimeout(() => setStep(2), 520),
      window.setTimeout(() => {
        setStep(3);
        setRunning(false);
      }, 820),
    ];
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [running, reducedMotion]);

  const handleTrace = () => {
    setStep(0);
    setRunning(true);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-text-muted">
          {copy.capabilities.specimen.fsTitle}
        </span>

        <button
          type="button"
          onClick={handleTrace}
          disabled={running}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-border-input bg-bg-surface px-4 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          <span>
            {running ? copy.capabilities.specimen.fsRunning : copy.capabilities.specimen.fsRun}
          </span>
        </button>
      </div>

      {/* 4-Node Serverless Request Flow */}
      <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {copy.capabilities.specimen.fsSteps.map((label, idx) => {
          const reached = idx <= step;
          const isCurrent = idx === step;
          return (
            <li
              key={label}
              className={cn(
                'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors duration-200',
                isCurrent
                  ? 'border-accent bg-accent-soft text-accent'
                  : reached
                    ? 'border-border-hairline bg-bg-surface text-text-primary'
                    : 'border-border-hairline/70 bg-bg-surface/50 text-text-muted',
              )}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono text-[11px] font-semibold opacity-75">
                  0{idx + 1}
                </span>
                <span className="truncate text-xs font-semibold">{label}</span>
              </div>
              {reached ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="flex items-center justify-between rounded-xl border border-border-hairline bg-bg-surface px-4 py-2.5 font-mono text-xs text-text-secondary">
        <span>{copy.capabilities.specimen.fsRateLimit}</span>
        <span className="font-semibold text-success">HTTP 200</span>
      </div>
    </div>
  );
}

function MotionDeliverySpecimen() {
  const copy = useCopy();
  const reducedMotion = useReducedMotion();
  const [playTick, setPlayTick] = useState(0);
  const [atEnd, setAtEnd] = useState(true);
  const replayTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (replayTimerRef.current !== null) {
        window.clearTimeout(replayTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (playTick === 0 || reducedMotion) return undefined;
    const frame = window.requestAnimationFrame(() => {
      setAtEnd(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [playTick, reducedMotion]);

  const handleReplay = () => {
    if (reducedMotion) return;
    if (replayTimerRef.current !== null) {
      window.clearTimeout(replayTimerRef.current);
    }
    setAtEnd(false);
    replayTimerRef.current = window.setTimeout(() => {
      setPlayTick((t) => t + 1);
      replayTimerRef.current = null;
    }, 40);
  };

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-xs font-medium text-text-muted">
          {copy.capabilities.specimen.motionTitle}
        </span>

        <button
          type="button"
          onClick={handleReplay}
          disabled={reducedMotion}
          className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border border-border-input bg-bg-surface px-4 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          <span>{copy.capabilities.specimen.motionReplay}</span>
        </button>
      </div>

      {/* Cubic-Bezier Visual Curve + Track */}
      <div className="space-y-3 rounded-2xl border border-border-hairline bg-bg-surface p-4">
        <div className="flex items-center justify-between gap-4">
          <svg
            viewBox="0 0 180 64"
            className="h-14 w-44 overflow-visible"
            aria-hidden="true"
          >
            <line
              x1="8"
              y1="56"
              x2="172"
              y2="8"
              className="stroke-border-hairline"
              strokeWidth="1.25"
              strokeDasharray="3 3"
            />
            <path
              d="M 8 56 C 44 8, 67 8, 172 8"
              fill="none"
              className="stroke-accent"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="8" cy="56" r="3.5" className="fill-text-muted" />
            <circle cx="172" cy="8" r="4" className="fill-accent" />
          </svg>

          <p className="font-mono text-xs leading-relaxed text-text-secondary">
            <span className="block font-semibold text-accent">--ease-editorial</span>
            <span>(0.22, 1, 0.36, 1)</span>
          </p>
        </div>

        {/* Live Easing Motion Track */}
        <div className="relative h-2.5 w-full rounded-full bg-bg-subtle">
          <div
            className={cn(
              'absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 rounded-full bg-accent shadow-xs',
              atEnd && !reducedMotion
                ? 'transition-[left] duration-700 ease-[var(--ease-editorial)]'
                : '',
            )}
            style={{ left: atEnd ? 'calc(100% - 1rem)' : '0px' }}
          />
        </div>
      </div>

      {/* Verified Delivery Gates */}
      <ul className="grid grid-cols-2 gap-2">
        {copy.capabilities.specimen.motionChecks.map((check) => (
          <li
            key={check}
            className="flex items-center gap-2 rounded-xl border border-border-hairline bg-bg-surface px-3 py-2 font-mono text-[11px] font-medium text-text-primary"
          >
            <Check className="h-3.5 w-3.5 shrink-0 text-success" aria-hidden="true" />
            <span className="truncate">{check}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CapabilitySpecimen({ index }: { index: string }) {
  if (index === '01') return <FrontEndSpecimen />;
  if (index === '02') return <DesignSystemSpecimen />;
  if (index === '03') return <FullStackSpecimen />;
  return <MotionDeliverySpecimen />;
}
