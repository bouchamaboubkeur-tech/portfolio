import ZoomImage from "@/components/common/ZoomImage";
import type { ProjectSection } from "@/types/portfolio";

interface ProjectSectionsProps {
  sections?: ProjectSection[];
}

export default function ProjectSections({
  sections = [],
}: ProjectSectionsProps) {
  if (sections.length === 0) return null;

  return (
    <div className="space-y-14">
      {sections.map((section, index) => (
        <section
          key={`${section.title}-${index}`}
          className="min-w-0 space-y-8"
        >
          <div className="max-w-3xl">
            {section.eyebrow && (
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                {section.eyebrow}
              </p>
            )}

            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              {section.title}
            </h2>
          </div>

          <div className="space-y-8">
            {section.content.map((block, blockIndex) => {
              const key = `${section.title}-${block.type}-${blockIndex}`;

              if (block.type === "text") {
                return (
                  <p
                    key={key}
                    className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base"
                  >
                    {block.content}
                  </p>
                );
              }

              if (block.type === "subtitle") {
                return (
                  <h3
                    key={key}
                    className="text-lg font-semibold tracking-tight text-foreground sm:text-xl"
                  >
                    {block.content}
                  </h3>
                );
              }

              if (block.type === "image") {
                return (
                  <figure key={key}>
                    <div className={block.dimensions
                      ? "overflow-hidden rounded-xl border border-border bg-surface"
                      : "group relative aspect-video overflow-hidden rounded-xl border border-border bg-surface"}>
                      <ZoomImage
                        src={block.src}
                        alt={block.alt}
                        fill={!block.dimensions}
                        width={block.dimensions?.[0]}
                        height={block.dimensions?.[1]}
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 1100px"
                        className={block.dimensions ? "h-auto w-full" : "object-cover"}
                      />
                    </div>

                    {block.caption && (
                      <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }

              if (block.type === "gallery") {
                return (
                  <div
                    key={key}
                    className={block.images.length === 2 && block.images.every(image => image.dimensions)
                      ? "grid gap-5 sm:grid-cols-[1.76fr_1fr]"
                      : "grid grid-cols-1 gap-5 sm:grid-cols-2"}
                  >
                    {block.images.map((image, imageIndex) => (
                      <figure
                        key={`${image.src}-${imageIndex}`}
                        className="min-w-0"
                      >
                        <div className={image.dimensions
                          ? "overflow-hidden rounded-xl border bg-surface"
                          : "group relative aspect-video overflow-hidden rounded-xl border border-border bg-surface"}>
                          <ZoomImage
                            src={image.src}
                            alt={image.alt}
                            fill={!image.dimensions}
                            width={image.dimensions?.[0]}
                            height={image.dimensions?.[1]}
                            unoptimized
                            sizes="(max-width: 640px) 100vw, 50vw"
                            className={image.dimensions ? "h-auto w-full" : "object-cover"}
                          />
                        </div>

                        {image.caption && (
                          <figcaption className="mt-3 text-sm leading-6 text-muted-foreground">
                            {image.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                    {block.caption && (
                      <p className="sm:col-span-2 text-sm leading-6 text-muted-foreground">
                        {block.caption}
                      </p>
                    )}
                  </div>
                );
              }

              return null;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}