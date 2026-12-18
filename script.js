/* ONLINE UQUB - Telegram-only. No ticket data is saved in browser storage. */
(() => {
"use strict";
const $ = id => document.getElementById(id);
const API = window.UQUB_CONFIG?.WORKER_URL || "";
const KEY = "uqub_admin_token";
const token = () => sessionStorage.getItem(KEY) || "";
function say(el, text, ok=false) { if(el){el.textContent=text;el.style.color=ok?"#047857":"#b91c1c";} }
async function call(action, data={}, auth=true) {
 if(!API || API.includes("PASTE_YOUR")) throw new Error("config.js keessatti Worker URL galchi.");
 const headers={"Content-Type":"application/json"};
 if(auth && token()) headers.Authorization="Bearer "+token();
 const r=await fetch(API,{method:"POST",headers,body:JSON.stringify({action,...data})});
 const out=await r.json().catch(()=>({}));
 if(!r.ok || !out.ok) throw new Error(out.error||"Tajaajilli hin milkoofne.");
 return out;
}
const login=$("loginForm");
if(login) login.addEventListener("submit",async e=>{
 e.preventDefault(); const btn=login.querySelector("button"); btn.disabled=true;
 say($("loginMessage"),"Mirkaneessaa jira...",true);
 try { const out=await call("login",{pin:$("adminPin").value.trim()},false);
 sessionStorage.setItem(KEY,out.token); location.href="homepage.html";
 } catch(err){say($("loginMessage"),err.message);} finally{btn.disabled=false;}
});
const create=$("createTicketForm");
if(create) create.addEventListener("submit",async e=>{
 e.preventDefault(); const f=new FormData(create);
 const title=String(f.get("ticket_title")||"").trim(), description=String(f.get("ticket_description")||"").trim();
 const quantity=Math.floor(Number(f.get("ticket_quantity"))), expiryDate=String(f.get("expiry_date")||"");
 if(!title||!description||!Number.isInteger(quantity)||quantity<1||!expiryDate){alert("Odeeffannoo hundaa sirriitti guuti.");return;}
 const btn=create.querySelector('[type="submit"]');btn.disabled=true;
 try{await call("create",{title,description,quantity,expiryDate});alert("Ticket uumameera; Telegram Group irratti ergameera.");create.reset();location.href="homepage.html";}
 catch(err){alert("Erguun hin milkoofne: "+err.message);}finally{btn.disabled=false;}
});
const assign=$("assignBtn");
if(assign) assign.addEventListener("click",async()=>{
 const numbers=($("ticketNumber")?.value||"").split(",").map(x=>x.trim()).filter(Boolean);
 const mobile=($("mobileNumber")?.value||"").trim(), msg=$("assignMessage");
 if(!numbers.length)return say(msg,"Ticket number galchi.");
 if(!/^(\+?\d{9,15})$/.test(mobile.replace(/[\s-]/g,"")))return say(msg,"Mobile number sirrii galchi.");
 assign.disabled=true;
 try{await call("assignment",{ticketNumbers:numbers,mobile});say(msg,"Ticket assignment Telegram Group irratti ergameera.",true);
 if($("successTicket"))$("successTicket").textContent=numbers.join(", ");
 if($("successMobile"))$("successMobile").textContent=mobile;
 if($("successBox"))$("successBox").style.display="flex";
 $("ticketNumber").value="";$("mobileNumber").value="";
 }catch(err){say(msg,err.message);}finally{assign.disabled=false;}
});
const edit=$("editBtn");
if(edit) edit.addEventListener("click",async()=>{
 const ticketNumber=($("editTicketNumber")?.value||"").trim(),mobile=($("editMobile")?.value||"").trim(),msg=$("editMessage");
 if(!ticketNumber||!/^(\+?\d{9,15})$/.test(mobile.replace(/[\s-]/g,"")))return say(msg,"Ticket number fi mobile sirrii galchi.");
 edit.disabled=true;try{await call("edit",{ticketNumber,mobile});say(msg,"Jijjiiramni Telegram Group irratti galmaa'eera.",true);}
 catch(err){say(msg,err.message);}finally{edit.disabled=false;}
});
const manual=$("sendTelegramBtn");
if(manual) manual.addEventListener("click",async()=>{
 const input=$("telegramMessage"),text=(input?.value||"").trim(),status=$("telegramMessageStatus");
 if(!text)return say(status,"Ergaa barreessi.");manual.disabled=true;
 try{await call("manual",{message:text});say(status,"Ergaan Telegram Group irratti ergameera.",true);input.value="";}
 catch(err){say(status,err.message);}finally{manual.disabled=false;}
});
window.closeSuccess=()=>{if($("successBox"))$("successBox").style.display="none";};
})();
