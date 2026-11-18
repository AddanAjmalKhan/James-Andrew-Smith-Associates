import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  alt: string;
  /** Arch-topped frame (brand signature). */
  arch?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Position of the focal point, e.g. "center 30%". */
  position?: string;
};

/** Photograph in a fixed-size frame. Size the frame with `className` (height + width/max-width). */
export function Photo({ src, alt, arch, priority, sizes = "(min-width: 1024px) 460px, 90vw", className, position }: Props) {
  return (
    <div className={cn("relative overflow-hidden bg-soft ring-1 ring-inset ring-charcoal/10", arch && "rounded-arch", className)}>
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className="object-cover" style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}
