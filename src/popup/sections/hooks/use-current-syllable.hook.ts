import { useEffect, useState } from "react";

export function useCurrentSyllable(): string | null {
  const [syllable, setSyllable] = useState<string | null>(null);

  useEffect(() => {
    if (!chrome.runtime) return;

    const interval = setInterval(async () => {
      const response = await chrome.runtime.sendMessage({
        type: "GET_SYLLABLE",
      });
      setSyllable((s) => (s !== response ? response : s));
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return syllable;
}
