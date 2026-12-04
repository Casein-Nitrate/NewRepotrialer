import { createClient } from "@supabase/supabase-js";
import { IGNITE_THRESHOLD, FADE_GRACE_SECONDS, HEARTBEAT_SECONDS, MAX_MESSAGE_CHARS } from "../../src/lib/core/constants";
import { pageKey } from "../../src/lib/core/pagekey";

type Config = { supabaseUrl?: string; supabaseAnonKey?: string };
void (async () => {
const config = await chrome.storage.local.get(["supabaseUrl","supabaseAnonKey"]) as Config;
if (!config.supabaseUrl || !config.supabaseAnonKey || !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(config.supabaseUrl)) {
  // Deliberately silent until configured and a room actually ignites.
} else if (location.protocol === "http:" || location.protocol === "https:") {
  const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey, { auth: { persistSession: true, autoRefreshToken: true, storage: { getItem: async (key: string) => (await chrome.storage.local.get(key))[key] ?? null, setItem: async (key: string, value: string) => { await chrome.storage.local.set({ [key]: value }); }, removeItem: async (key: string) => { await chrome.storage.local.remove(key); } } } });
  const key = await pageKey(location.href);
  const auth = await supabase.auth.getSession();
  if (!auth.data.session) await supabase.auth.signInAnonymously();
  const user = (await supabase.auth.getUser()).data.user;
  if (user) {
    const pulse = supabase.channel(`pulse:${key}`, { config: { private: true, presence: { key: user.id } } });
    let room: ReturnType<typeof supabase.channel> | null = null;
    let panel: HTMLDivElement | null = null;
    let shadowRoot: ShadowRoot | null = null;
    let fadeTimer: number | null = null;
    let joined = false;
    const renderCount = async () => {
      const count = Object.keys(pulse.presenceState()).length;
      if (count >= IGNITE_THRESHOLD) {
        if (fadeTimer) clearTimeout(fadeTimer);
        if (!joined) {
          joined = true;
          const { error: joinError } = await supabase.functions.invoke("join-room", { body: { page_key: key } });
          if (joinError) { joined = false; return; }
          room = supabase.channel(`room:${key}`, { config: { private: true } });
          room.on("broadcast", { event: "message" }, ({ payload }) => appendMessage(payload as Record<string,string>));
          await room.subscribe();
        }
        showPanel(count);
      } else if (joined && !fadeTimer) {
        fadeTimer = setTimeout(() => { panel?.remove(); panel = null; shadowRoot = null; joined = false; void room?.unsubscribe(); room = null; fadeTimer = null; }, FADE_GRACE_SECONDS * 1000);
      }
    };
    const appendMessage = (payload: Record<string,string>) => {
      if (!panel) return;
      const list = shadowRoot?.querySelector(".messages");
      if (!list) return;
      const line = document.createElement("p"); line.className = "message";
      const name = document.createElement("b"); name.textContent = payload.sender_name || "someone";
      const text = document.createElement("span"); text.textContent = payload.text || "";
      line.append(name,text); list.append(line); list.scrollTop = list.scrollHeight;
    };
    const showPanel = (count: number) => {
      if (!panel) {
        panel = document.createElement("div"); panel.style.cssText = "all:initial;position:fixed;right:18px;bottom:18px;z-index:2147483647";
        const shadow = panel.attachShadow({mode:"closed"}); shadowRoot = shadow;
        const style = document.createElement("style"); style.textContent = `:host{all:initial;font-family:Arial}section{width:300px;background:#171714;color:#f5f2eb;border:1px solid #ffffff35;box-shadow:0 8px 40px #0009;padding:14px;border-radius:12px}header{display:flex;justify-content:space-between;align-items:center;font-size:13px;font-weight:bold}header span{color:#d7ff64;font-size:10px} .messages{height:150px;overflow:auto;margin:12px 0}.message{font:12px Arial;color:#eee;margin:8px 0;overflow-wrap:anywhere}.message b{color:#d7ff64;margin-right:7px}form{display:flex;gap:6px}input{min-width:0;flex:1;background:#25251f;color:white;border:1px solid #444;padding:9px;border-radius:6px}button{background:#d7ff64;color:#111;border:0;padding:9px 11px;border-radius:6px;font-weight:bold;cursor:pointer}.hint{color:#888;font-size:10px;margin:8px 0 0}`;
        shadow.append(style);
        const section=document.createElement("section"); section.innerHTML='<header>murmur<span class="count"></span></header><div class="messages" aria-live="polite"></div><form><input maxlength="280" placeholder="Say something…" aria-label="Message"><button>Send</button></form><p class="hint">Here for the moment. Gone when it fades.</p>';
        shadow.append(section);
        section.querySelector("form")?.addEventListener("submit",async event=>{event.preventDefault();const input=section.querySelector("input");const text=input?.value.trim();if(!text||!room)return;const {error}=await supabase.functions.invoke("send-message",{body:{page_key:key,kind:"chat",text:text.slice(0,MAX_MESSAGE_CHARS)}});if(error){const hint=section.querySelector(".hint");if(hint)hint.textContent="Message couldn't be sent. Try again.";return;}if(input)input.value="";});
        document.documentElement.append(panel);
      }
      const countNode=shadowRoot?.querySelector(".count"); if(countNode)countNode.textContent=`${count} here now`;
    };
    pulse.on("presence",{event:"sync"},()=>void renderCount());
    await pulse.subscribe(async status=>{if(status==="SUBSCRIBED"){await pulse.track({user_id:user.id,seen_at:Date.now()});void renderCount();}});
    const heartbeat=window.setInterval(()=>{void pulse.track({user_id:user.id,seen_at:Date.now()});void renderCount();},HEARTBEAT_SECONDS*1000);
    window.addEventListener("pagehide",()=>{window.clearInterval(heartbeat);void pulse.untrack();void room?.unsubscribe();void pulse.unsubscribe();},{once:true});
  }
}

})();
