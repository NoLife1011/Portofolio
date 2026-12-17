import type { ImageAsset } from "~/types/project";

export function ProjectImage({
  asset,
  priority = false,
  sizes = "(min-width: 1024px) 66vw, 100vw",
}: {
  asset: ImageAsset;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <figure className="space-y-3">
      <img
        src={asset.src}
        alt={asset.alt}
        width={asset.width}
        height={asset.height}
        srcSet={asset.variants
          ?.map((variant) => `${variant.src} ${variant.width}w`)
          .join(", ")}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        className="h-auto w-full rounded-project"
      />
      {asset.caption && (
        <figcaption className="text-sm text-secondary">
          {asset.caption}
        </figcaption>
      )}
    </figure>
  );
}
