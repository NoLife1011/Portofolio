import type { ImageAsset } from "~/types/project";

export function ProjectThumbnail({
  asset,
  selected,
  onSelect,
}: {
  asset: ImageAsset;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className="flex min-h-11 items-center gap-4 rounded-thumbnail border border-functional bg-surface p-4 text-left text-content aria-pressed:bg-elevated aria-pressed:underline"
    >
      <img
        src={asset.src}
        alt=""
        width={asset.width}
        height={asset.height}
        loading="lazy"
        className="h-16 w-24 rounded-thumbnail object-contain"
      />
      <span>{asset.alt}</span>
      <span aria-hidden="true">{selected ? "✓" : ""}</span>
    </button>
  );
}
