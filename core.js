(function(root){
const CATEGORIES=['Makanan','Transportasi','Belanja','Tagihan','Hiburan','Gaji','Lainnya'];
const isMonth=s=>typeof s==='string'&&/^\d{4}-(0[1-9]|1[0-2])$/.test(s);
function isDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00Z');return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s}
function validAmount(n){return Number.isSafeInteger(n)&&n>0&&n<=999999999999}
function normalize(raw){if(!raw||!Array.isArray(raw.transactions)||raw.transactions.length>100000||!raw.budgets||typeof raw.budgets!=='object'||Array.isArray(raw.budgets))throw Error('Format cadangan tidak valid.');const ids=new Set();const transactions=raw.transactions.map(t=>{if(!t||typeof t.id!=='string'||!t.id||t.id.length>100||ids.has(t.id)||!['income','expense'].includes(t.type)||!validAmount(t.amount)||typeof t.title!=='string'||!t.title.trim()||t.title.length>70||!CATEGORIES.includes(t.category)||!isDate(t.date))throw Error('Ada transaksi tidak valid dalam cadangan.');ids.add(t.id);return {id:t.id,title:t.title.trim(),type:t.type,amount:t.amount,category:t.category,date:t.date,created:Number.isFinite(t.created)?t.created:0}});const budgets={};for(const [m,n] of Object.entries(raw.budgets)){if(!isMonth(m)||!validAmount(n))throw Error('Anggaran dalam cadangan tidak valid.');budgets[m]=n}return {transactions,budgets,demo:raw.demo===true}}
function totals(rows){return rows.reduce((s,t)=>{s[t.type]+=t.amount;return s},{income:0,expense:0})}
function filterRows(data,month,query='',type='all'){return data.transactions.filter(t=>t.date.startsWith(month)&&(type==='all'||t.type===type)&&(t.title+' '+t.category).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date)||b.created-a.created)}
const api={CATEGORIES,isMonth,isDate,validAmount,normalize,totals,filterRows};if(typeof module!=='undefined')module.exports=api;else root.SakuCore=api;
})(typeof window!=='undefined'?window:globalThis);
