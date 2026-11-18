import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-xs font-bold uppercase tracking-eyebrow text-champagne-deep [.dark-surface_&]:text-champagne", className)}>
      {children}
    </p>
  );
}

type Props = {
  eyebrow?: string;
  /** Plain text part of the heading. */
  children: React.ReactNode;
  /** Italic champagne emphasis appended to the heading. */
  em?: string;
  as?: "h1" | "h2" | "h3";
  size?: "xl" | "lg" | "md";
  className?: string;
};

const sizes = { xl: "text-display-xl", lg: "text-display-lg", md: "text-display-md" };

export function Heading({ eyebrow, children, em, as: Tag = "h2", size = "lg", className }: Props) {
  return (
    <div>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className={cn("font-medium", sizes[size], eyebrow && "mt-5", className)}>
        {children}
        {em && (
          <>
            {" "}
            <em className="italic text-champagne-deep [.dark-surface_&]:text-champagne">{em}</em>
          </>
        )}
      </Tag>
    </div>
  );
}
