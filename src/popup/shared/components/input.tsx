import type { ComponentPropsWithRef } from "react";
import { cn } from "../utils";

type InputProps = ComponentPropsWithRef<"input">;

export function Input({ className, ...props }: InputProps) {
  return <input className={cn("border-2 rounded-lg", className)} {...props} />;
}
