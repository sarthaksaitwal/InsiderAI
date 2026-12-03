import Section from '../../layout/Section';

export default function Intro() {
  return (
    <Section aria-labelledby="intro-title">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <h2 id="intro-title" className="text-h2">
          Different minds. Different perspectives. One team building what comes next.
        </h2>
        <div className="space-y-5 text-lede text-muted">
          <p>
            InsiderAI is a team of curious, technically minded people who don’t like taking the usual answer for
            granted. We research where AI is heading, help businesses make better technology decisions, build
            software that solves real problems, and share what we learn along the way.
          </p>
          <p>
            The four parts feed each other. Research sharpens our advice. Advice shows us which products are worth
            building. Building teaches us things worth writing about. And writing keeps us honest about what we
            actually understand.
          </p>
        </div>
      </div>
    </Section>
  );
}
