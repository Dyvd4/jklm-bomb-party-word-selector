import React, { useRef, useState, type ComponentPropsWithoutRef } from "react";
import { FaCheck, FaCopy } from "react-icons/fa";
import { cn } from "../../utils";

type CopyableProps = ComponentPropsWithoutRef<"div">;

export function Copyable({
  className,
  onClick: propsOnClick,
  children,
}: CopyableProps) {
  const container = useRef<HTMLDivElement>(null);
  const [toggled, setToggled] = useState(false);
  const timeoutRef = useRef<number>(null);

  const onClick = async (evt: React.MouseEvent<HTMLDivElement>) => {
    propsOnClick?.(evt);

    if (container.current == null) return;
    setToggled(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setToggled(false);
    }, 3000);

    await navigator.clipboard.write([
      new ClipboardItem({
        ["text/plain"]: container.current.innerText,
      }),
    ]);
  };

  return (
    <div
      ref={container}
      className={cn("flex items-center gap-1 hover:cursor-pointer", className)}
      onClick={onClick}
    >
      <div>{children}</div>
      <div className="mt-0.5">
        {!toggled && <FaCopy />}
        {toggled && <FaCheck />}
      </div>
    </div>
  );
}
