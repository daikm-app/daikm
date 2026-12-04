/* ===== iPhone app (WKWebView) bridge — message handler "noor" ===== */
(function(){try{const h=window.webkit&&window.webkit.messageHandlers&&window.webkit.messageHandlers.noor;if(!h)return;
  window.__ios=1;try{document.documentElement.classList.add("ios")}catch(e){}
  const post=o=>{try{h.postMessage(o)}catch(e){}};
  const V=()=>window.__iosVoices||[];
  const hasV=lg=>{lg=String(lg||"ar");return V().some(v=>v===lg||v.indexOf(lg+"-")===0)};
  window.NoorTTS={speak:(t,l)=>{const lg=String(l||"ar");if(!hasV(lg))return false;post({a:"speak",t:String(t),l:lg});return true},stop:()=>post({a:"stop"}),has:lg=>hasV(lg)};
  window.NoorCompass={start:()=>post({a:"compassStart"}),stop:()=>post({a:"compassStop"})};
  window.NoorGeo={get:()=>post({a:"geo"})};
  window.NoorAdhan={schedule:(j,c)=>post({a:"adhanSchedule",list:String(j||"[]"),city:String(c||"")}),test:k=>post({a:"adhanTest",k:String(k||"")}),stopTest:()=>post({a:"adhanStop"}),permissions:()=>post({a:"notifAsk"}),widget:j=>post({a:"widget",j:String(j||"")})};
  window.NoorShare={text:t=>post({a:"share",t:String(t||"")})};
  window.NoorFile={save:(n,t)=>{post({a:"fileSave",n:String(n||"daikm.json"),t:String(t||"")});return true},open:()=>post({a:"fileOpen"})};
  window.NoorNet={get:(u,id)=>post({a:"net",u:String(u),id:String(id)})};
  window.NoorUI={bar:c=>post({a:"bar",c:String(c||"")}),playing:(on,l)=>post({a:"playing",on:!!on,l:String(l||"")})};
}catch(e){}})();
