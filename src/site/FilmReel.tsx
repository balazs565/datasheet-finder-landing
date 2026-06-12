import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FILM_CHAPTERS, FILM_DURATION } from '../lib/data';
import { Icon } from '../components/Icon';

function fmt(t: number) {
  const m = Math.floor(t / 60);
  const s = t % 60;
  return `${String(m).padStart(2, '0')}:${s.toFixed(1).padStart(4, '0')}`;
}

/**
 * The promo film, embedded as site furniture rather than a media player:
 * a chrome-less "demo feed" viewport with corner brackets, mono timecode and
 * a hairline progress rule — flanked by a chapter rail generated from the
 * film's actual scene timeline. Chapters light up in sync with playback and
 * seek on click, so the feature list and the film are the same object.
 */
export default function FilmReel() {
  const reduced = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  // Once the user pauses by hand, the viewport observer stops auto-resuming.
  const userPaused = useRef(false);

  const activeIdx = FILM_CHAPTERS.reduce((acc, ch, i) => (time >= ch.at ? i : acc), -1);

  // Play while on screen, pause when scrolled away. The browser also pauses
  // the feed when the tab is hidden — resume when it becomes visible again.
  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;
    let inView = false;
    const sync = () => {
      if (inView && document.visibilityState === 'visible' && !reduced && !userPaused.current) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    io.observe(wrap);
    document.addEventListener('visibilitychange', sync);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, [reduced]);

  const toggle = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  }, []);

  const seek = useCallback((at: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = at + 0.05; // land just past the crossfade
    userPaused.current = false;
    video.play().catch(() => {});
  }, []);

  return (
    <section id="film" className="relative mt-28 scroll-mt-24 sm:mt-36">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="con-index"
        >
          01 / field demonstration
        </motion.h2>

        <div className="mt-10 grid grid-cols-12 gap-x-8 gap-y-10">
          {/* Viewport — left 8 columns */}
          <motion.div
            ref={wrapRef}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 lg:col-span-8"
          >
            <div className="relative">
              {/* Corner brackets */}
              <span className="con-bracket -left-px -top-px border-l border-t" aria-hidden="true" />
              <span className="con-bracket -right-px -top-px border-r border-t" aria-hidden="true" />
              <span className="con-bracket -bottom-px -left-px border-b border-l" aria-hidden="true" />
              <span className="con-bracket -bottom-px -right-px border-b border-r" aria-hidden="true" />

              {/* Readout strip above the feed */}
              <div className="flex items-center justify-between border border-b-0 border-white/[0.08] bg-ink-900/70 px-4 py-2 backdrop-blur-md">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${playing ? 'animate-pulse bg-cyan-300' : 'bg-slate-600'}`}
                    aria-hidden="true"
                  />
                  demo feed — 30s capture
                </span>
                <span className="font-mono text-[11px] tabular-nums text-slate-400">
                  {fmt(time)} <span className="text-slate-600">/ {fmt(FILM_DURATION)}</span>
                </span>
              </div>

              <div className="relative border border-white/[0.08] bg-ink-950">
                <video
                  ref={videoRef}
                  src="/promo.mp4"
                  muted={muted}
                  loop
                  playsInline
                  preload="metadata"
                  className="block aspect-video w-full cursor-pointer"
                  onClick={toggle}
                  onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                />

                {/* Idle overlay (initial / paused) */}
                {!playing && (
                  <button
                    type="button"
                    onClick={toggle}
                    className="absolute inset-0 flex items-center justify-center bg-ink-950/40 transition-colors hover:bg-ink-950/25"
                    aria-label="Play demonstration"
                  >
                    <span className="flex h-16 w-16 items-center justify-center border border-cyan-300/50 bg-ink-950/70 text-cyan-300 backdrop-blur-sm">
                      <Icon name="play" className="h-6 w-6 translate-x-0.5" strokeWidth={1.6} />
                    </span>
                  </button>
                )}

                {/* Hairline progress rule */}
                <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/[0.06]" aria-hidden="true">
                  <div
                    className="h-full bg-cyan-300/90 transition-[width] duration-200 ease-linear"
                    style={{ width: `${(time / FILM_DURATION) * 100}%` }}
                  />
                </div>
              </div>

              {/* Controls strip below the feed */}
              <div className="flex items-center justify-between border border-t-0 border-white/[0.08] bg-ink-900/70 px-4 py-2 backdrop-blur-md">
                <button
                  type="button"
                  onClick={toggle}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-cyan-200"
                >
                  {playing ? '⏸ hold' : '▶ run'}
                </button>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                  {activeIdx >= 0 ? FILM_CHAPTERS[activeIdx].code : 'intro'}
                </span>
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-cyan-200"
                >
                  snd {muted ? 'off' : 'on'}
                </button>
              </div>
            </div>
          </motion.div>

          {/* Chapter rail — right 4 columns; this IS the feature list */}
          <div className="col-span-12 lg:col-span-4">
            <ol className="border-t border-white/[0.08]">
              {FILM_CHAPTERS.map((ch, i) => {
                const active = i === activeIdx;
                return (
                  <motion.li
                    key={ch.code}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-white/[0.08]"
                  >
                    <button
                      type="button"
                      onClick={() => seek(ch.at)}
                      aria-current={active}
                      className={`group block w-full px-4 py-3.5 text-left transition-colors ${
                        active ? 'bg-cyan-400/[0.07]' : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span
                          className={`font-mono text-[10px] tabular-nums tracking-wider ${
                            active ? 'text-cyan-300' : 'text-slate-600 group-hover:text-slate-500'
                          }`}
                        >
                          {fmt(ch.at).slice(0, 5)}
                        </span>
                        <span
                          className={`font-display text-[15px] font-semibold ${
                            active ? 'text-cyan-200' : 'text-slate-200'
                          }`}
                        >
                          {ch.title}
                        </span>
                      </span>
                      <span
                        className={`mt-1 block pl-[42px] text-[13px] leading-relaxed ${
                          active ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {ch.desc}
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ol>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
              fig. 2 — chapters seek the feed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
