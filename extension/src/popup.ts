const status = document.querySelector<HTMLParagraphElement>("#status");
const button = document.querySelector<HTMLButtonElement>("#open");
void chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => { if(status) status.textContent = tab?.url ? "Murmur is ready to listen on this page. It stays hidden until a room ignites." : "Open a webpage to use Murmur."; });
button?.addEventListener("click", () => { void chrome.runtime.openOptionsPage(); window.close(); });
