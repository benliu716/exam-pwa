const Q=[
{subject:"計算機原理",q:"CPU 中負責進行算術與邏輯運算的主要單元是？",o:["控制單元","算術邏輯單元","快取記憶體","暫存器"],a:1,e:"算術邏輯單元（ALU）負責算術與邏輯運算。"},
{subject:"計算機原理",q:"若一個位元組（byte）由 8 個位元（bit）組成，4 bytes 等於多少 bits？",o:["12","24","32","64"],a:2,e:"4 × 8 = 32 bits。"},
{subject:"網路概論",q:"DNS 最主要的功能是？",o:["將網域名稱解析為 IP 位址","加密所有封包","分配 MAC 位址","壓縮網頁"],a:0,e:"DNS 負責名稱解析，例如把網域名稱對應到 IP 位址。"},
{subject:"網路概論",q:"在 TCP/IP 模型中，TCP 最主要提供哪一類服務？",o:["可靠的連線導向傳輸","實體訊號傳輸","網域名稱解析","檔案壓縮"],a:0,e:"TCP 提供可靠、連線導向的傳輸服務。"},
{subject:"英文",q:"Choose the best word: The server is unavailable, so users cannot ___ the website.",o:["access","accessing","accessed","accesses"],a:0,e:"After modal/infinitive 'cannot', use the base form 'access'."}
];
const E=[
{subject:"資訊管理",q:"說明雲端運算的主要服務模式，並比較其使用情境。",rub:["是否涵蓋主要服務模式","各模式定義是否正確","是否有比較或實例","條理與完整性"]},
{subject:"程式設計",q:"請說明如何設計一個程式，輸入多個整數後找出最大值，並注意空集合或輸入邊界。",rub:["流程是否正確","初始化與邊界條件","迴圈/比較邏輯","表達清楚"]},
{subject:"國文",q:"請以「科技與人的距離」為題，寫一篇短文，說明你的觀察與看法。",rub:["立意","結構","論述與例證","文字表達"]}
];
let state=JSON.parse(localStorage.getItem("ginfo")||'{"wrong":[],"stars":[],"answered":0,"correct":0,"by":{}}');
let current=[],idx=0,selected=null,answered=false,currentKey="";
function save(){localStorage.setItem("ginfo",JSON.stringify(state))}
function show(id){document.querySelectorAll(".screen").forEach(x=>x.classList.remove("active"));document.getElementById(id).classList.add("active");if(id==="wrong")renderWrong();if(id==="stats")renderStats();if(id==="essay")newEssay()}
function startMCQ(s){current=Q.filter(x=>x.subject===s).sort(()=>Math.random()-.5);idx=0;show("mcq");renderMCQ()}
function renderMCQ(){let x=current[idx];currentKey=x.subject+"|"+x.q;selected=null;answered=false;document.getElementById("mcqSubject").textContent=x.subject;document.getElementById("mcqNo").textContent=`${idx+1} / ${current.length}`;document.getElementById("mcqQ").textContent=x.q;document.getElementById("feedback").innerHTML="";document.getElementById("nextBtn").disabled=true;document.getElementById("options").innerHTML=x.o.map((v,i)=>`<button class="opt" onclick="answer(${i})">${String.fromCharCode(65+i)}. ${v}</button>`).join("");}
function answer(i){if(answered)return;answered=true;selected=i;let x=current[idx],ok=i===x.a;document.querySelectorAll(".opt").forEach((b,n)=>{if(n===x.a)b.classList.add("correct");if(n===i&&!ok)b.classList.add("wrong")});document.getElementById("feedback").innerHTML=`<div class="card"><b>${ok?"✅ 答對":"❌ 答錯"}</b><p>${x.e}</p></div>`;document.getElementById("nextBtn").disabled=false;state.answered++;if(ok)state.correct++;else if(!state.wrong.includes(currentKey))state.wrong.push(currentKey);state.by[x.subject]??={a:0,c:0};state.by[x.subject].a++;if(ok)state.by[x.subject].c++;save();}
function nextMCQ(){if(idx<current.length-1){idx++;renderMCQ()}else show("stats")}
function toggleStar(){let i=state.stars.indexOf(currentKey);if(i<0)state.stars.push(currentKey);else state.stars.splice(i,1);save()}
function renderWrong(){let arr=state.wrong;document.getElementById("wrongList").innerHTML=arr.length?arr.map(k=>{let [s,q]=k.split("|");return `<div class="card"><span class="pill">${s}</span><p>${q}</p></div>`}).join(""):`<div class="card">目前沒有錯題，繼續保持！</div>`}
function renderStats(){let pct=state.answered?Math.round(state.correct/state.answered*100):0;let html=`<div class="card"><div class="score">${pct}%</div><div class="muted">整體選擇題正確率｜${state.correct} / ${state.answered}</div><div class="bar"><i style="width:${pct}%"></i></div></div>`;for(let [s,v] of Object.entries(state.by)){let p=Math.round(v.c/v.a*100);html+=`<div class="card"><div class="row"><b>${s}</b><span>${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div><p class="muted">${v.c} / ${v.a}</p></div>`}document.getElementById("statsBox").innerHTML=html}
function newEssay(){let s=document.getElementById("essaySubject").value||"資訊管理";let arr=E.filter(x=>x.subject===s);let x=arr[Math.floor(Math.random()*arr.length)];document.getElementById("essayQ").textContent=x.q;document.getElementById("essayResult").innerHTML="";document.getElementById("essayAns").value="";document.getElementById("essayResult").dataset.rub=JSON.stringify(x.rub)}
function gradeEssay(){let a=document.getElementById("essayAns").value.trim();if(!a){alert("請先作答");return}let rub=JSON.parse(document.getElementById("essayResult").dataset.rub||"[]");let len=a.length;let base=len<40?35:len<100?60:len<180?75:85;let score=Math.min(100,base+Math.floor(Math.random()*8));document.getElementById("essayResult").innerHTML=`<div class="card"><div class="score">${score}</div><b>練習評估（非正式考試分數）</b><p>文字長度：${len} 字</p><p>評分面向：${rub.join("、")}</p><p class="muted">這是本機版評分規準示範，不等同正式閱卷。正式 AI 評分可在後續接 API，再依歷屆參考答案與 rubric 評估。</p></div>`}
function resetData(){if(confirm("確定清除所有本機紀錄？")){localStorage.removeItem("ginfo");location.reload()}}
document.getElementById("jsonFile").addEventListener("change",e=>{let f=e.target.files[0];if(!f)return;let r=new FileReader();r.onload=()=>{try{let x=JSON.parse(r.result);if(!Array.isArray(x))throw 0;Q.push(...x);alert(`已匯入 ${x.length} 題。`)}catch{alert("JSON 格式錯誤")}};r.readAsText(f)});
let deferred;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;document.getElementById("installBtn").style.display="block"});
document.getElementById("installBtn").onclick=async()=>{if(deferred){deferred.prompt();await deferred.userChoice;deferred=null}};
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js");
show("home");