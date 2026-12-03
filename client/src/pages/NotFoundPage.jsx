import Button from '../components/common/Button';
import PageMeta from '../components/common/PageMeta';

export default function NotFoundPage({ what = 'page' }) {
  return (
    <>
      <PageMeta title="Not found" description="This page doesn’t exist." />
      <meta name="robots" content="noindex" />
      <div className="frame flex min-h-[70vh] flex-col justify-center py-24">
        <p className="font-display text-[clamp(5rem,3rem+10vw,11rem)] leading-none tracking-[-0.05em]" aria-hidden="true">
          <span className="text-research">4</span>
          <span className="text-fg">0</span>
          <span className="text-saas">4</span>
        </p>
        <h1 className="mt-6 max-w-[20ch] text-h2">We couldn’t find that {what}.</h1>
        <p className="mt-4 max-w-lg text-lede text-muted">
          The link may be out of date, or the {what} may have moved. Try one of these instead.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button to="/">Go to the homepage</Button>
          <Button to="/what-we-do" variant="secondary">
            See what we do
          </Button>
          <Button to="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </>
  );
}
