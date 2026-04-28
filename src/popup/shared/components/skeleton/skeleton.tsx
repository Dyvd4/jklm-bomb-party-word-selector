import type { ComponentProps } from "react";
import { cn } from "../../utils";

type SkeletonProps = ComponentProps<"div">;

export function Skeleton({ children, className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn("animate-pulse bg-gray-300 rounded-sm w-fit", className)}
      {...props}
    >
      <div className="invisible">{children}</div>
    </div>
  );
}
