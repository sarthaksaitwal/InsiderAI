import { site } from '../../content/site';

/**
 * React 19 hoists <title> and <meta> rendered anywhere into <head>.
 * Render this component once per page.
 */
export default function PageMeta({ title, description }) {
  const fullTitle = title ? `${title} — ${site.name}` : `${site.name} — Research, consultancy, software and content`;
  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description ?? site.description} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description ?? site.description} />
    </>
  );
}
