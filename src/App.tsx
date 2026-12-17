import { useCallback, useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { giftConfig } from './config';
import { Snowfall } from './components/Snowfall';
import { LandingScreen } from './components/LandingScreen';
import { MessageScreen } from './components/MessageScreen';
import { FinalScreen } from './components/FinalScreen';

type Stage = 'landing' | 'opening' | 'message' | 'final';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [stage, setStage] = useState<Stage>('landing');
  const [run, setRun] = useState(0); // remount key so replay restarts every animation
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Keep the new screen in view on small phones.
  useEffect(() => {
    if (stage !== 'opening') window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }, [stage]);

  const unwrap = useCallback(() => {
    setStage('opening');
    timer.current = window.setTimeout(() => setStage('message'), prefersReducedMotion() ? 250 : 2100);
  }, []);

  const replay = useCallback(() => {
    window.clearTimeout(timer.current);
    setStage('landing');
    setRun((n) => n + 1);
  }, []);

  const name = giftConfig.recipientName;

  return (
    <>
      <Snowfall />
      <div className="vignette" aria-hidden />

      {(stage === 'message' || stage === 'final') && (
        <button
          type="button"
          onClick={replay}
          aria-label="Replay the gift reveal"
          className="btn-ghost fade-up fixed right-4 top-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full sm:right-6 sm:top-6"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      )}

      <main
        key={`${run}-${stage === 'opening' ? 'landing' : stage}`}
        className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 pb-16 pt-14 sm:px-8"
        aria-live="polite"
      >
        {(stage === 'landing' || stage === 'opening') && (
          <LandingScreen year={giftConfig.year} opening={stage === 'opening'} onUnwrap={unwrap} />
        )}
        {stage === 'message' && (
          <MessageScreen
            recipientName={name}
            message={giftConfig.message}
            signature={giftConfig.signature}
            signatureNote={giftConfig.signatureNote}
            onContinue={() => setStage('final')}
          />
        )}
        {stage === 'final' && <FinalScreen config={giftConfig} onReplay={replay} />}
      </main>

      <footer className="relative z-10 pb-6 text-center text-[0.7rem] tracking-[0.2em] text-cream/35 uppercase">
        Made with love · Your Secret Santa
      </footer>
    </>
  );
}
