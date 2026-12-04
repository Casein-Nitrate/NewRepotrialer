const urlInput=document.querySelector<HTMLInputElement>("#url");
const keyInput=document.querySelector<HTMLInputElement>("#key");
const status=document.querySelector<HTMLParagraphElement>("#status");
void chrome.storage.local.get(["supabaseUrl","supabaseAnonKey"]).then(v=>{if(urlInput)urlInput.value=String(v.supabaseUrl||"");if(keyInput)keyInput.value=String(v.supabaseAnonKey||"");});
document.querySelector("#save")?.addEventListener("click",async()=>{const url=urlInput?.value.trim()||"";const key=keyInput?.value.trim()||"";if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)||!key){if(status)status.textContent="Enter a valid Supabase URL and anon key.";return;}await chrome.storage.local.set({supabaseUrl:url,supabaseAnonKey:key});if(status)status.textContent="Saved. Reload your open tabs to start Murmur.";});
