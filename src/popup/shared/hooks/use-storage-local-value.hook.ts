import { useEffect, useRef, useState } from "react";
import { getStorage } from "../utils";

export function useStorageLocalValue<TValue>(
  key: string,
  initialValue: TValue,
) {
  const [value, setValue] = useState(initialValue);
  const isHydrated = useRef(false);

  useEffect(() => {
    if (!chrome.storage) return;

    const load = async () => {
      const val = await getStorage<TValue>(key);
      if (val != null) setValue(val);
      isHydrated.current = true;
    };

    load();
  }, [key]);

  useEffect(() => {
    if (!chrome.storage || !isHydrated.current) return;

    chrome.storage.local.set({
      [key]: value,
    });
  }, [key, value]);

  return [value, setValue] as const;
}
