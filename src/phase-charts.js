// Chart.js presentation adapters. All financial values come from static fixtures.
const colors=['#2865aa','#159b90','#7b9ac3','#a7b8cc','#486986'];
let configs=[],instances=[];
export function clearCharts(){instances.forEach(c=>c.destroy());instances=[];configs=[]}
function canvas(config,label){
 const id='chart-'+configs.length;configs.push({id,config});
 return `<div class="canvas-wrap"><canvas id="${id}" role="img" aria-label="${label}"></canvas></div>`;
}
export function mountCharts(){
 if(!window.Chart){document.querySelectorAll('.canvas-wrap').forEach(e=>e.textContent='Charts are temporarily unavailable.');return}
 configs.forEach(({id,config})=>{let el=document.getElementById(id);if(el)instances.push(new window.Chart(el,config))});
}
const base={responsive:true,maintainAspectRatio:false,animation:{duration:350},interaction:{mode:'index',intersect:false},plugins:{legend:{position:'bottom',align:'start',labels:{boxWidth:8,boxHeight:8,usePointStyle:true,padding:15,font:{size:11},color:'#52677e'}}},scales:{x:{grid:{display:false},border:{display:false},ticks:{color:'#687d94',font:{size:11}}},y:{beginAtZero:true,grid:{color:'#e2e9f0'},border:{display:false},ticks:{color:'#687d94',font:{size:10},maxTicksLimit:5}}}};
export function lineChart(rows,series,{percent=false}={}){
 return canvas({type:'line',data:{labels:rows.map(r=>r.year),datasets:series.map(([label,key],i)=>({label,data:rows.map(r=>r[key]),borderColor:colors[i],backgroundColor:colors[i],pointRadius:4,pointHoverRadius:6,borderWidth:2.5,tension:.22}))},options:{...base,scales:{...base.scales,y:{...base.scales.y,ticks:{...base.scales.y.ticks,callback:v=>percent?v+'%':'₹'+Intl.NumberFormat('en-IN',{notation:'compact'}).format(v)}}}}},series.map(s=>s[0]).join(', ')+' by year');
}
export function cashChart(rows){
 const keys=[['Operating','ocf'],['Investing','investing'],['Financing','financing']];
 return canvas({type:'bar',data:{labels:rows.map(r=>r.year),datasets:keys.map(([label,key],i)=>({label,data:rows.map(r=>r[key]),backgroundColor:colors[i],borderRadius:4}))},options:base},'Cash flow trends');
}
export function expenseChart(row){
 const keys=[['Cost of materials','materials'],['Employee benefits','employees'],['Finance costs','finance'],['Depreciation','depreciation'],['Other expenses','other']];
 let chart=canvas({type:'doughnut',data:{labels:keys.map(k=>k[0]),datasets:[{data:keys.map(k=>row[k[1]]),backgroundColor:colors,borderWidth:0,hoverOffset:5}]},options:{responsive:true,maintainAspectRatio:false,cutout:'70%',animation:{duration:350},plugins:{legend:{display:false}}}},'Expense composition');
 return `<div class="expense-chart">${chart}<div class="expense-legend">${keys.map(([label,k],i)=>`<div><i style="background:${colors[i]}"></i><span>${label}</span><b>₹${row[k].toLocaleString('en-IN')}</b></div>`).join('')}</div></div>`;
}

