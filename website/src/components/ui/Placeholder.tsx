import { cn } from "@/lib/utils";

type Props = {
  label: string;
  /** Arch-topped frame (brand signature). */
  arch?: boolean;
  className?: string;
};

/** Clearly labelled image placeholder, used until genuine assets are supplied (brief §13). */
export function Placeholder({ label, arch, className }: Props) {
  return (
    <div
      role="img"
      aria-label={`Placeholder: ${label}`}
      className={cn(
        "flex items-center justify-center bg-[repeating-linear-gradient(135deg,#E8E6E1_0_10px,#EEEBE4_10px_20px)] p-5 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-ink",
        arch && "rounded-arch",
        className,
      )}
    >
      <span>
        Placeholder
        <br />
        {label}
      </span>
    </div>
  );
}

export function PendingTag({ children = "Pending verification" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-block border border-current px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
      {children}
    </span>
  );
}
