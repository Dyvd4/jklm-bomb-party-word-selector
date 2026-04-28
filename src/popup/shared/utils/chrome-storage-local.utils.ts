export function getStorage<TReturnType>(
  key: string,
): Promise<TReturnType | undefined> {
  return new Promise((res) => {
    chrome.storage.local.get([key], (result) => {
      res(result[key] as TReturnType);
    });
  });
}
