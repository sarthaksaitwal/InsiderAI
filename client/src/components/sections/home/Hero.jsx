import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { pillars } from '../../../content/pillars';
import Button from '../../common/Button';
import PerspectiveField from './PerspectiveField';

const rise = {
  hidden: { opacity: 0, y: 14 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: 0.08 * i, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
};

export default function Hero() {
  const reducedMotion = useReducedMotion() ?? false;
  const [scattered, setScattered] = useState(false);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="frame pt-12 md:pt-20">
        <motion.h1
          id="hero-title"
          className="text-display"
          initial="hidden"
          animate="show"
          custom={0}
          variants={rise}
        >
          <span className="block">Different perspectives.</span>
          <span className="block">One vision for what’s next.</span>
        </motion.h1>

        <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-[minmax(0,34rem)_1fr] md:items-end">
          <motion.p className="text-lede text-muted" initial="hidden" animate="show" custom={1} variants={rise}>
            From exploring emerging AI to building software people use every day, InsiderAI brings research,
            strategy and technology together to make something that matters.
          </motion.p>
          <motion.div
            className="flex flex-wrap gap-3 md:justify-end"
            initial="hidden"
            animate="show"
            custom={2}
            variants={rise}
          >
            <Button to="/what-we-do">Explore what we do</Button>
            <Button to="/contact" variant="secondary">
              Let’s collaborate
            </Button>
          </motion.div>
        </div>

        <figure className="relative mt-10 md:mt-12">
          <PerspectiveField
            scattered={scattered}
            reducedMotion={reducedMotion}
            className="h-[34vw] max-h-[400px] min-h-[150px] w-full cursor-crosshair"
          />
          <figcaption className="flex flex-col gap-4 border-t border-line py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Pillars shown as layers">
              {pillars.map((pillar) => (
                <li key={pillar.id} className="inline-flex items-center gap-2 text-muted">
                  <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: pillar.color }} />
                  {pillar.title}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              <span className="hidden text-subtle md:inline">Four layers, one picture. Move your cursor to shift the view.</span>
              <button
                type="button"
                onClick={() => setScattered((s) => !s)}
                aria-pressed={scattered}
                className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line-strong px-4 text-fg transition-colors hover:border-fg"
              >
                {scattered ? 'Bring into focus' : 'Shift perspective'}
              </button>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
