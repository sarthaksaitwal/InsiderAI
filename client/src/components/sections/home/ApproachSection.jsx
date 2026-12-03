import { AnimatePresence, motion } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { approachSteps } from '../../../content/approach';
import { cn } from '../../../utils/format';
import Section, { SectionIntro } from '../../layout/Section';

export default function ApproachSection() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const uid = useId();
  const step = approachSteps[active];

  const onKeyDown = (event) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (event.key in keys) next = (active + keys[event.key] + approachSteps.length) % approachSteps.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = approachSteps.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section aria-labelledby="approach-title">
      <SectionIntro
        id="approach-title"
        title="How a project moves"
        lede="Five stages, whether we’re researching a new idea or shipping software. Select a stage to see what happens in it."
      />

      <div className="mt-14">
        <div
          role="tablist"
          aria-label="Stages of our approach"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="grid border-t border-line md:grid-cols-5"
        >
          {approachSteps.map((s, i) => {
            const selected = i === active;
            const reached = i <= active;
            return (
              <button
                key={s.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                type="button"
                id={`${uid}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${uid}-panel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  'relative flex items-baseline gap-4 border-b border-line py-5 pl-4 text-left md:pl-0 transition-colors focus-visible:-outline-offset-2 md:flex-col md:gap-2 md:border-b-0 md:pr-4',
                  selected ? 'text-fg' : 'text-muted hover:text-fg',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-[-1px] hidden h-px w-full origin-left bg-fg transition-transform duration-500 ease-[var(--ease-out-quint)] md:block',
                    reached ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
                {selected && (
                  <span aria-hidden="true" className="absolute inset-y-4 left-0 w-0.5 bg-fg md:hidden" />
                )}
                {selected && (
                  <motion.span
                    layoutId={`${uid}-marker`}
                    aria-hidden="true"
                    className="absolute -top-[5px] left-0 hidden size-[9px] rounded-full bg-fg md:block"
                    transition={{ type: 'spring', bounce: 0.2, visualDuration: 0.4 }}
                  />
                )}
                <span className="text-sm tabular-nums text-subtle">{s.number}</span>
                <span className="font-display text-[1.5rem] tracking-[-0.02em]">{s.title}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`${uid}-panel`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${active}`}
          className="grid min-h-56 gap-6 pt-10 md:grid-cols-[1fr_1.4fr] md:gap-16 md:pt-14"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`summary-${active}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-h3"
            >
              {step.summary}
            </motion.p>
          </AnimatePresence>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={`detail-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.05, duration: 0.25 } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              className="max-w-xl text-lede text-muted"
            >
              {step.detail}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  );
}
