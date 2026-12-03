import { Link } from 'react-router-dom';
import { mainNav, site, socials } from '../../content/site';
import { pillars } from '../../content/pillars';
import NewsletterForm from '../forms/NewsletterForm';
import Logo from '../navigation/Logo';

function FooterColumn({ title, children }) {
  return (
    <div>
      <h2 className="font-sans text-sm font-medium text-subtle">{title}</h2>
      <ul className="mt-4 space-y-1">{children}</ul>
    </div>
  );
}

const linkClass = 'inline-flex min-h-9 items-center text-[0.9375rem] text-muted transition-colors hover:text-fg';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="frame grid gap-14 pb-10 pt-16 md:pt-20 lg:grid-cols-[1.2fr_2fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-muted">
            A team of different minds researching, advising, building and sharing what comes next in technology.
          </p>
          <NewsletterForm className="mt-8" label="Get the newsletter" />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <FooterColumn title="Company">
            {mainNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Pillars">
            {pillars.map((pillar) => (
              <li key={pillar.id}>
                <Link to={`/what-we-do/${pillar.id}`} className={`${linkClass} gap-2.5`}>
                  <span aria-hidden="true" className="size-2 rounded-[2px]" style={{ background: pillar.color }} />
                  {pillar.title}
                </Link>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact">
            <li>
              {site.email ? (
                <a href={`mailto:${site.email}`} className={linkClass}>
                  {site.email}
                </a>
              ) : (
                <span className="inline-flex min-h-9 items-center text-[0.9375rem] text-subtle">Email coming soon</span>
              )}
            </li>
            <li>
              <Link to="/contact" className={linkClass}>
                Contact form
              </Link>
            </li>
          </FooterColumn>

          <FooterColumn title="Follow">
            {socials.map((social) => (
              <li key={social.label}>
                {social.url ? (
                  <a href={social.url} target="_blank" rel="noreferrer" className={linkClass}>
                    {social.label}
                  </a>
                ) : (
                  <span className="inline-flex min-h-9 items-center text-[0.9375rem] text-subtle">
                    {social.label}
                    <span className="ml-2 rounded-full border border-dashed border-line-strong px-1.5 text-xs">
                      soon
                    </span>
                  </span>
                )}
              </li>
            ))}
          </FooterColumn>
        </div>
      </div>

      <div className="frame flex flex-col gap-2 border-t border-line py-6 text-sm text-subtle sm:flex-row sm:justify-between">
        <p>© {year} InsiderAI. All rights reserved.</p>
        <p>Research. Consultancy. SaaS. Content.</p>
      </div>
    </footer>
  );
}
