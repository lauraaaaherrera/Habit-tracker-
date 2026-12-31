const API_URL = "https://tracker-notion-api.laura-herrera-hv.workers.dev/api/habits";
const HABITS = [
  { key: "1. Leer", name: "Leer", goal: 5, color: "var(--rose)" },
  { key: "2. Tomar proteína", name: "Tomar proteína", goal: 7, color: "var(--sage)" },
  { key: "3. Entrenar", name: "Entrenar", goal: 4, color: "var(--blue)" },
  { key: "4. Prepararme el desayuno", name: "Prepararme el desayuno", goal: 5, color: "var(--lilac)" },
  { key: "5. Lavarme los dientes", name: "Lavarme los dientes", goal: 7, color: "var(--sand)" },
  { key: "6. Skincare", name: "Skincare", goal: 7, color: "var(--peach)" },
  { key: "7. Recoger mi cuarto", name: "Recoger mi cuarto", goal: 5, color: "var(--mint)" }
];
let records = [];
let shownMonth = new Date(2027, 0, 1);
const monthLabel = document.querySelector("#month-label");
const habitsRoot = document.querySelector("#habits");
const syncState = document.querySelector("#sync-state");
const syncText = document.querySelector("#sync-text");
const formatter = new Intl.DateTimeFormat("es-ES", { month: "long", year: "numeric" });
function dateKey(year, month, day) { return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`; }
function render() {
  const year=shownMonth.getFullYear(), month=shownMonth.getMonth();
  const daysInMonth=new Date(year,month+1,0).getDate();
  const mondayOffset=(new Date(year,month,1).getDay()+6)%7;
  monthLabel.textContent=formatter.format(shownMonth).replace(/^./,c=>c.toUpperCase());
  habitsRoot.innerHTML="";
  let totalDone=0,totalTarget=0;
  HABITS.forEach(habit=>{
    const checkedDays=new Set(records.filter(r=>r.date&&r.habits?.[habit.key]===true).map(r=>r.date));
    const prefix=`${year}-${String(month+1).padStart(2,"0")}-`;
    const completed=[...checkedDays].filter(d=>d.startsWith(prefix)).length;
    const target=Math.ceil(habit.goal*daysInMonth/7);
    const percent=target?Math.min(100,Math.round(completed/target*100)):0;
    totalDone+=completed;totalTarget+=target;
    const card=document.createElement("article");card.className="habit-card";card.style.setProperty("--habit-color",habit.color);
    const top=document.createElement("div");top.className="habit-top";
    const tw=document.createElement("div");tw.className="habit-title-wrap";
    const sw=document.createElement("span");sw.className="habit-swatch";sw.style.background=habit.color;
    const title=document.createElement("span");title.className="habit-name";title.textContent=habit.name;
    tw.append(sw,title);
    const pct=document.createElement("span");pct.className="habit-percent";pct.textContent=`${percent}%`;top.append(tw,pct);
    const weekdays=document.createElement("div");weekdays.className="weekdays";
    ["L","M","X","J","V","S","D"].forEach(x=>{const el=document.createElement("span");el.className="weekday";el.textContent=x;weekdays.append(el)});
    const calendar=document.createElement("div");calendar.className="calendar";
    for(let i=0;i<mondayOffset;i++){const blank=document.createElement("span");blank.className="day empty";calendar.append(blank)}
    for(let day=1;day<=daysInMonth;day++){const key=dateKey(year,month,day);const cell=document.createElement("span");cell.className="day"+(checkedDays.has(key)?" done":"");cell.title=`${day} · ${habit.name}${checkedDays.has(key)?" · Completado":""}`;calendar.append(cell)}
    const foot=document.createElement("div");foot.className="habit-foot";
    const goal=document.createElement("span");goal.textContent=`Objetivo: ${habit.goal}/sem.`;
    const count=document.createElement("strong");count.textContent=`${completed} / ${target} días`;
    foot.append(goal,count);card.append(top,weekdays,calendar,foot);habitsRoot.append(card);
  });
  const overall=totalTarget?Math.min(100,Math.round(totalDone/totalTarget*100)):0;
  document.querySelector("#overall-progress").textContent=`${overall}%`;
  document.querySelector("#overall-caption").textContent=`${totalDone} de ${totalTarget} días objetivo completados`;
  document.querySelector("#overall-bar").style.width=`${overall}%`;
}
async function loadRecords(){
  syncState.classList.remove("error");syncText.textContent="Actualizando desde Notion…";
  const refresh=document.querySelector("#refresh");refresh.disabled=true;
  try{
    const response=await fetch(API_URL,{method:"GET",cache:"no-store"});
    const data=await response.json();
    if(!response.ok||!Array.isArray(data.records))throw new Error(data.error||`Error HTTP ${response.status}`);
    records=data.records;render();syncText.textContent="Sincronizado con Notion";
  }catch(error){
    syncState.classList.add("error");syncText.textContent="No se pudo actualizar";
    habitsRoot.innerHTML='<div class="empty-state">No se han podido cargar los datos de Notion. Comprueba la conexión e inténtalo de nuevo.</div>';
    console.error("Tracker sync error:",error);
  }finally{refresh.disabled=false;}
}
document.querySelector("#prev-month").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1);render()});
document.querySelector("#next-month").addEventListener("click",()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1);render()});
document.querySelector("#refresh").addEventListener("click",loadRecords);
loadRecords();
