import Image from "next/image";

/**
 * A SinoTam screen capture, set on a white panel lifted off the page.
 *
 * The captures are crops of single app panels, not whole windows, so they get
 * a plain card frame rather than drawn window chrome: a fake title bar would
 * claim a layout the app does not have.
 */
export default function Screenshot({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-line bg-white p-2 shadow-card sm:p-3">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className="h-auto w-full rounded-xl"
      />
    </div>
  );
}
