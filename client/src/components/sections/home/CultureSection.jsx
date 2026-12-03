import Placeholder from '../../common/Placeholder';
import Section from '../../layout/Section';

const values = [
  {
    title: 'Different viewpoints',
    text: 'We come from different backgrounds on purpose. Disagreement early saves mistakes later.',
  },
  {
    title: 'Curiosity first',
    text: 'If something new shows up in AI, someone on the team has probably already tried to break it.',
  },
  {
    title: 'Solving problems together',
    text: 'Researchers, builders and writers sit in the same conversations, so ideas don’t get lost in hand-offs.',
  },
  {
    title: 'Experiment, then learn',
    text: 'We prototype quickly, measure honestly and keep what works. Failed experiments still teach us something.',
  },
];

export default function CultureSection() {
  return (
    <Section aria-labelledby="culture-title">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <h2 id="culture-title" className="text-h2">
            Young team. Serious about the work.
          </h2>
          <p className="mt-5 max-w-lg text-lede text-muted">
            We bring Gen Z energy to old problems: impatient with “that’s how it’s always done”, and patient enough to
            do the research properly.
          </p>
          <Placeholder
            className="mt-10 aspect-[4/3] max-w-lg"
            label="Team photo coming soon"
            hint="A real photo of the InsiderAI team will go here."
          />
        </div>

        <ul className="grid self-start gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
          {values.map((value) => (
            <li key={value.title} className="bg-bg p-7">
              <h3 className="text-[1.375rem] tracking-[-0.015em]">{value.title}</h3>
              <p className="mt-3 text-muted">{value.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
