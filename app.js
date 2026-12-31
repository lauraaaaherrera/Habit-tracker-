const habits = [
  {name:"Leer", goal:5, color:"var(--rose)", done:[]},
  {name:"Tomar proteína", goal:7, color:"var(--sage)", done:[]},
  {name:"Entrenar", goal:4, color:"var(--blue)", done:[]},
  {name:"Prepararme el desayuno", goal:5, color:"var(--lilac)", done:[]},
  {name:"Lavarme los dientes", goal:7, color:"var(--sand)", done:[]},
  {name:"Skincare", goal:7, color:"var(--peach)", done:[]},
  {name:"Recoger mi cuarto", goal:5, color:"var(--mint)", done:[]}
];
let shown = new Date(2027, 0, 1);
const monthLabel = document.querySelector("#month-label");
const habitsRoot = document.querySelector("#habits");
const status = document.querySelector("#status");
const fmt = new Intl.DateTimeFormat("es-ES", {month:"long", year:"numeric"});

function render(){
  const year=shown.getFullYear(), month=shown.getMonth();
  const days=new Date(year,month+1,0).getDate();
  const offset=(new Date(year,month,1).getDay()+6)%7;
  monthLabel.textContent=fmt.format(shown).replace(/^./,c=>c.toUpperCase());
  habitsRoot.innerHTML="";
  habits.forEach(h=>{
    const count=h.done.filter(d=>d>=1&&d<=days).length;
    const target=Math.ceil(h.goal*days/7);
    const pct=Math.min(100,Math.round(count/Math.max(1,target)*100));
    const card=document.createElement("article"); card.className="habit";
    card.style.setProperty("--habit-color",h.color);
    const head=document.createElement("div"); head.className="habit-head";
    const name=document.createElement("div"); name.className="name"; name.textContent=h.name;
    const percent=document.createElement("div"); percent.className="percent"; percent.textContent=pct+"%";
    head.append(name,percent);
    const grid=document.createElement("div"); grid.className="calendar";
    for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="day empty";grid.append(blank)}
    for(let d=1;d<=days;d++){const cell=document.createElement("span");cell.className="day"+(h.done.includes(d)?" done":"");cell.title=`${d} ${monthLabel.textContent}`;grid.append(cell)}
    const goal=document.createElement("div");goal.className="goal";goal.textContent=`Objetivo: ${h.goal} días por semana · ${count}/${target} días este mes`;
    card.append(head,grid,goal);habitsRoot.append(card);
  });
}
document.querySelector("#prev-month").addEventListener("click",()=>{shown=new Date(shown.getFullYear(),shown.getMonth()-1,1);render()});
document.querySelector("#next-month").addEventListener("click",()=>{shown=new Date(shown.getFullYear(),shown.getMonth()+1,1);render()});
render();

// La conexión real se añadirá cuando exista un endpoint seguro de Notion.
// No se guardan ni simulan cambios como si estuvieran sincronizados.
