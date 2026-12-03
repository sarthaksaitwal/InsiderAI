import { instagramPageCount, instagramPages } from '../../../content/site';
import Placeholder from '../../common/Placeholder';

export default function InstagramPages({ headingLevel: Heading = 'h3' }) {
  return (
    <div>
      <Heading className="text-h3">{instagramPageCount} Instagram pages</Heading>
      <p className="mt-3 max-w-md text-muted">
        Each page covers a different corner of technology, from AI explainers to emerging tools and industry news.
      </p>
      {instagramPages.length > 0 ? (
        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {instagramPages.map((page) => (
            <li key={page.url}>
              <a
                href={page.url}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center justify-between rounded-md border border-line px-4 transition-colors hover:border-fg"
              >
                <span>{page.handle}</span>
                <span className="text-sm text-subtle">{page.topic}</span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <Placeholder
          className="mt-6"
          label="Page links coming soon"
          hint="The list of Instagram handles and topics will appear here once it’s confirmed."
        />
      )}
    </div>
  );
}
