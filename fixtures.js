// Fictional demonstration values for interface design. All amounts are ₹ crore.
// Each row is an independent illustrative fixture, including comparison labels.
const metrics=['revenue','ebitda','pbt','pat','operatingMargin','netMargin','ocf','fcf','current','debt','ebitdaMargin','roce','investing','financing','materials','employees','finance','depreciation','other'];
const row=(year,values,changes)=>({year,...Object.fromEntries(metrics.map((k,i)=>[k,values[i]])),changes});
export const companies=[
 {id:'britannia',name:'Britannia Industries',short:'Britannia',mark:'B',color:'#b32838',industry:'Packaged foods · Biscuits & bakery',description:'A packaged foods company with a portfolio spanning biscuits, bakery products and dairy.',rows:[
 row(2024,[16800,3150,2780,2080,15.8,12.4,2530,1960,1.12,0.34,18.8,29.2,-570,-1420,8500,850,95,460,3750],[]),
 row(2025,[18100,3420,2950,2220,16.1,12.3,2780,2180,1.18,0.30,18.9,30.4,-600,-1530,9200,920,90,480,4060],['+7.7%','+8.6%','+6.1%','+6.7%','+0.3 pp','−0.1 pp','+9.9%','+11.2%','+0.06x','−0.04x']),
 row(2026,[19650,3790,3270,2460,16.6,12.5,3120,2450,1.24,0.27,19.3,32.1,-670,-1650,9850,1010,85,520,4485],['+8.6%','+10.8%','+10.8%','+10.8%','+0.5 pp','+0.2 pp','+12.2%','+12.4%','+0.06x','−0.03x'])]},
 {id:'itc',name:'ITC Limited',short:'ITC',mark:'ITC',color:'#215a93',industry:'Diversified FMCG · Consumer goods',description:'A diversified consumer goods group with businesses in packaged foods, personal care and other categories.',rows:[
 row(2024,[72000,23800,26000,19800,30.6,27.5,21700,17600,3.10,0.04,33.1,32.5,-4100,-14200,28000,3500,45,1400,15255],[]),
 row(2025,[76500,24900,27000,20500,30.7,26.8,22500,18200,3.18,0.04,32.5,33.0,-4300,-15100,30000,3700,48,1450,16402],['+6.3%','+4.6%','+3.8%','+3.5%','+0.1 pp','−0.7 pp','+3.7%','+3.4%','+0.08x','0.00x']),
 row(2026,[81000,26600,28700,21800,31.0,26.9,24200,19400,3.25,0.03,32.8,34.2,-4800,-16200,31900,3900,45,1500,17555],['+5.9%','+6.8%','+6.3%','+6.3%','+0.3 pp','+0.1 pp','+7.6%','+6.6%','+0.07x','−0.01x'])]},
 {id:'hul',name:'Hindustan Unilever Limited',short:'HUL',mark:'U',color:'#2159ac',industry:'Home & personal care · FMCG',description:'A consumer goods company spanning home care, beauty, personal care and foods.',rows:[
 row(2024,[62000,14200,13600,10100,20.8,16.3,12800,10700,1.30,0.06,22.9,94.0,-2100,-9900,25800,3000,65,1300,17635],[]),
 row(2025,[63800,14900,14200,10600,21.3,16.6,13600,11300,1.34,0.05,23.4,97.2,-2300,-10400,26400,3200,60,1300,17940],['+2.9%','+4.9%','+4.4%','+5.0%','+0.5 pp','+0.3 pp','+6.3%','+5.6%','+0.04x','−0.01x']),
 row(2026,[66900,15800,15100,11300,21.6,16.9,14500,12000,1.39,0.05,23.6,99.1,-2500,-10900,27400,3400,60,1350,18890],['+4.9%','+6.0%','+6.3%','+6.6%','+0.3 pp','+0.3 pp','+6.6%','+6.2%','+0.05x','0.00x'])]},
 {id:'nestle',name:'Nestlé India',short:'Nestlé',mark:'N',color:'#52705d',industry:'Nutrition · Food & beverages',description:'A food and beverage company with products across nutrition, coffee, confectionery and prepared foods.',rows:[
 row(2024,[19500,4250,3940,2900,19.5,14.9,3650,2730,1.05,0.12,21.8,38.0,-920,-2400,8900,950,55,450,4895],[]),
 row(2025,[21000,4630,4290,3150,19.9,15.0,4010,3010,1.09,0.11,22.0,39.5,-1000,-2600,9500,1020,52,470,5328],['+7.7%','+8.9%','+8.9%','+8.6%','+0.4 pp','+0.1 pp','+9.9%','+10.3%','+0.04x','−0.01x']),
 row(2026,[23000,5190,4800,3530,20.5,15.3,4500,3370,1.14,0.10,22.6,41.2,-1130,-2810,10200,1100,50,475,5985],['+9.5%','+12.1%','+11.9%','+12.1%','+0.6 pp','+0.3 pp','+12.2%','+12.0%','+0.05x','−0.01x'])]}
];
export const kpis=[
 ['Revenue from Operations','revenue','trend','money'],['EBITDA','ebitda','layers','money'],['Profit Before Tax','pbt','report','money'],['Profit After Tax','pat','profit','money'],['Operating Profit Margin','operatingMargin','pie','%'],['Net Profit Margin','netMargin','ratios','%'],['Operating Cash Flow','ocf','compare','money'],['Free Cash Flow','fcf','trend','money'],['Current Ratio','current','ratios','x'],['Debt-to-Equity Ratio','debt','layers','x']
];
export const format=(v,type='money')=>type==='money'?'₹'+v.toLocaleString('en-IN')+' cr':v.toFixed(type==='x'?2:1)+type;
export const fy=y=>'FY '+(y-1)+'-'+String(y).slice(-2);

