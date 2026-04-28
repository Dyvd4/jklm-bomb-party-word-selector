import { useEffect, useRef } from "react";

export function useCurrentTab() {
  const tabIdRef = useRef<number>(null);

  const sendWord = async (word: string) => {
    if (tabIdRef.current == null) throw new Error("Tab not ready yet");
    await chrome.tabs.sendMessage(tabIdRef.current, {
      type: "WORD",
      data: { word },
    });
  };

  useEffect(() => {
    if (!chrome.tabs) return;

    (async () => {
      try {
        const [currentTab] = await chrome.tabs.query({
          active: true,
          currentWindow: true,
        });

        if (currentTab.id == null)
          throw new Error("Missing tab id of current active tab");

        tabIdRef.current = currentTab.id;
      } catch (e) {
        console.error("Failed to get tab:", e);
      }
    })();
  }, []);

  return {
    sendWord,
  };
}
