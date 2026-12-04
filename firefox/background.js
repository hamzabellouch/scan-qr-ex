const api = globalThis.browser ?? globalThis.chrome;

// On icon click: inject the library and selection script into the current tab
api.action.onClicked.addListener(async (tab) => {
  try {
    await api.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["jsQR.js", "content.js"]
    });
  } catch (e) {
    console.warn("Cannot inject into this page:", e);
  }
});

// Request a screenshot of the visible tab
api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "capture") {
    const windowId = sender.tab?.windowId;
    if (windowId === undefined) {
      sendResponse({ error: "No tab context" });
      return false;
    }
    api.tabs.captureVisibleTab(windowId, { format: "png" })
      .then((dataUrl) => sendResponse({ dataUrl }))
      .catch((err) => sendResponse({ error: String(err) }));
    return true; // async response
  }
});
