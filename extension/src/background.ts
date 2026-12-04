chrome.runtime.onInstalled.addListener(() => { void chrome.storage.local.set({ installedAt: Date.now() }); });
chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => { if (message?.type === "MURMUR_PAGE_INFO") sendResponse({ ok: true, url: message.url, title: message.title }); return true; });
