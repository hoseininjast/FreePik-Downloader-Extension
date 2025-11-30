
chrome.runtime.onMessage.addListener((request) => {
  if (request.type === 'Link') {
    chrome.tabs.create({ url: request.Link });
  }
})
