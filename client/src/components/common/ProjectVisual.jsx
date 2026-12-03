import { cn } from '../../utils/format';

/**
 * Shows a real screenshot when the project has one; otherwise a wireframe
 * that is explicitly labelled as a placeholder, never a fake product shot.
 */
export default function ProjectVisual({ project, className }) {
  const image = project.images?.[0];

  if (image) {
    return (
      <img
        src={image.src}
        alt={image.alt}
        loading="lazy"
        className={cn('aspect-[16/10] w-full rounded-md border border-line object-cover', className)}
      />
    );
  }

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-md border border-dashed border-line-strong bg-surface',
        className,
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 p-[6%] opacity-70">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
        <div className="mt-[5%] grid h-[78%] grid-cols-[1fr_3fr] gap-[4%]">
          <div className="space-y-2.5">
            <div className="h-2 w-3/4 rounded bg-line" />
            <div className="h-2 w-1/2 rounded bg-line" />
            <div className="h-2 w-2/3 rounded bg-line" />
            <div className="h-2 w-1/2 rounded bg-line" />
          </div>
          <div className="grid grid-rows-[auto_1fr] gap-[6%]">
            <div className="grid grid-cols-3 gap-2">
              <div className="h-8 rounded bg-line/70" />
              <div className="h-8 rounded bg-line/70" />
              <div className="h-8 rounded bg-line/70" />
            </div>
            <div className="rounded bg-line/50" />
          </div>
        </div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full border border-line-strong bg-bg px-2.5 py-0.5 text-[0.8125rem] text-muted">
        Screenshot coming soon
      </span>
    </div>
  );
}
