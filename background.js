chrome.runtime.onInstalled.addListener(() => {
    console.log('Extension installed');
});

// Keep service worker active
chrome.runtime.onConnect.addListener(function() {});