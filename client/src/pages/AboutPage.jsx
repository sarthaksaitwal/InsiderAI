import PageMeta from '../components/common/PageMeta';
import Placeholder from '../components/common/Placeholder';
import Section from '../components/layout/Section';
import FinalCTA from '../components/sections/shared/FinalCTA';
import PageHeader from '../components/sections/shared/PageHeader';
import { approachSteps } from '../content/approach';
import { pillars } from '../content/pillars';

const philosophy = [
  {
    title: 'Question the default',
    text: 'The obvious solution is sometimes right. We still check. Most of our best ideas started as “what if we didn’t do it that way?”',
  },
  {
    title: 'Understand before building',
    text: 'Code is the expensive part. We would rather spend a week understanding a problem than a month building the wrong answer to it.',
  },
  {
    title: 'Say what we know — and what we don’t',
    text: 'We are clear about what is proven, what is promising and what is still an experiment. Clients and readers deserve that honesty.',
  },
];

const differences = [
  {
    title: 'Research and delivery under one roof',
    text: 'The people exploring new AI architectures talk to the people shipping software every day. Ideas move from paper to product without getting lost.',
  },
  {
    title: 'Business thinking, not just technical skill',
    text: 'We ask what a project should change for the business before we ask what stack to use.',
  },
  {
    title: 'We teach what we learn',
    text: 'Through our Instagram pages, newsletter and articles, we explain technology in plain language. It keeps our own understanding sharp.',
  },
  {
    title: 'A generation that grew up online',
    text: 'We are native to the tools and platforms we build for — and impatient with technology that makes people’s lives harder.',
  },
];

function Block({ id, title, children, className }) {
  return (
    <Section aria-labelledby={id} className={className}>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
        <h2 id={id} className="text-h2">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </Section>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="About"
        description="InsiderAI is a team of curious, technically skilled people who research, advise, build and share technology."
      />
      <PageHeader
        title="We’re the people who ask “what if?” and then go find out."
        lede="InsiderAI is an emerging technology company working where AI, research, business and software meet. We’re young, we’re technical, and we think the most interesting work happens when different perspectives collide."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
      />

      <Block id="about-what" title="About InsiderAI">
        <div className="space-y-5 text-lede text-muted">
          <p>
            We started InsiderAI because we kept running into the same gap: the people exploring new technology and the
            people running businesses rarely talk to each other. Researchers chase ideas that never reach the real
            world. Businesses adopt tools without understanding what they’re buying.
          </p>
          <p>
            So we work on both sides. We research emerging AI, advise businesses on technology and direction, build
            software products and custom systems, and publish content that makes all of it easier to understand.
          </p>
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {pillars.map((pillar) => (
            <li key={pillar.id} className="flex items-center gap-3 rounded-md border border-line px-4 py-3">
              <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: pillar.color }} />
              <span className="font-medium">{pillar.title}</span>
              <span className="text-sm text-muted">{pillar.tagline}</span>
            </li>
          ))}
        </ul>
      </Block>

      <Section aria-labelledby="about-vision">
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          <div className="bg-bg p-8 md:p-12">
            <h2 id="about-vision" className="text-h3 text-muted">
              Our vision
            </h2>
            <p className="mt-6 font-display text-h2">
              A future where new technology is understood, useful and built with people in mind.
            </p>
          </div>
          <div className="bg-bg p-8 md:p-12">
            <h2 className="text-h3 text-muted">Our mission</h2>
            <p className="mt-6 font-display text-h2">
              To research, build and explain technology that solves real problems for real businesses.
            </p>
          </div>
        </div>
      </Section>

      <Block id="about-philosophy" title="Our philosophy">
        <ul className="divide-y divide-line border-y border-line">
          {philosophy.map((item) => (
            <li key={item.title} className="grid gap-2 py-7 md:grid-cols-[16rem_1fr] md:gap-10">
              <h3 className="text-[1.375rem] tracking-[-0.015em]">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block id="about-how" title="How we work">
        <p className="max-w-2xl text-lede text-muted">
          Every engagement follows the same five stages, scaled to fit — a feasibility study might move through them in
          two weeks, a software product over several months.
        </p>
        <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {approachSteps.map((step) => (
            <li key={step.title} className="bg-bg p-6">
              <span className="text-sm tabular-nums text-subtle">{step.number}</span>
              <h3 className="mt-3 text-[1.375rem] tracking-[-0.015em]">{step.title}</h3>
              <p className="mt-2 text-sm text-muted">{step.summary}</p>
            </li>
          ))}
        </ol>
      </Block>

      <Block id="about-culture" title="Team culture">
        <div className="grid grid-cols-1 gap-10 xl:grid-cols-2">
          <div className="space-y-5 text-lede text-muted">
            <p>
              We’re a young team, and we use that. We grew up with the internet, we adopt new tools early, and we have
              very little patience for “this is how it’s always been done”.
            </p>
            <p>
              But energy without depth is just noise. We read the papers, test the claims and do the unglamorous work of
              understanding a client’s business before proposing anything.
            </p>
          </div>
          <Placeholder
            className="aspect-[4/3]"
            label="Team photos coming soon"
            hint="Real photos of the InsiderAI team will appear here. We don’t use stock images or invented profiles."
          />
        </div>
      </Block>

      <Block id="about-different" title="What makes us different">
        <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {differences.map((item) => (
            <li key={item.title} className="bg-bg p-7">
              <h3 className="text-[1.375rem] tracking-[-0.015em]">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </Block>

      <FinalCTA
        title="Want to see how we think? Let’s talk."
        text="Tell us what you’re working on. We’ll tell you honestly whether we can help."
      />
    </>
  );
}
