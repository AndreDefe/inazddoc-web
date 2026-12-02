import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { useInView } from "@/hooks/useInView";

type Variant = "up" | "fade" | "left" | "right" | "scale";

type Props = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  variant?: Variant;
  once?: boolean;
  style?: CSSProperties;
};

export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  variant = "up",
  once = true,
  style,
}: Props) {
  const { ref, inView } = useInView<HTMLElement>({ once });

  return (
    <Tag
      ref={ref}
      className={clsx(
        "reveal",
        `reveal-${variant}`,
        inView && "is-visible",
        className,
      )}
      style={{
        ...style,
        transitionDelay: delay ? `${delay}ms` : undefined,
      }}
    >
      {children}
    </Tag>
  );
}
