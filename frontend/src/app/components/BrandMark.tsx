import { assetUrl } from "../lib/asset";

type BrandMarkProps = {
  className?: string;
  showWordmark?: boolean;
};

export function BrandMark({ className = "", showWordmark = true }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src={assetUrl("/brand/mark.png")}
        alt=""
        width={48}
        height={48}
        className="h-11 w-11 object-contain md:h-12 md:w-12"
      />
      {showWordmark ? (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.35rem] font-extrabold tracking-[0.05em] text-white md:text-[1.5rem]">
            STEM Racing
          </span>
          <span className="font-display text-[0.75rem] font-semibold tracking-[0.26em] text-brand-gold">
            Spain
          </span>
        </span>
      ) : null}
    </span>
  );
}
