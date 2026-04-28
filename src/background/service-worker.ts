let syllable: string | null = null;

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  console.log(`Receiving message type ${message.type}`);
  if (message.type === "SET_SYLLABLE") {
    syllable = message.data.syllable;
  }
  if (message.type === "GET_SYLLABLE") {
    sendResponse(syllable);
  }
});
