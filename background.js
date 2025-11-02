chrome.runtime.onInstalled.addListener(() => {
  console.log("Overclok installed");
  chrome.storage.local.set({ autofillKeys: {} });
});

// Handle messages from popup or content script
chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
  if (req.action === "getKeys") {
    chrome.storage.local.get("autofillKeys", (data) => {
      sendResponse(data.autofillKeys);
    });
    return true; // keep message channel open
  }

  if (req.action === "setKeys") {
    chrome.storage.local.set({ autofillKeys: req.keys }, () => {
      console.log("Keys updated:", req.keys);
      sendResponse({ success: true });
    });
    return true;
  }
});
