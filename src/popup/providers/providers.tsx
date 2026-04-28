import type { PropsWithChildren } from "react";
import { QueryClientProvider } from "./query-client.provider";

type ProvidersProps = PropsWithChildren<object>;

export function Providers({ children }: ProvidersProps) {
  return <QueryClientProvider>{children}</QueryClientProvider>;
}
