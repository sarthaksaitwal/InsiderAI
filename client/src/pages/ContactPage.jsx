import { Mail } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import PageMeta from '../components/common/PageMeta';
import ContactForm from '../components/forms/ContactForm';
import PageHeader from '../components/sections/shared/PageHeader';
import { pillars } from '../content/pillars';
import { site, socials } from '../content/site';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialArea = searchParams.get('interest') ?? '';

  return (
    <>
      <PageMeta
        title="Contact"
        description="Start a conversation with InsiderAI about research, consultancy, software or content."
      />
      <PageHeader
        title="Let’s start a conversation."
        lede="Tell us what you’re exploring, building or stuck on. You don’t need a finished brief — a rough idea is a fine place to start."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <div className="border-t border-line">
        <div className="frame grid gap-16 py-16 md:py-20 lg:grid-cols-[1fr_20rem] lg:gap-20">
          <div>
            <h2 className="sr-only">Contact form</h2>
            <ContactForm initialArea={initialArea} />
          </div>

          <aside className="space-y-10 lg:border-l lg:border-line lg:pl-10">
            <div>
              <h2 className="text-[1.375rem] tracking-[-0.015em]">Email</h2>
              {site.email ? (
                <a href={`mailto:${site.email}`} className="mt-3 inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
                  <Mail aria-hidden="true" className="size-4" />
                  {site.email}
                </a>
              ) : (
                <p className="mt-3 text-muted">Our email address will be listed here soon. Until then, the form reaches the whole team.</p>
              )}
            </div>

            <div>
              <h2 className="text-[1.375rem] tracking-[-0.015em]">What we can help with</h2>
              <ul className="mt-4 space-y-3">
                {pillars.map((pillar) => (
                  <li key={pillar.id} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-[2px]" style={{ background: pillar.color }} />
                    <span>
                      <span className="font-medium">{pillar.title}.</span>{' '}
                      <span className="text-muted">{pillar.tagline}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[1.375rem] tracking-[-0.015em]">Elsewhere</h2>
              <ul className="mt-3 space-y-1">
                {socials.map((social) => (
                  <li key={social.label}>
                    {social.url ? (
                      <a href={social.url} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center underline underline-offset-4">
                        {social.label}
                      </a>
                    ) : (
                      <span className="inline-flex min-h-9 items-center text-subtle">
                        {social.label}
                        <span className="ml-2 rounded-full border border-dashed border-line-strong px-1.5 text-xs">soon</span>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
