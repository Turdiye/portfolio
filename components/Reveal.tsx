import type { ReactNode } from "react";

type Variant = "rise" | "wipe" | "draw";

type Props = {
  children: ReactNode;
  className?: string;
  /** Stagger, in milliseconds. */
  delay?: number;
  variant?: Variant;
  as?: "div" | "section" | "span" | "li" | "article" | "p";
};

/**
 * Marks an element for its entrance animation.
 *
 * There is deliberately no JavaScript here: the animations live entirely in
 * globals.css and the element is visible by default. A browser that supports
 * none of it still shows the content — the page can never come up blank.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "rise",
  as: Tag = "div",
}: Props) {
  return (
    <Tag
      className={`${variant} ${className}`}
      style={{ "--d": `${delay}ms` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
