import Button from '../../common/Button';
import { LogoMark } from '../../navigation/Logo';
import Section from '../../layout/Section';

export default function FinalCTA({
  title = 'Have an idea? Let’s explore it together.',
  text = 'Whether you’re exploring an emerging technology, solving a business challenge or building something new, let’s start a conversation.',
  cta = 'Start a conversation',
  to = '/contact',
}) {
  return (
    <Section aria-labelledby="final-cta-title" innerClassName="py-24 md:py-36">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <LogoMark className="size-10" />
          <h2 id="final-cta-title" className="mt-8 max-w-[16ch] text-h1">
            {title}
          </h2>
          <p className="mt-6 max-w-xl text-lede text-muted">{text}</p>
        </div>
        <Button to={to} className="self-start md:self-auto">
          {cta}
        </Button>
      </div>
    </Section>
  );
}
