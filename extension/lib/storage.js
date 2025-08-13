export async function saveResult(item) {
  return new Promise((resolve) => {
    chrome.storage.local.get(['history'], (data) => {
      const history = data.history || [];
      history.unshift(item);
      chrome.storage.local.set({ history }, () => {
        resolve();
      });
    });
  });
}

export async function getHistory() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['history'], (data) => {
      resolve(data.history || []);
    });
  });
}
