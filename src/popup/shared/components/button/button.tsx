import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils";
import styles from "./button.module.css";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        styles.button,
        "py-1 px-2.5 rounded-lg border-2 h-fit",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
