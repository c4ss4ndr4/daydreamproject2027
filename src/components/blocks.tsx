import Image from "next/image";
import type { Block, Image as WpImage } from "@/lib/content";

/**
 * Renders WordPress block content. Images become responsive next/image elements with their
 * WordPress alt text; galleries become a grid; everything else uses the HTML WordPress
 * rendered. That HTML comes only from Cassandra’s own WordPress, so it is trusted content.
 */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-dd">
      {blocks.map((block, i) => (
        <BlockView key={i} block={block} />
      ))}
    </div>
  );
}

function BlockView({ block }: { block: Block }) {
  if (block.name === "core/image" && block.image) {
    return <Figure image={block.image} />;
  }
  if (block.name === "core/gallery") {
    const images = block.innerBlocks.map((b) => b.image).filter((img): img is WpImage => Boolean(img));
    if (images.length) {
      return (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
          {images.map((img) => (
            <Figure key={img.id} image={img} sizes="(min-width: 48rem) 24rem, 100vw" />
          ))}
        </div>
      );
    }
  }
  const wide = block.name === "core/columns" || /\balign(full|wide)\b/.test(block.html.slice(0, 300));
  return <div className={wide ? "dd-wide" : undefined} dangerouslySetInnerHTML={{ __html: block.html }} />;
}

function Figure({ image, sizes = "(min-width: 48rem) 48rem, 100vw" }: { image: WpImage; sizes?: string }) {
  return (
    <figure>
      <Image
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading="lazy"
        className="h-auto w-full rounded-sm"
      />
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
    </figure>
  );
}
