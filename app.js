/* ================================
國營資訊類刷題王
App JavaScript
================================ */

/* ---------- 題庫 ---------- */

const BANK = {

"114": {
"國文": [],
"英文": [
{
type:"choice",
q:"Choose the best word: The server is unavailable, so users cannot ___ the website.",
o:["access","accessing","accessed","accesses"],
a:0,
e:"After 'cannot', use the base form 'access'."
}
],

```
"計算機原理": [
  {
    type:"choice",
    q:"CPU 中負責進行算術與邏輯運算的主要單元是？",
    o:["控制單元","算術邏輯單元","快取記憶體","暫存器"],
    a:1,
    e:"算術邏輯單元（ALU）負責算術與邏輯運算。"
  },
  {
    type:"choice",
    q:"若一個位元組（byte）由 8 個位元（bit）組成，4 bytes 等於多少 bits？",
    o:["12","24","32","64"],
    a:2,
    e:"4 × 8 = 32 bits。"
  }
],

"網路概論": [
  {
    type:"choice",
    q:"DNS 最主要的功能是？",
    o:[
      "將網域名稱解析為 IP 位址",
      "加密所有封包",
      "分配 MAC 位址",
      "壓縮網頁"
    ],
    a:0,
    e:"DNS 負責名稱解析，例如把網域名稱對應到 IP 位址。"
  },
  {
    type:"choice",
    q:"在 TCP/IP 模型中，TCP 最主要提供哪一類服務？",
    o:[
      "可靠的連線導向傳輸",
      "實體訊號傳輸",
      "網域名稱解析",
      "檔案壓縮"
    ],
    a:0,
    e:"TCP 提供可靠、連線導向的傳輸服務。"
  }
],

"資訊管理": [
  {
    type:"non_choice",
    q:"說明雲端運算的主要服務模式，並比較其使用情境。",
    rub:[
      "是否涵蓋主要服務模式",
      "各模式定義是否正確",
      "是否有比較或實例",
      "條理與完整性"
    ]
  }
],

"程式設計": [
  {
    type:"non_choice",
    q:"請說明如何設計一個程式，輸入多個整數後找出最大值，並注意空集合或輸入邊界。",
    rub:[
      "流程是否正確",
      "初始化與邊界條件",
      "迴圈／比較邏輯",
      "表達清楚"
    ]
  }
]
```

},

"113": {
"國文": [],
"英文": [],
"計算機原理": [],
"網路概論": [],
"資訊管理": [],
"程式設計": []
},

"112": {
"國文": [],
"英文": [],
"計算機原理": [],
"網路概論": [],
"資訊管理": [],
"程式設計": []
}
};

/* ---------- 使用者資料 ---------- */

let state = JSON.parse(
localStorage.getItem("ginfo") ||
'{"wrong":[],"stars":[],"answered":0,"correct":0,"by":{}}'
);

function save(){
localStorage.setItem("ginfo",JSON.stringify(state));
}

/* ---------- 畫面歷史 ---------- */

let historyStack = ["home"];

function show(id, addHistory=true){

document
.querySelectorAll(".screen")
.forEach(x => x.classList.remove("active"));

const target=document.getElementById(id);

if(!target)return;

target.classList.add("active");

if(addHistory){

```
const last=historyStack[historyStack.length-1];

if(last!==id){
  historyStack.push(id);
}
```

}

if(id==="wrong") renderWrong();
if(id==="stats") renderStats();

}

/* ---------- App 返回 ---------- */

function goBack(){

if(historyStack.length<=1){
return;
}

historyStack.pop();

const previous=
historyStack[historyStack.length-1];

show(previous,false);
}

/* Android / 瀏覽器返回 */

window.addEventListener("popstate",()=>{

if(historyStack.length>1){

```
historyStack.pop();

const previous=
  historyStack[historyStack.length-1];

show(previous,false);
```

}

});

/*
每次 App 內畫面切換時，
同步建立瀏覽器 History。
*/

const originalShow=show;

/* ---------- 年份 ---------- */

function getYears(){

return Object.keys(BANK)
.sort((a,b)=>Number(b)-Number(a));

}

/* ---------- 開始練習 ---------- */

function openPractice(){

renderPracticeYears();

show("practice");

}

function renderPracticeYears(){

const box=
document.getElementById("practiceYears");

box.innerHTML=
getYears()
.map(y=>`       <button
        class="year-btn"
        onclick="openSubjects('${y}','practice')"       >
        📅 ${y} 年         <small>資訊類</small>       </button>
    `)
.join("");

}

/* ---------- 歷屆試題 ---------- */

function openPapers(){

renderPaperYears();

show("papers");

}

function renderPaperYears(){

const box=
document.getElementById("paperYears");

box.innerHTML=
getYears()
.map(y=>`       <button
        class="year-btn"
        onclick="openSubjects('${y}','papers')"       >
        📚 ${y} 年         <small>國文・英文・計算機原理・網路概論・資訊管理・程式設計</small>       </button>
    `)
.join("");

}

/* ---------- 年份 → 科目 ---------- */

let selectedYear="114";

function openSubjects(year,from){

selectedYear=year;

document.getElementById("subjectYear").textContent=
`${year} 年`;

renderSubjects();

show("subjects");

}

function renderSubjects(){

const box=
document.getElementById("subjectList");

const subjects=
Object.keys(BANK[selectedYear]);

box.innerHTML=
subjects
.map(subject=>{

```
  const count=
    BANK[selectedYear][subject].length;

  return `
    <button
      class="subject-btn"
      onclick="selectSubject('${subject}')"
    >
      📖 ${subject}
      <small>
        ${count ? `目前 ${count} 題` : "尚未加入題目"}
      </small>
    </button>
  `;

})
.join("");
```

}

/* ---------- 選擇科目 ---------- */

function selectSubject(subject){

const questions=
BANK[selectedYear][subject];

if(!questions.length){

```
alert(
  `${selectedYear} 年「${subject}」目前尚未加入題目。`
);

return;
```

}

const choice=
questions.filter(x=>x.type==="choice");

if(choice.length){

```
startMCQ(selectedYear,subject);

return;
```

}

const essay=
questions.filter(x=>x.type==="non_choice");

if(essay.length){

```
openEssay(selectedYear,subject);
```

}

}

/* ---------- 選擇題 ---------- */

let current=[];
let idx=0;
let selected=null;
let answered=false;
let currentKey="";
let currentYear="";
let currentSubject="";

function startMCQ(year,subject){

currentYear=year;
currentSubject=subject;

current=
BANK[year][subject]
.filter(x=>x.type==="choice")
.slice()
.sort(()=>Math.random()-.5);

idx=0;

show("mcq");

renderMCQ();

}

function renderMCQ(){

const x=current[idx];

if(!x)return;

currentKey=
`${currentYear}|${currentSubject}|${x.q}`;

selected=null;
answered=false;

document.getElementById("mcqSubject").textContent=
`${currentYear}｜${currentSubject}`;

document.getElementById("mcqNo").textContent=
`${idx+1} / ${current.length}`;

document.getElementById("mcqQ").textContent=
x.q;

document.getElementById("feedback").innerHTML="";

document.getElementById("nextBtn").disabled=true;

document.getElementById("options").innerHTML=
x.o
.map((v,i)=>`       <button
        class="opt"
        onclick="answer(${i})"       >
        ${String.fromCharCode(65+i)}. ${v}       </button>
    `)
.join("");

}

/* ---------- 答題 ---------- */

function answer(i){

if(answered)return;

answered=true;
selected=i;

const x=current[idx];
const ok=i===x.a;

document
.querySelectorAll(".opt")
.forEach((b,n)=>{

```
  if(n===x.a)
    b.classList.add("correct");

  if(n===i && !ok)
    b.classList.add("wrong");

});
```

document.getElementById("feedback").innerHTML=`     <div class="card">       <b>${ok ? "✅ 答對" : "❌ 答錯"}</b>       <p>${x.e || ""}</p>     </div>
  `;

document.getElementById("nextBtn").disabled=false;

state.answered++;

if(ok)
state.correct++;

else if(!state.wrong.includes(currentKey))
state.wrong.push(currentKey);

state.by[currentYear+"|"+currentSubject] ??={
a:0,
c:0
};

state.by[currentYear+"|"+currentSubject].a++;

if(ok)
state.by[currentYear+"|"+currentSubject].c++;

save();

}

/* ---------- 下一題 ---------- */

function nextMCQ(){

if(idx<current.length-1){

```
idx++;

renderMCQ();
```

}else{

```
renderStats();

show("stats");
```

}

}

/* ---------- 收藏 ---------- */

function toggleStar(){

const i=
state.stars.indexOf(currentKey);

if(i<0)
state.stars.push(currentKey);

else
state.stars.splice(i,1);

save();

}

/* ---------- 錯題 ---------- */

function renderWrong(){

const arr=
state.wrong;

document.getElementById("wrongList").innerHTML=
arr.length

```
? arr.map(k=>{

    const parts=k.split("|");

    return `
      <div class="card">
        <span class="pill">
          ${parts[0]}｜${parts[1]}
        </span>

        <p>
          ${parts.slice(2).join("|")}
        </p>
      </div>
    `;

  }).join("")

: `
  <div class="card empty">
    目前沒有錯題，繼續保持！
  </div>
`;
```

}

/* ---------- 統計 ---------- */

function renderStats(){

const pct=
state.answered
? Math.round(
state.correct/state.answered*100
)
: 0;

let html=` <div class="card"> <div class="score">${pct}%</div>

```
  <div class="muted">
    整體選擇題正確率｜
    ${state.correct} / ${state.answered}
  </div>

  <div class="bar">
    <i style="width:${pct}%"></i>
  </div>
</div>
```

`;

for(
const [key,v]
of Object.entries(state.by)
){

```
const p=
  Math.round(v.c/v.a*100);

const [year,subject]=key.split("|");

html+=`
  <div class="card">

    <div class="row">
      <b>${year}｜${subject}</b>
      <span>${p}%</span>
    </div>

    <div class="bar">
      <i style="width:${p}%"></i>
    </div>

    <p class="muted">
      ${v.c} / ${v.a}
    </p>

  </div>
`;
```

}

document.getElementById("statsBox").innerHTML=
html;

}

/* ---------- 非選題 ---------- */

function openEssay(year=null,subject=null){

const yearSelect=
document.getElementById("essayYear");

yearSelect.innerHTML=
getYears()
.map(y=>`       <option value="${y}">
        ${y}       </option>
    `)
.join("");

yearSelect.value=
year || getYears()[0];

updateEssaySubjects(subject);

show("essay");

newEssay();

}

function updateEssaySubjects(preferred=null){

const year=
document.getElementById("essayYear").value;

const box=
document.getElementById("essaySubject");

const subjects=
Object.keys(BANK[year])
.filter(s=>
BANK[year][s]
.some(x=>x.type==="non_choice")
);

box.innerHTML=
subjects.length

```
  ? subjects
      .map(s=>`
        <option>${s}</option>
      `)
      .join("")

  : `<option>目前沒有非選題</option>`;
```

if(preferred && subjects.includes(preferred))
box.value=preferred;

}

document
.getElementById("essayYear")
.addEventListener(
"change",
()=>{
updateEssaySubjects();
newEssay();
}
);

document
.getElementById("essaySubject")
.addEventListener(
"change",
newEssay
);

function newEssay(){

const year=
document.getElementById("essayYear").value;

const subject=
document.getElementById("essaySubject").value;

const arr=
BANK[year]?.[subject]
?.filter(x=>x.type==="non_choice")
|| [];

if(!arr.length){

```
document.getElementById("essayQ").textContent=
  "目前沒有非選題。";

document.getElementById("essayResult").innerHTML="";

return;
```

}

const x=
arr[Math.floor(Math.random()*arr.length)];

document.getElementById("essayQ").textContent=
x.q;

document.getElementById("essayResult").innerHTML="";

document.getElementById("essayAns").value="";

document.getElementById("essayResult").dataset.rub=
JSON.stringify(x.rub || []);

}

/* ---------- 非選題評估 ---------- */

function gradeEssay(){

const a=
document
.getElementById("essayAns")
.value
.trim();

if(!a){

```
alert("請先作答");

return;
```

}

const rub=
JSON.parse(
document
.getElementById("essayResult")
.dataset
.rub || "[]"
);

const len=a.length;

const base=
len<40
? 35
: len<100
? 60
: len<180
? 75
: 85;

const score=
Math.min(
100,
base+Math.floor(Math.random()*8)
);

document.getElementById("essayResult").innerHTML=` <div class="card">

```
  <div class="score">
    ${score}
  </div>

  <b>
    練習評估（非正式考試分數）
  </b>

  <p>
    文字長度：${len} 字
  </p>

  <p>
    評分面向：
    ${rub.join("、")}
  </p>

  <p class="muted">
    目前為本機評分規準示範，
    不等同正式閱卷。
  </p>

</div>
```

`;

}

/* ---------- JSON 匯入 ---------- */

document
.getElementById("jsonFile")
.addEventListener(
"change",
e=>{

```
  const f=
    e.target.files[0];

  if(!f)return;

  const r=
    new FileReader();

  r.onload=()=>{

    try{

      const x=
        JSON.parse(r.result);

      /*
        支援兩種格式：

        1.
        {
          "114":{
            "計算機原理":[]
          }
        }

        2.
        [
          {
            "year":"114",
            "subject":"計算機原理",
            ...
          }
        ]
      */

      if(
        x &&
        typeof x==="object" &&
        !Array.isArray(x)
      ){

        for(
          const year
          of Object.keys(x)
        ){

          if(!BANK[year])
            BANK[year]={};

          for(
            const subject
            of Object.keys(x[year])
          ){

            if(!BANK[year][subject])
              BANK[year][subject]=[];

            BANK[year][subject].push(
              ...x[year][subject]
            );

          }

        }

        alert("題庫匯入成功！");

        renderPaperYears();

      }

      else{

        throw new Error();

      }

    }

    catch{

      alert(
        "JSON 格式錯誤，請確認題庫格式。"
      );

    }

  };

  r.readAsText(f);

}
```

);

/* ---------- 清除資料 ---------- */

function resetData(){

if(
confirm("確定清除所有本機紀錄？")
){

```
localStorage.removeItem("ginfo");

location.reload();
```

}

}

/* ---------- PWA 安裝 ---------- */

let deferred;

window.addEventListener(
"beforeinstallprompt",
e=>{

```
e.preventDefault();

deferred=e;

document
  .getElementById("installBtn")
  .style
  .display="block";
```

}
);

document
.getElementById("installBtn")
.onclick=
async()=>{

```
if(!deferred)return;

deferred.prompt();

await deferred.userChoice;

deferred=null;
```

};

/* ---------- Service Worker ---------- */

if("serviceWorker" in navigator){

navigator.serviceWorker
.register("sw.js")
.catch(err=>{
console.log(
"Service Worker error:",
err
);
});

}

/* ---------- 初始化 ---------- */

renderPracticeYears();
renderPaperYears();

show("home",false);

/* ---------- 修正瀏覽器 History ---------- */

/*
PWA 中 Android 返回鍵
需要真的建立瀏覽器 history。

因此攔截畫面切換，
每進入一個新的 App 畫面就 pushState。
*/

const nativeShow=show;

show=function(id,addHistory=true){

if(addHistory){

```
const last=
  historyStack[
    historyStack.length-1
  ];

if(last!==id){

  history.pushState(
    {screen:id},
    "",
    "#" + id
  );

}
```

}

nativeShow(id,addHistory);

};
