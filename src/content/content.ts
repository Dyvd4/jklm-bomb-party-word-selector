function typeWrite(
  input: HTMLInputElement,
  value: string,
  idx = 0,
  speed = 150,
  onDone?: () => void,
) {
  const chars = value.split("");
  const char = chars[idx];

  if (idx === 0) input.value = "";

  if (idx > chars.length - 1) {
    onDone?.();
    return;
  }

  input.value += char;
  input.dispatchEvent(
    new Event("input", {
      bubbles: true,
    }),
  );

  setTimeout(() => {
    typeWrite(input, value, idx + 1, speed, onDone);
  }, speed);
}

function main() {
  if (window === window.top) {
    console.log("Top window. Exiting...");
    return;
  }

  console.log("Content script initializing...");

  let isTypeWriting = false;

  chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "WORD") {
      const input = document.querySelector<HTMLInputElement>(".selfTurn input");

      if (input == null) {
        throw new Error("Input not found. Couldn't set word.");
      }

      if (!isTypeWriting) {
        typeWrite(input, message.data.word, 0, 150, () => {
          isTypeWriting = false;
        });
        isTypeWriting = true;
      }
    }
  });

  let latestSyllable: string | null = null;

  setInterval(async () => {
    const syllableElement = document.querySelector(".syllable");

    if (
      syllableElement != null &&
      !!syllableElement.textContent &&
      syllableElement.textContent !== latestSyllable
    ) {
      latestSyllable = syllableElement.textContent;
      await chrome.runtime.sendMessage({
        type: "SET_SYLLABLE",
        data: { syllable: syllableElement.textContent },
      });
    }
  }, 1000);
}

main();
