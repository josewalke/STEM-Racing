import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";

export type BrandSelectOption = {
  value: string;
  label: string;
};

type BrandSelectProps = {
  label: string;
  value: string;
  options: readonly BrandSelectOption[];
  onChange: (value: string) => void;
  className?: string;
};

export function BrandSelect({ label, value, options, onChange, className = "" }: BrandSelectProps) {
  const listId = useId();
  const labelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => Math.max(0, options.findIndex((o) => o.value === value)));
  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
  }, [open, options, value]);

  function choose(next: string) {
    onChange(next);
    setOpen(false);
  }

  function onTriggerKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(true);
    }
  }

  function onListKeyDown(event: ReactKeyboardEvent<HTMLUListElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive((i) => (i + 1) % options.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive((i) => (i - 1 + options.length) % options.length);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActive(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActive(options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(options[active]?.value ?? "");
    } else if (event.key === "Escape" || event.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={rootRef} className={`relative inline-flex min-w-0 flex-col gap-2 ${className}`}>
      <span id={labelId} className="font-display text-sm tracking-[0.18em] text-brand-gold">
        {label}
      </span>
      <button
        type="button"
        className="flex min-w-[14rem] max-w-full cursor-pointer items-center justify-between gap-4 border border-line bg-carbon-900 px-4 py-3 text-left font-display text-base font-semibold tracking-[0.06em] text-white transition-colors hover:border-brand-gold focus-visible:border-brand-gold"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
      >
        <span className="truncate">{selected?.label}</span>
        <span
          aria-hidden
          className={`text-brand-gold transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={labelId}
          aria-activedescendant={`${listId}-opt-${active}`}
          className="absolute top-[calc(100%+0.35rem)] left-0 z-40 max-h-64 min-w-full overflow-auto border border-line bg-carbon-900 py-1 shadow-[0_18px_48px_rgba(0,0,0,0.55)] outline-none"
          onKeyDown={onListKeyDown}
          ref={(node) => node?.focus()}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === active;
            return (
              <li
                key={option.value || "all"}
                id={`${listId}-opt-${index}`}
                role="option"
                aria-selected={isSelected}
                className={`cursor-pointer px-4 py-2.5 font-display text-sm tracking-[0.06em] transition-colors ${
                  isActive ? "bg-brand-magenta/20 text-white" : "text-white/85"
                } ${isSelected ? "text-brand-gold" : ""} hover:bg-white/5 hover:text-brand-gold`}
                onMouseEnter={() => setActive(index)}
                onClick={() => choose(option.value)}
              >
                <span className="flex items-center justify-between gap-3">
                  <span>{option.label}</span>
                  {isSelected ? <span aria-hidden className="text-brand-gold">✓</span> : null}
                </span>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
