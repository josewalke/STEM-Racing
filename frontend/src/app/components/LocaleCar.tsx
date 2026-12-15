import { assetUrl } from "../lib/asset";

/** Side-view 2D STEM Racing car used by the locale wipe (SR baked into the artwork). */
export function LocaleCar({
  className = "",
  mirrored = false,
}: {
  className?: string;
  mirrored?: boolean;
}) {
  const src = mirrored
    ? assetUrl("/brand/locale-car-left.png?v=18")
    : assetUrl("/brand/locale-car.png?v=18");

  return (
    <img
      src={src}
      alt=""
      width={1280}
      height={400}
      draggable={false}
      className={`pointer-events-none block h-auto w-full select-none object-contain ${className}`}
    />
  );
}
