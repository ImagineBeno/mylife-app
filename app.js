const NEEDS_DEFAULT = [
  ["bladder","Blase","♧",8],["fun","Spaß","☺",8],["hunger","Hunger","叉",7],
  ["social","Sozial","●",8],["energy","Energie","ϟ",8],["hygiene","Hygiene","✧",8]
];
const SKILL_NAMES = [
["Charisma","Sozial"],["Comedy","Kreativ"],["Kochen","Alltag"],["Angeln","Natur"],["Fitness","Körper"],
["Gärtnern","Natur"],["Gourmetküche","Alltag"],["Gitarre","Musik"],["Geschicklichkeit","Alltag"],
["Logik","Wissen"],["Schelm","Sozial"],["Mixen","Alltag"],["Malen","Kreativ"],["Klavier","Musik"],
["Fotografie","Kreativ"],["Programmieren","Wissen"],["Raketenwissenschaft","Wissen"],["Videospiele","Wissen"],
["Violine","Musik"],["Schreiben","Kreativ"],["Kräuterkunde","Natur"],["Backen","Alltag"],["Wellness","Körper"],
["DJ-Mixen","Musik"],["Tanzen","Körper"],["Singen","Musik"],["Orgel","Musik"],["Vampirkunde","Wissen"],
["Bowling","Körper"],["Elternsein","Sozial"],["Tiererziehung","Tiere"],["Tierarzt","Tiere"],
["Archäologie","Wissen"],["Selvadoradianische Kultur","Wissen"],["Blumenbinden","Kreativ"],
["Schauspiel","Kreativ"],["Medienproduktion","Kreativ"],["Forschung & Debatte","Wissen"],
["Robotik","Wissen"],["Fabrikation","Kreativ"],["Saftbrauen","Alltag"],["Stricken","Kreativ"],
["Klettern","Körper"],["Skifahren","Körper"],["Snowboarden","Körper"],["Medium","Wissen"],
["Kreuzstich","Kreativ"],["Unternehmertum","Wissen"],["Reiten","Tiere"],["Nektarherstellung","Alltag"],
["Edelsteinkunde","Wissen"],["Romantik","Sozial"],["Thanatologie","Wissen"],["Töpfern","Kreativ"],
["Tätowieren","Kreativ"],["Bogenschießen","Körper"],["Tauchen","Körper"],["Entomologie","Natur"],
["Papierkunst","Kreativ"],["Apotheke","Wissen"],["Natürliches Leben","Natur"],["Schwertkampf","Körper"]
];
const read = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
let needs = read("mylife-needs", NEEDS_DEFAULT.map(([id,name,symbol,value])=>({id,name,symbol,value})));
let skills = read("mylife-skills", SKILL_NAMES.map(([name,category])=>({id:crypto.randomUUID(),name,category,level:1,custom:false})));
let category = "Alle";
let deferredPrompt = null;
const $ = id => document.getElementById(id);
function save(){localStorage.setItem("mylife-needs",JSON.stringify(needs));localStorage.setItem("mylife-skills",JSON.stringify(skills));}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1900);}
function renderNeeds(){
 $("needsList").innerHTML=needs.map((n,i)=>`<article class="need-card">
  <div class="need-top"><span class="need-icon">${esc(n.symbol)}</span><span class="need-name">${esc(n.name)}</span><span class="value" id="need-value-${i}">${n.value}/10</span></div>
  <div class="meter"><div class="meter-fill" id="need-fill-${i}" style="width:${n.value*10}%"></div></div>
  <input aria-label="${esc(n.name)} einstellen" type="range" min="0" max="10" step="1" value="${n.value}" data-need="${i}">
 </article>`).join("");
 document.querySelectorAll("[data-need]").forEach(el=>el.addEventListener("input",e=>{
  const i=+e.target.dataset.need;needs[i].value=+e.target.value;
  $(`need-value-${i}`).textContent=`${needs[i].value}/10`;
  $(`need-fill-${i}`).style.width=`${needs[i].value*10}%`;save();renderStats();
 }));
}
function renderFilters(){
 const cats=["Alle",...new Set(skills.map(s=>s.category).sort((a,b)=>a.localeCompare(b,"de")))];
 $("categoryFilters").innerHTML=cats.map(c=>`<button class="filter ${c===category?"active":""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
 document.querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.cat;renderFilters();renderSkills();}));
}
function renderSkills(){
 const query=$("search").value.trim().toLocaleLowerCase("de");
 const list=skills.filter(s=>(category==="Alle"||s.category===category)&&s.name.toLocaleLowerCase("de").includes(query)).sort((a,b)=>a.name.localeCompare(b.name,"de"));
 $("skillsList").innerHTML=list.length?list.map(s=>`<article class="skill-card">
  <div class="skill-head"><div><div class="skill-name">${esc(s.name)}</div><div class="skill-category">${esc(s.category)}</div></div><div class="level">Level ${s.level}/10</div></div>
  <div class="skill-meter"><div class="meter-fill" style="width:${s.level*10}%"></div></div>
  <div class="skill-controls"><input type="range" min="1" max="10" step="1" value="${s.level}" aria-label="Level für ${esc(s.name)}" data-skill="${s.id}">${s.custom?`<button class="delete-skill" data-delete="${s.id}">Entfernen</button>`:""}</div>
 </article>`).join(""):'<div class="note">Keine passende Fähigkeit gefunden.</div>';
 document.querySelectorAll("[data-skill]").forEach(el=>el.addEventListener("input",e=>{
  const s=skills.find(x=>x.id===e.target.dataset.skill);if(s){s.level=+e.target.value;save();renderSkills();renderStats();}
 }));
 document.querySelectorAll("[data-delete]").forEach(el=>el.addEventListener("click",e=>{
  skills=skills.filter(s=>s.id!==e.target.dataset.delete);save();renderFilters();renderSkills();renderStats();toast("Eigene Fähigkeit entfernt");
 }));
}
function renderStats(){
 const avgNeeds=needs.reduce((a,n)=>a+n.value,0)/Math.max(needs.length,1);
 const avgSkills=skills.reduce((a,s)=>a+s.level,0)/Math.max(skills.length,1);
 const cards=[["Bedürfnisse",`${avgNeeds.toFixed(1).replace(".",",")}/10`,"Durchschnitt aus sechs Werten"],["Fähigkeiten",skills.length,"Eingetragene Skills"],["Skill-Level",`${avgSkills.toFixed(1).replace(".",",")}/10`,"Durchschnitt aller Skills"]];
 $("statsCards").innerHTML=cards.map(c=>`<article class="stat-card"><div class="stat-label">${c[0]}</div><div class="stat-number">${c[1]}</div><div class="stat-detail">${c[2]}</div></article>`).join("");
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{
 document.querySelectorAll(".tab,.panel").forEach(x=>x.classList.remove("active"));
 btn.classList.add("active");$(btn.dataset.tab).classList.add("active");
}));
$("search").addEventListener("input",renderSkills);
$("addSkillBtn").addEventListener("click",()=>$("addDialog").showModal());
$("addForm").addEventListener("submit",e=>{
 e.preventDefault();const name=$("skillName").value.trim();if(!name)return;
 if(skills.some(s=>s.name.toLocaleLowerCase("de")===name.toLocaleLowerCase("de"))){toast("Diese Fähigkeit gibt es bereits.");return;}
 skills.push({id:crypto.randomUUID(),name,category:$("skillCategory").value,level:1,custom:true});
 save();$("addDialog").close();$("addForm").reset();category="Alle";renderFilters();renderSkills();renderStats();toast("Fähigkeit hinzugefügt");
});
$("resetBtn").addEventListener("click",()=>{
 if(confirm("Wirklich alle Bedürfnisse und Skills auf Anfang zurücksetzen?")){
  needs=NEEDS_DEFAULT.map(([id,name,symbol,value])=>({id,name,symbol,value}));
  skills=SKILL_NAMES.map(([name,category])=>({id:crypto.randomUUID(),name,category,level:1,custom:false}));
  save();renderNeeds();renderFilters();renderSkills();renderStats();toast("Daten zurückgesetzt");
 }
});
renderNeeds();renderFilters();renderSkills();renderStats();

window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false;});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();deferredPrompt=null;$("installBtn").hidden=true;});
if("serviceWorker" in navigator && location.protocol!=="file:"){
 window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
