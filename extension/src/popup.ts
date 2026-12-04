const status = document.querySelector<HTMLParagraphElement>("#status");
const button = document.querySelector<HTMLButtonElement>("#open");
void chrome.tabs.query({ active: true, currentWindow: true }).then(([tab]) => { if(status) status.textContent = tab?.url ? "This page is ready for a Flash Room. Rooms appear when enough people are here together." : "Open a webpage to use Murmur."; });
button?.addEventListener("click", async () => { const [tab] = await chrome.tabs.query({active:true,currentWindow:true}); if(tab?.id) await chrome.tabs.sendMessage(tab.id,{type:"MURMUR_TOGGLE"}).catch(()=>undefined); window.close(); });
