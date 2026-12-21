const API = "https://samirwagle.github.io/Nepse-All-Scraper/docs/api";
const YONEPSE = "https://shubhamnpk.github.io/yonepse/data";
const CACHE_TTL = 60;
const SITE_HTML = String.raw`<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#07111f">
<meta name="description" content="Syntoo NEPSE full market dashboard: stocks, sectors, fundamentals, technical indicators, IPO and dividends.">
<title>Syntoo NEPSE — Full Market Research</title>
<style>
:root{color-scheme:dark;--bg:#07111f;--panel:#101d30;--panel2:#14243a;--line:#263b56;--muted:#92a6bf;--text:#edf5ff;--green:#36d6a0;--red:#ff7282;--blue:#75adff;--gold:#f5c96c}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 80% -12%,#1a3b60 0,transparent 38%),var(--bg);color:var(--text);font:14px/1.5 system-ui,-apple-system,Segoe UI,sans-serif}button,input,select{font:inherit}button{cursor:pointer}
.wrap{max-width:1320px;margin:auto;padding:18px 18px 52px}.top{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-bottom:22px}.brand{display:flex;align-items:center;gap:11px}.logo{width:43px;height:43px;border-radius:14px;background:linear-gradient(135deg,#4b92ff,#36d6a0);display:grid;place-items:center;color:#061322;font-size:21px;font-weight:950}.brand h1{font-size:20px;line-height:1.1;margin:0}.brand small{color:var(--muted)}.status{font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:99px;padding:7px 10px;white-space:nowrap}.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--green);margin-right:6px}
.hero{display:flex;align-items:end;justify-content:space-between;gap:18px;margin:12px 0 18px}.hero h2{font-size:clamp(25px,4vw,37px);letter-spacing:-1px;margin:0 0 4px}.hero p{margin:0;color:var(--muted)}.search{display:flex;gap:8px;width:min(460px,100%)}input,select{background:#0c192a;border:1px solid var(--line);border-radius:11px;padding:11px 13px;color:var(--text);min-width:0}input{flex:1;text-transform:uppercase}button.primary{background:var(--green);color:#052018;border:0;border-radius:11px;padding:10px 17px;font-weight:800}button.secondary{background:#20334c;color:var(--text);border:1px solid var(--line);border-radius:10px;padding:8px 12px}
.nav{display:flex;gap:7px;overflow:auto;padding:4px 0 14px;margin-bottom:8px}.nav button{white-space:nowrap;background:var(--panel);border:1px solid var(--line);color:var(--muted);border-radius:10px;padding:9px 13px}.nav button.active{background:#1c3856;color:#fff;border-color:#4779ad}
.panel{display:none}.panel.active{display:block}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.card{background:linear-gradient(145deg,var(--panel),#0d1929);border:1px solid var(--line);border-radius:15px;padding:15px;min-width:0}.label{font-size:11px;color:var(--muted)}.value{font-size:clamp(19px,3vw,27px);font-weight:800;letter-spacing:-.5px;margin-top:4px;font-variant-numeric:tabular-nums}.small{font-size:11px;color:var(--muted);margin-top:3px}.green{color:var(--green)}.red{color:var(--red)}.gold{color:var(--gold)}
.section{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:23px 0 10px}.section h3{font-size:17px;margin:0}.section span{font-size:11px;color:var(--muted)}.tablebox{overflow:auto;border:1px solid var(--line);border-radius:14px;background:var(--panel)}table{border-collapse:collapse;width:100%;min-width:620px}th,td{text-align:left;padding:11px 12px;border-bottom:1px solid #203149;font-variant-numeric:tabular-nums}th{font-size:11px;color:var(--muted);font-weight:650;white-space:nowrap}td{font-size:12px}tbody tr:last-child td{border:0}tbody tr[data-symbol]{cursor:pointer}tbody tr[data-symbol]:hover{background:#1a2d45}.sym{font-weight:850;color:#cce2ff}.muted{color:var(--muted)}.empty{padding:20px;text-align:center;color:var(--muted)}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.sector{cursor:pointer;transition:.15s}.sector:hover{border-color:#5a8dc4;transform:translateY(-1px)}.sector h4{margin:0 0 6px;font-size:14px}.sector p{margin:0;color:var(--muted);font-size:11px}
.filters{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.filters input{max-width:330px;text-transform:none}.pill{font-size:10px;border:1px solid var(--line);border-radius:99px;padding:4px 8px;color:var(--muted)}
.stock{display:none;margin-top:15px}.stock-head{display:flex;align-items:flex-start;justify-content:space-between;gap:15px}.stock-head h3{margin:0;font-size:22px}.stock-head p{margin:3px 0;color:var(--muted)}.stock-price{font-size:31px;font-weight:900;margin-top:5px}.stock-sub{font-size:12px}.detail-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px;margin-top:13px}.detail{background:var(--panel2);border:1px solid var(--line);border-radius:11px;padding:10px;min-width:0}.detail small{color:var(--muted);font-size:10px}.detail b{display:block;margin-top:3px;font-size:15px;overflow-wrap:anywhere}.subhead{font-size:14px;margin:20px 0 9px}.tabs2{display:flex;gap:6px;flex-wrap:wrap}.tabs2 button{background:#1a2b42;border:1px solid var(--line);color:var(--muted);border-radius:8px;padding:7px 10px;font-size:11px}.tabs2 button.active{color:#fff;border-color:var(--blue)}
.chartbox{height:240px;background:#0b1829;border:1px solid var(--line);border-radius:12px;padding:8px}.chartbox canvas{width:100%;height:100%}
.two{display:grid;grid-template-columns:1.2fr .8fr;gap:12px}.notice-item{padding:12px 0;border-bottom:1px solid var(--line)}.notice-item:last-child{border:0}.notice-item b{display:block;font-size:13px}.notice-item small{color:var(--muted)}
.footer{border-top:1px solid var(--line);margin-top:27px;padding-top:14px;color:var(--muted);font-size:11px}.loading{padding:18px;text-align:center;color:var(--muted)}
@media(max-width:800px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cards{grid-template-columns:repeat(2,minmax(0,1fr))}.detail-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.two{grid-template-columns:1fr}.hero{display:block}.search{margin-top:15px}.wrap{padding:15px 12px 35px}.top{align-items:flex-start}}
@media(max-width:430px){.cards{grid-template-columns:1fr}.status{font-size:10px}.brand h1{font-size:18px}}
</style></head><body><main class="wrap">
<header class="top"><div class="brand"><div class="logo">S</div><div><h1>Syntoo NEPSE</h1><small>Full Market Research Dashboard</small></div></div><div class="status"><i class="dot"></i><span id="status">Connecting…</span></div></header>
<section class="hero"><div><h2>NEPSE Intelligence</h2><p>Market • All listed stocks • Fundamentals • Technicals</p></div><form class="search" id="searchForm"><input id="symbolInput" placeholder="Search symbol e.g. HPPL, PMLI, NABIL" maxlength="18"><button class="primary">Search</button></form></section>
<nav class="nav" id="nav"><button class="active" data-tab="overview">Overview</button><button data-tab="stocks">All Stocks</button><button data-tab="sectors">12 Sectors</button><button data-tab="leaders">Top Stocks</button><button data-tab="corporate">IPO & Dividends</button><button data-tab="notices">Notices</button></nav>
<section class="panel active" id="tab-overview">
<div class="grid" id="indexCards"><div class="card"><div class="loading">Loading indices…</div></div></div>
<div class="section"><h3>Market Summary</h3><span id="marketUpdated">Latest public dataset</span></div><div class="grid" id="summaryCards"><div class="card"><div class="loading">Loading market summary…</div></div></div>
<div class="section"><h3>Market Snapshot</h3><span>Click a symbol to open full report</span></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>Company</th><th>LTP</th><th>Change %</th><th>High</th><th>Low</th><th>Volume</th><th>Turnover</th></tr></thead><tbody id="marketRows"><tr><td colspan="8" class="empty">Loading…</td></tr></tbody></table></div>
</section>
<section class="panel" id="tab-stocks"><div class="section"><h3>All Available Stocks</h3><span id="stockCount">—</span></div><div class="filters"><input id="stockFilter" placeholder="Filter by symbol or company name"><select id="sectorFilter"><option value="">All sectors</option></select></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>Company</th><th>Sector</th><th>LTP</th><th>Change %</th><th>Volume</th><th>Turnover</th></tr></thead><tbody id="allStockRows"><tr><td colspan="7" class="empty">Loading…</td></tr></tbody></table></div></section>
<section class="panel" id="tab-sectors"><div class="section"><h3>Sector Overview</h3><span>Sector constituents based on public reference data</span></div><div class="cards" id="sectorCards"><div class="loading">Loading sectors…</div></div><div class="section"><h3 id="sectorTitle">Sector stocks</h3><span id="sectorCount"></span></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>Company</th><th>LTP</th><th>Change %</th><th>Volume</th></tr></thead><tbody id="sectorRows"><tr><td colspan="5" class="empty">Choose a sector above.</td></tr></tbody></table></div></section>
<section class="panel" id="tab-leaders"><div class="grid" id="leaderCards"></div><div class="two"><div><div class="section"><h3>Top Gainers</h3></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>LTP</th><th>Change %</th><th>Volume</th></tr></thead><tbody id="gainerRows"></tbody></table></div></div><div><div class="section"><h3>Top Losers</h3></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>LTP</th><th>Change %</th><th>Volume</th></tr></thead><tbody id="loserRows"></tbody></table></div></div></div><div class="two"><div><div class="section"><h3>Turnover Leaders</h3></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>Turnover</th><th>Volume</th></tr></thead><tbody id="turnoverRows"></tbody></table></div></div><div><div class="section"><h3>Volume Leaders</h3></div><div class="tablebox"><table><thead><tr><th>Symbol</th><th>Volume</th><th>LTP</th></tr></thead><tbody id="volumeRows"></tbody></table></div></div></div></section>
<section class="panel" id="tab-corporate"><div class="two"><div><div class="section"><h3>Upcoming / Open IPO</h3></div><div class="card" id="ipoList">Loading…</div></div><div><div class="section"><h3>Recent Dividend History</h3></div><div class="card" id="dividendList">Loading…</div></div></div></section>
<section class="panel" id="tab-notices"><div class="section"><h3>Company & NEPSE Notices</h3><span>Public disclosures</span></div><div class="card" id="noticeList">Loading…</div></section>
<section id="stockPanel" class="stock card"><div class="stock-head"><div><h3 id="stockTitle">Stock Detail</h3><p id="stockName"></p><div class="stock-price" id="stockPrice">—</div><div id="stockChange" class="stock-sub muted"></div></div><button class="secondary" id="closeStock">Close ✕</button></div>
<div class="tabs2" id="stockTabs" style="margin-top:14px"><button class="active" data-stab="overview">Overview</button><button data-stab="technical">Technical</button><button data-stab="financials">Financials</button><button data-stab="history">History</button><button data-stab="corporate">Corporate actions</button><button data-stab="profile">Company profile</button></div>
<div id="stockOverview" class="stocktab"><div class="subhead">Price & Trading Data</div><div class="detail-grid" id="quoteDetails"></div><div class="subhead">Technical Snapshot</div><div class="detail-grid" id="techMini"></div></div>
<div id="stockTechnical" class="stocktab" style="display:none"><div class="subhead">Technical Indicators (calculated from available historical OHLCV)</div><div class="detail-grid" id="technicalDetails"></div><div class="subhead">Price History Chart</div><div class="chartbox"><canvas id="priceChart"></canvas></div></div>
<div id="stockFinancials" class="stocktab" style="display:none"><div class="subhead">Financial Reports (latest available)</div><div class="tablebox"><table><thead><tr><th>Period</th><th>EPS</th><th>P/E</th><th>Book value</th><th>Paid-up capital</th><th>Profit</th></tr></thead><tbody id="financialRows"></tbody></table></div></div>
<div id="stockHistory" class="stocktab" style="display:none"><div class="subhead">Recent Daily Price History</div><div class="tablebox"><table><thead><tr><th>Date</th><th>Open</th><th>High</th><th>Low</th><th>Close/LTP</th><th>Volume</th></tr></thead><tbody id="historyRows"></tbody></table></div></div>
<div id="stockCorporate" class="stocktab" style="display:none"><div class="subhead">Dividend & Company Disclosures</div><div id="stockCorporateList" class="card"></div></div>
<div id="stockProfile" class="stocktab" style="display:none"><div class="subhead">Company Profile Data</div><div class="detail-grid" id="profileDetails"></div></div>
<div class="small" id="stockFootnote" style="margin-top:12px"></div></section>
<footer class="footer">Sources: YONEPSE public JSON datasets and Nepse-All-Scraper public API. These are unofficial public data sources and may be delayed. Calculated indicators depend on available historical records. Missing data is marked Unavailable. For education and research only; not investment advice.</footer>
</main>
<script>
const $=id=>document.getElementById(id);let dash={},stockData=null,allStocks=[],sectorMap={};
const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const n=v=>{if(v===null||v===undefined||v==="")return null;const x=Number(String(v).replace(/,/g,"").replace(/%/g,""));return Number.isFinite(x)?x:null};
const get=(o,keys)=>{for(const k of keys){const v=n(o?.[k]);if(v!==null)return v;}return null};
const val=v=>v===null||v===undefined||v===""?"Unavailable":typeof v==="number"?v.toLocaleString("en-US",{maximumFractionDigits:2}):esc(v);
const pct=v=>v===null||v===undefined?"Unavailable":(v>0?"+":"")+val(v)+"%";
const arr=o=>Array.isArray(o)?o:Array.isArray(o?.data)?o.data:Array.isArray(o?.results)?o.results:Array.isArray(o?.general)?o.general:Array.isArray(o?.items)?o.items:[];
const ybase="https://shubhamnpk.github.io/yonepse/data/";
function quoteMap(){return new Map(allStocks.map(x=>[String(x.symbol||"").toUpperCase(),x]));}
function symbolRow(s,q,sector){const p=get(q,["percent_change","perChange","change_percent"]);return '<tr data-symbol="'+esc(s)+'"><td class="sym">'+esc(s)+'</td><td>'+esc(q.name||q.company_name||"")+'</td><td>'+esc(sector||q.sector||"Unavailable")+'</td><td>'+val(get(q,["ltp","LTP","close"]))+'</td><td class="'+(p>0?"green":p<0?"red":"muted")+'">'+pct(p)+'</td><td>'+val(get(q,["volume","qty"]))+'</td><td>'+val(get(q,["turnover","total_turnover"]))+'</td></tr>';}
function bindSymbolClicks(root){root.querySelectorAll("tr[data-symbol]").forEach(tr=>tr.addEventListener("click",()=>loadStock(tr.dataset.symbol)));}
function rowsTable(id,items,cols){$(id).innerHTML=items.length?items.map(x=>'<tr data-symbol="'+esc(x.symbol)+'">'+cols(x)+'</tr>').join(""):'<tr><td colspan="5" class="empty">No data available.</td></tr>';bindSymbolClicks($(id));}
function metricCard(label,value,sub,cls){return '<div class="card"><div class="label">'+esc(label)+'</div><div class="value '+(cls||"")+'">'+val(value)+'</div><div class="small">'+esc(sub||"")+'</div></div>';}
function renderIndices(){const rows=arr(dash.market_indices);$("indexCards").innerHTML=rows.length?rows.map(x=>{const p=n(x.perChange);return metricCard(x.index||"Index",n(x.close??x.currentValue), (p===null?"Change unavailable":pct(p))+" · High "+val(n(x.high))+" · Low "+val(n(x.low)),p>0?"green":p<0?"red":"");}).join(""):metricCard("NEPSE Index","Unavailable","Index data unavailable");}
function renderSummary(){const s=dash.market_summary||{};const entries=Object.entries(s).filter(([k,v])=>v!==null&&v!==undefined&&typeof v!=="object");$("summaryCards").innerHTML=entries.length?entries.slice(0,12).map(([k,v])=>metricCard(k.replace(/_/g," "),typeof v==="number"?v:v,"Latest published summary")).join(""):metricCard("Market summary","Unavailable","Source did not return summary fields");}
function renderAll(){const q=arr(dash.nepse_data);allStocks=q.filter(x=>x&&x.symbol&&!/debenture|mutual fund|promoter|government bond/i.test((x.asset_type||"")+" "+(x.security_type||"")));$("marketRows").innerHTML=allStocks.length?allStocks.slice(0,100).map(x=>{const p=get(x,["percent_change","perChange"]);return '<tr data-symbol="'+esc(x.symbol)+'"><td class="sym">'+esc(x.symbol)+'</td><td>'+esc(x.name||"")+'</td><td>'+val(get(x,["ltp","LTP"]))+'</td><td class="'+(p>0?"green":p<0?"red":"muted")+'">'+pct(p)+'</td><td>'+val(get(x,["high"]))+'</td><td>'+val(get(x,["low"]))+'</td><td>'+val(get(x,["volume","qty"]))+'</td><td>'+val(get(x,["turnover"]))+'</td></tr>';}).join(""):'<tr><td colspan="8" class="empty">Stock quote feed unavailable.</td></tr>';bindSymbolClicks($("marketRows"));$("stockCount").textContent=allStocks.length+" stocks in current quote feed";renderStockTable();renderLeaders();$("status").textContent=allStocks.length+" stock quotes loaded";}
function renderStockTable(){const filter=($("stockFilter").value||"").toLowerCase(),sector=$("sectorFilter").value;let rows=allStocks.filter(x=>(!filter||(x.symbol+" "+(x.name||"")).toLowerCase().includes(filter))&&(!sector||findSector(x.symbol)===sector));$("allStockRows").innerHTML=rows.length?rows.map(x=>{const p=get(x,["percent_change","perChange"]);return '<tr data-symbol="'+esc(x.symbol)+'"><td class="sym">'+esc(x.symbol)+'</td><td>'+esc(x.name||"")+'</td><td>'+esc(findSector(x.symbol))+'</td><td>'+val(get(x,["ltp","LTP"]))+'</td><td class="'+(p>0?"green":p<0?"red":"muted")+'">'+pct(p)+'</td><td>'+val(get(x,["volume","qty"]))+'</td><td>'+val(get(x,["turnover"]))+'</td></tr>';}).join(""):'<tr><td colspan="7" class="empty">No matching stocks.</td></tr>';bindSymbolClicks($("allStockRows"));}
function findSector(symbol){for(const [s,items] of Object.entries(sectorMap)){if(Array.isArray(items)&&items.some(x=>String(x.symbol).toUpperCase()===String(symbol).toUpperCase()))return s;}return "Unclassified";}
function renderSectors(){const exclude=/debenture|government|mutual fund|promoter|bond/i;const sectors=Object.entries(sectorMap).filter(([k,v])=>Array.isArray(v)&&!exclude.test(k));$("sectorCards").innerHTML=sectors.length?sectors.map(([name,items])=>'<div class="card sector" data-sector="'+esc(name)+'"><h4>'+esc(name)+'</h4><p>'+items.length+' reference listings · Tap to view constituents</p></div>').join(""):'<div class="card">Sector mapping unavailable.</div>';document.querySelectorAll("[data-sector]").forEach(el=>el.addEventListener("click",()=>renderSector(el.dataset.sector)));$("sectorFilter").innerHTML='<option value="">All sectors</option>'+sectors.map(([k])=>'<option>'+esc(k)+'</option>').join("");}
function renderSector(name){const refs=sectorMap[name]||[],m=quoteMap(),items=refs.map(r=>({symbol:r.symbol,name:r.name,...(m.get(String(r.symbol).toUpperCase())||{})}));$("sectorTitle").textContent=name;$("sectorCount").textContent=items.length+" reference constituents";$("sectorRows").innerHTML=items.length?items.map(x=>{const p=get(x,["percent_change","perChange"]);return '<tr data-symbol="'+esc(x.symbol)+'"><td class="sym">'+esc(x.symbol)+'</td><td>'+esc(x.name||"")+'</td><td>'+val(get(x,["ltp","LTP"]))+'</td><td class="'+(p>0?"green":p<0?"red":"muted")+'">'+pct(p)+'</td><td>'+val(get(x,["volume","qty"]))+'</td></tr>';}).join(""):'<tr><td colspan="5" class="empty">No constituents in this sector list.</td></tr>';bindSymbolClicks($("sectorRows"));}
function renderLeaders(){const data=dash.market_top_stocks||{};let gain=arr(data.gainers||data.top_gainers),loss=arr(data.losers||data.top_losers),turn=arr(data.turnover||data.top_turnover),vol=arr(data.volume||data.top_volume);if(!gain.length||!loss.length){const sorted=[...allStocks].sort((a,b)=>(get(b,["percent_change","perChange"])??-Infinity)-(get(a,["percent_change","perChange"])??-Infinity));if(!gain.length)gain=sorted.slice(0,10);if(!loss.length)loss=[...sorted].reverse().slice(0,10);}if(!turn.length)turn=[...allStocks].sort((a,b)=>(get(b,["turnover"])??0)-(get(a,["turnover"])??0)).slice(0,10);if(!vol.length)vol=[...allStocks].sort((a,b)=>(get(b,["volume"])??0)-(get(a,["volume"])??0)).slice(0,10);$("leaderCards").innerHTML=metricCard("Top gainers",gain.length,"Source list or calculated from current quote feed","green")+metricCard("Top losers",loss.length,"Source list or calculated from current quote feed","red")+metricCard("Quote feed size",allStocks.length,"Current public snapshot");const simple=(a,id,kind)=>{$(id).innerHTML=a.length?a.slice(0,10).map(x=>{const s=x.symbol||x.stock_symbol||x.scrip||"";return '<tr data-symbol="'+esc(s)+'"><td class="sym">'+esc(s)+'</td><td>'+val(get(x,kind==="turn"?["turnover","total_turnover"]:kind==="vol"?["volume","qty"]:["ltp","LTP"]))+'</td><td>'+val(get(x,kind==="turn"?["volume","qty"]:kind==="vol"?["ltp","LTP"]:["percent_change","perChange"]))+'</td></tr>';}).join(""):'<tr><td colspan="3" class="empty">Unavailable</td></tr>';bindSymbolClicks($(id));};const movers=(a,id)=>{$(id).innerHTML=a.length?a.slice(0,10).map(x=>{const s=x.symbol||x.stock_symbol||x.scrip||"",p=get(x,["percent_change","perChange"]);return '<tr data-symbol="'+esc(s)+'"><td class="sym">'+esc(s)+'</td><td>'+val(get(x,["ltp","LTP"]))+'</td><td class="'+(p>0?"green":p<0?"red":"muted")+'">'+pct(p)+'</td><td>'+val(get(x,["volume","qty"]))+'</td></tr>';}).join(""):'<tr><td colspan="4" class="empty">Unavailable</td></tr>';bindSymbolClicks($(id));};movers(gain,"gainerRows");movers(loss,"loserRows");simple(turn,"turnoverRows","turn");simple(vol,"volumeRows","vol");}
function renderCorporate(){const ipo=arr(dash.ipo_upcoming);$("ipoList").innerHTML=ipo.length?ipo.slice(0,15).map(x=>'<div class="notice-item"><b>'+esc(x.company||x.company_name||x.name||x.symbol||"IPO")+'</b><small>'+esc(x.status||x.issue_type||"")+' · '+esc(x.open_date||x.opening_date||"Date unavailable")+'</small></div>').join(""):'IPO dataset unavailable or empty.';const div=arr(dash.dividend_history);$("dividendList").innerHTML=div.length?div.slice(0,20).map(x=>'<div class="notice-item"><b>'+esc(x.company_name||x.name||x.symbol||"Company")+' ('+esc(x.symbol||"—")+')</b><small>Bonus: '+val(n(x.bonus_share??x.bonus))+'% · Cash: '+val(n(x.cash_dividend??x.cash))+'% · FY: '+esc(x.fy||x.fiscal_year||"—")+'</small></div>').join(""):'Dividend history unavailable or empty.';}
async function loadNotices(){try{const r=await fetch("/api/notices"),d=await r.json();const all=[...arr(d.notices),...arr(d.disclosures),...arr(d.messages)].slice(0,80);$("noticeList").innerHTML=all.length?all.map(x=>'<div class="notice-item"><b>'+esc(x.title||x.subject||x.message||"NEPSE notice")+'</b><small>'+esc(x.symbol||"General")+' · '+esc(x.publishedAt||x.date||x.last_updated||"Date unavailable")+'</small><div>'+esc(String(x.body||x.description||"").slice(0,360))+'</div>'+(x.fileUrl?'<a target="_blank" rel="noopener" href="'+esc(x.fileUrl)+'">Open document</a>':"")+'</div>').join(""):'No notices found in the public feed.';}catch(e){$("noticeList").textContent="Notices unavailable.";}}
function showTab(name){document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===name));document.querySelectorAll(".panel").forEach(p=>p.classList.toggle("active",p.id==="tab-"+name));}
function showStockTab(name){document.querySelectorAll("#stockTabs button").forEach(b=>b.classList.toggle("active",b.dataset.stab===name));document.querySelectorAll(".stocktab").forEach(x=>x.style.display=x.id==="stock"+name[0].toUpperCase()+name.slice(1)?"block":"none");if(name==="technical"&&stockData)drawChart(stockData.history||[]);}
function drawChart(history){const canvas=$("priceChart");if(!canvas)return;const ctx=canvas.getContext("2d"),w=canvas.clientWidth,h=canvas.clientHeight,dpr=window.devicePixelRatio||1;canvas.width=w*dpr;canvas.height=h*dpr;ctx.scale(dpr,dpr);ctx.clearRect(0,0,w,h);const vals=history.map(x=>n(x.close)).filter(x=>x!==null);if(vals.length<2){ctx.fillStyle="#92a6bf";ctx.fillText("Historical chart unavailable",15,25);return;}const min=Math.min(...vals),max=Math.max(...vals),pad=18;ctx.strokeStyle="#30445e";ctx.lineWidth=1;for(let i=0;i<4;i++){const y=pad+i*(h-2*pad)/3;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(w-pad,y);ctx.stroke();}ctx.strokeStyle="#36d6a0";ctx.lineWidth=2;ctx.beginPath();vals.forEach((v,i)=>{const x=pad+i*(w-2*pad)/(vals.length-1),y=h-pad-(v-min)/(max-min||1)*(h-2*pad);i?ctx.lineTo(x,y):ctx.moveTo(x,y);});ctx.stroke();ctx.fillStyle="#92a6bf";ctx.font="10px system-ui";ctx.fillText("Low "+min.toFixed(2),pad,h-3);ctx.fillText("High "+max.toFixed(2),w-75,12);}
function detailGrid(id,fields){$(id).innerHTML=fields.map(([k,v])=>'<div class="detail"><small>'+esc(k)+'</small><b>'+val(v)+'</b></div>').join("");}
async function loadStock(symbol){if(!symbol)return;$("stockPanel").style.display="block";$("stockTitle").textContent=symbol.toUpperCase();$("stockName").textContent="Loading full company and market data…";$("stockPrice").textContent="—";$("quoteDetails").innerHTML="";$("stockPanel").scrollIntoView({behavior:"smooth",block:"start"});try{const r=await fetch("/api/stock?symbol="+encodeURIComponent(symbol));const d=await r.json();if(!r.ok||!d.ok)throw Error(d.error||"Symbol data unavailable");stockData=d;const q=d.quote||{},ind=d.indicators||{},p=get(q,["ltp","LTP","close"]);$("stockTitle").textContent=d.symbol;$("stockName").textContent=q.company_name||q.companyName||q.name||d.profile?.name||"";$("stockPrice").textContent="Rs. "+val(p);const ch=get(q,["percent_change","change_percent","perChange"]);$("stockChange").textContent="Change: "+pct(ch)+" · Updated: "+(q.last_updated||"Unavailable");$("stockChange").className="stock-sub "+(ch>0?"green":ch<0?"red":"muted");
detailGrid("quoteDetails",[["Previous close",get(q,["previous_close","previousClose"])],["Change amount",get(q,["change"])],["Day open",get(q,["open","Open"])],["Day high",get(q,["high","High"])],["Day low",get(q,["low","Low"])],["52-week high",d.weekHigh],["52-week low",d.weekLow],["Volume",get(q,["volume","qty"])],["Turnover",get(q,["turnover"])],["Transactions",get(q,["transaction","trades"])],["Market cap (Cr.)",get(q,["market_cap","marketCap"])],["Shares outstanding",get(q,["total_shares","shares_outstanding"])],["EPS",d.financialSummary?.eps??get(q,["eps","EPS"])],["P/E",d.financialSummary?.pe??get(q,["pe","PE"])],["Book value",d.financialSummary?.book_value??get(q,["book_value","bookValue"])],["Financial period",d.financialSummary?.financial_period]]);
detailGrid("techMini",[["RSI (14)",ind.rsi],["EMA 20",ind.ema20],["EMA 50",ind.ema50],["MACD",ind.macd]]);
detailGrid("technicalDetails",[["RSI (14)",ind.rsi],["MACD (12,26,9)",ind.macd],["MACD signal",ind.macdSignal],["EMA 9",ind.ema9],["EMA 20",ind.ema20],["EMA 50",ind.ema50],["EMA 200",ind.ema200],["SMA 20",ind.sma20],["SMA 50",ind.sma50],["SMA 100",ind.sma100],["SMA 200",ind.sma200],["Bollinger lower",ind.bbLower],["Bollinger middle",ind.bbMiddle],["Bollinger upper",ind.bbUpper],["ADX (14)",ind.adx],["SuperTrend (10,3)",ind.supertrend],["SuperTrend direction",ind.supertrendTrend],["ATR (14)",ind.atr],["OBV",ind.obv],["Support (20 sessions)",ind.support],["Resistance (20 sessions)",ind.resistance]]);
const reports=d.financialReports||[];$("financialRows").innerHTML=reports.length?reports.map(x=>'<tr><td>'+esc(x.fy_nepali||x.fy||x.quarter||x.submitted_date||"—")+'</td><td>'+val(n(x.eps))+'</td><td>'+val(n(x.pe))+'</td><td>'+val(n(x.net_worth_per_share))+'</td><td>'+val(n(x.paid_up_capital))+'</td><td>'+val(n(x.profit))+'</td></tr>').join(""):'<tr><td colspan="6" class="empty">Financial reports unavailable.</td></tr>';
const hist=d.history||[];$("historyRows").innerHTML=hist.length?[...hist].reverse().slice(0,100).map(x=>'<tr><td>'+esc(x.date||"—")+'</td><td>'+val(x.open)+'</td><td>'+val(x.high)+'</td><td>'+val(x.low)+'</td><td>'+val(x.close)+'</td><td>'+val(x.volume)+'</td></tr>').join(""):'<tr><td colspan="6" class="empty">Price history unavailable.</td></tr>';
const corp=[...(d.dividends||[]).map(x=>({title:"Dividend: "+(x.fy||x.fiscal_year||""),body:"Bonus "+(x.bonus_share??x.bonus??"Unavailable")+"% · Cash "+(x.cash_dividend??x.cash??"Unavailable")+"%"})),...(d.disclosures||[]).map(x=>({title:x.title||"Disclosure",body:x.body||x.description||""}))];$("stockCorporateList").innerHTML=corp.length?corp.map(x=>'<div class="notice-item"><b>'+esc(x.title)+'</b><div>'+esc(x.body)+'</div></div>').join(""):"No company-specific dividend or disclosure data available.";
const prof=d.profile||{};detailGrid("profileDetails",Object.entries(prof).filter(([k,v])=>v!==null&&v!==""&&typeof v!=="object").slice(0,60));$("stockFootnote").textContent="History rows: "+d.historyRows+" · Latest financial period: "+(d.financialSummary?.financial_period||"Unavailable")+" · Indicators are calculated from available daily price history. Missing values are not estimated.";
showStockTab("overview");}catch(e){$("stockName").textContent="Could not load complete stock details: "+e.message;$("stockFootnote").textContent="Please try again later; some public datasets may be temporarily unavailable.";}}
async function loadDashboard(){try{const r=await fetch("/api/dashboard");if(!r.ok)throw Error("Dashboard API "+r.status);dash=await r.json();allStocks=arr(dash.nepse_data);sectorMap=dash.other_sector_codes||{};renderIndices();renderSummary();renderAll();renderSectors();renderCorporate();$("marketUpdated").textContent="Dataset timestamp: "+(dash.generated_at||"Unavailable");}catch(e){$("status").textContent="Data source unavailable";$("marketRows").innerHTML='<tr><td colspan="8" class="empty">Unable to load public market feed. Try refreshing later.</td></tr>';}}
$("nav").addEventListener("click",e=>{const b=e.target.closest("button[data-tab]");if(b)showTab(b.dataset.tab);});$("searchForm").addEventListener("submit",e=>{e.preventDefault();loadStock($("symbolInput").value.trim().toUpperCase());});$("closeStock").addEventListener("click",()=>$("stockPanel").style.display="none");$("stockTabs").addEventListener("click",e=>{const b=e.target.closest("button[data-stab]");if(b)showStockTab(b.dataset.stab);});$("stockFilter").addEventListener("input",renderStockTable);$("sectorFilter").addEventListener("change",renderStockTable);loadDashboard();loadNotices();setInterval(loadDashboard,60000);
</script></body></html>`;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET, OPTIONS", "access-control-allow-headers": "Content-Type, Accept", "access-control-max-age": "86400" } });
    if (url.pathname === "/health") return json({ ok: true, app: "Syntoo NEPSE Bot", time: new Date().toISOString() });
    if (url.pathname === "/" || url.pathname === "/index.html") return new Response(SITE_HTML, { headers: { "content-type": "text/html; charset=UTF-8", "cache-control": "public, max-age=300" } });
    if (url.pathname === "/api/market" || url.pathname === "/api/dashboard") {
      try { return json(await getDashboardPayload()); } catch (err) { return json({ error: safeError(err) }, 502); }
    }
    if (url.pathname === "/api/sectors") {
      try { return json(await getYonepse("other/sector_codes.json")); } catch (err) { return json({ error: safeError(err) }, 502); }
    }
    if (url.pathname === "/api/notices") {
      try {
        const [notices, disclosures, messages] = await Promise.all([
          getYonepse("notify/notices.json").catch(() => null),
          getYonepse("notify/disclosures.json").catch(() => null),
          getYonepse("notify/exchange_messages.json").catch(() => null)
        ]);
        return json({ notices, disclosures, messages });
      } catch (err) { return json({ error: safeError(err) }, 502); }
    }
    if (url.pathname === "/api/stock") {
      const symbol = (url.searchParams.get("symbol") || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0,15);
      if (!symbol) return json({ ok:false, error:"Please provide a stock symbol." }, 400);
      try { return json(await getStockPayload(symbol)); } catch (err) { return json({ ok:false, error:safeError(err) }, 502); }
    }
    if (url.pathname !== "/telegram") return new Response("Not found", { status: 404 });
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
    const secret = request.headers.get("X-Telegram-Bot-Api-Secret-Token");
    if (!env.WEBHOOK_SECRET || secret !== env.WEBHOOK_SECRET) return new Response("Unauthorized", { status: 401 });
    let update;
    try { update = await request.json(); } catch { return new Response("Bad JSON", { status: 400 }); }
    const message = update.message || update.edited_message;
    if (!message?.chat?.id || typeof message.text !== "string") return new Response("OK");
    ctx.waitUntil(handleMessage(message, env));
    return new Response("OK");
  }
};

async function handleMessage(message, env) {
  const chatId = message.chat.id;
  const text = message.text.trim();
  const [rawCommand, ...args] = text.split(/\s+/);
  let command = rawCommand.split("@")[0].toLowerCase();
  if (!command.startsWith("/") && /^[A-Z0-9-]{2,15}$/i.test(command)) { args.unshift(rawCommand); command = "/stock"; }
  try {
    await trackUsage(message, command, args, env);
    if (command === "/myid") return send(env, chatId, "तपाईंको Telegram User ID: " + message.from.id + "\\nयो ID निजी राख्नुहोस्। Admin dashboard access सेट गर्न आवश्यक परे मात्र प्रयोग गर्नुहोस्।");
    if (command === "/privacy") return send(env, chatId, "🔒 Privacy जानकारी\\n\\nयो बोटले Telegram User ID, उपलब्ध username/language, प्रयोग सुरु/अन्तिम समय, प्रयोग संख्या र चलाइएका command तथा stock symbol रेकर्ड गर्छ।\\n\\nTelegram ले सामान्यतया तपाईंको देश वा IP बोटलाई दिँदैन, त्यसैले देश अनुमान गरेर राखिँदैन। देश स्वेच्छाले दिन चाहनुहुन्छ भने /country Nepal जस्तै लेख्नुहोस्।\\n\\nपासवर्ड, फोन नम्बर वा message history सङ्कलन गरिँदैन।");
    if (command === "/country") {
      const country = args.join(" ").trim().slice(0,56);
      if (!country) return send(env, chatId, "देश स्वेच्छाले दिन चाहनुहुन्छ भने /country Nepal जस्तै लेख्नुहोस्। हटाउन /country clear लेख्नुहोस्।");
      if (country.toLowerCase() === "clear") {
        await env.DB.prepare("UPDATE users SET country=NULL, country_source=NULL WHERE telegram_id=?").bind(String(message.from.id)).run();
        return send(env, chatId, "तपाईंले दिनुभएको देशको विवरण हटाइयो।");
      }
      await env.DB.prepare("UPDATE users SET country=?, country_source='user_declared' WHERE telegram_id=?").bind(country, String(message.from.id)).run();
      return send(env, chatId, "धन्यवाद! तपाईंले स्वेच्छाले दिनुभएको देश रेकर्ड गरियो: " + country + "\\nहटाउन /country clear लेख्नुहोस्।");
    }
    if (command === "/stats") return send(env, chatId, env.ADMIN_USER_ID && String(message.from.id) === String(env.ADMIN_USER_ID) ? await formatUserStats(env) : "यो विवरण बोटको प्रशासकका लागि मात्र उपलब्ध छ।");
    if (command === "/start") return send(env, chatId,
      "नमस्ते 🙏!\nSyntoo's NEPSE BOT मा स्वागत छ।\n\nपहिले tools चलाउन सिक्नुहोस्, सीप र अनुभव बटुल्नुहोस् अनि मात्र लगानी गर्नुहोस्।\n\nकुन स्टकको विवरण चाहियो?\nSymbol दिनुहोस्,\nजस्तै:\nHPPL\nPMLI\nKMCDB\nSHINE\nNABIL\nRBCL");
    if (command === "/help") return send(env, chatId,
      "📊 Syntoo's NEPSE Bot\n\n" +
      "सिधै SYMBOL — शेयरको पछिल्लो उपलब्ध मूल्य र प्राविधिक विवरण\n/stock SYMBOL — यही विवरण command बाट पनि हेर्न सकिन्छ\n" +
      "/market — पछिल्लो उपलब्ध बजार snapshot\n" +
      "/health — Worker status (वेब URL मा)\n\n" +
      "उदाहरण: SPDL वा /stock SPDL");
    if (command === "/stock") {
      const symbol = (args[0] || "").toUpperCase().replace(/[^A-Z0-9-]/g, "");
      if (!symbol) return send(env, chatId, "कृपया symbol दिनुहोस्। उदाहरण: /stock AKPL");
      const [latest, history, alternate, financials, profiles] = await Promise.all([
        getJson(API + "/latest.json").catch(() => null),
        getJson(API + "/prices/" + encodeURIComponent(symbol) + ".json").catch(() => null),
        getJson(YONEPSE + "/nepse_data.json").catch(() => null),
        getCachedJson(YONEPSE + "/company/financials.json", 900).catch(() => null),
        getCachedJson(YONEPSE + "/company/profiles.json", 3600).catch(() => null)
      ]);
      const quote = mergeQuotes(mergeQuotes(mergeQuotes(extractQuote(latest, symbol), extractYonepseQuote(alternate, symbol)), extractYonepseFinancial(financials, symbol)), extractYonepseProfile(profiles, symbol));
      const bars = extractBars(history);
      if (!quote && !bars.length) return send(env, chatId, symbol + " गल्ती भए जस्तो छ,\nएकपटक राम्रोसँग चेक गरेर पुनः प्रयास गर्नुहोला।\nधन्यवाद!!");
      return send(env, chatId, formatStock(symbol, quote, bars));
    }
    if (command === "/market") {
      const latest = await getJson(API + "/latest.json");
      return send(env, chatId, formatMarket(latest));
    }
    return send(env, chatId, "यो कमाण्ड चिन्न सकिनँ। /help लेखेर उपलब्ध कमाण्ड हेर्नुहोस्।");
  } catch (err) {
    return send(env, chatId, "डेटा ल्याउँदा समस्या भयो। कृपया केही समयपछि पुनः प्रयास गर्नुहोस्।\nकारण: " + safeError(err));
  }
}



async function getYonepse(path, ttl=300) {
  return getCachedJson(YONEPSE + "/" + path, ttl);
}
async function getDashboardPayload() {
  const paths = ["nepse_data.json","market/indices.json","market/sector_indices.json","market/top_stocks.json","market/summary.json","market/status.json","other/sector_codes.json","ipo/upcoming.json","dividend/history.json"];
  const values = await Promise.all(paths.map(p => getYonepse(p, p==="nepse_data.json"?60:300).catch(() => null)));
  const result = {};
  paths.forEach((p,i) => result[p.replaceAll("/","_").replace(".json","")] = values[i]);
  result.generated_at = new Date().toISOString();
  return result;
}
function findRows(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];
  if (Array.isArray(payload.data)) return payload.data;
  if (Array.isArray(payload.companies)) return payload.companies;
  if (Array.isArray(payload.results)) return payload.results;
  if (Array.isArray(payload.columns) && Array.isArray(payload.rows)) return payload.rows.map(row=>Object.fromEntries(payload.columns.map((key,i)=>[key,row[i]??null])));
  if (payload.data && Array.isArray(payload.data.columns) && Array.isArray(payload.data.rows)) return payload.data.rows.map(row=>Object.fromEntries(payload.data.columns.map((key,i)=>[key,row[i]??null])));
  return [];
}
function findCompany(payload, symbol) {
  const rows=findRows(payload);
  const direct=payload && !Array.isArray(payload) ? payload[symbol] : null;
  if(direct && typeof direct==="object") return direct;
  return rows.find(x=>String(x.symbol||x.Symbol||"").toUpperCase()===symbol) || null;
}
async function getStockPayload(symbol) {
  const [latest, history, alternate, financials, profiles, dividends, notices, supply] = await Promise.all([
    getJson(API + "/latest.json").catch(() => null),
    getJson(API + "/prices/" + encodeURIComponent(symbol) + ".json").catch(() => null),
    getYonepse("nepse_data.json",60).catch(() => null),
    getYonepse("company/financials.json",900).catch(() => null),
    getYonepse("company/profiles.json",3600).catch(() => null),
    getYonepse("dividend/history.json",900).catch(() => null),
    getYonepse("notify/disclosures.json",300).catch(() => null),
    getYonepse("market/supply_demand.json",60).catch(() => null)
  ]);
  const quote = mergeQuotes(mergeQuotes(mergeQuotes(extractQuote(latest, symbol), extractYonepseQuote(alternate, symbol)), extractYonepseFinancial(financials, symbol)), extractYonepseProfile(profiles, symbol));
  const bars = extractBars(history);
  const profile = findCompany(profiles,symbol);
  const financialRecord = findCompany(financials,symbol);
  const financialReports = Array.isArray(financialRecord?.reports) ? [...financialRecord.reports].sort((a,b)=>String(b.submitted_date||b.fy||"").localeCompare(String(a.submitted_date||a.fy||""))).slice(0,12) : [];
  const dividendRows = findRows(dividends).filter(x=>String(x.symbol||"").toUpperCase()===symbol).slice(0,30);
  const disclosureRows = findRows(notices).filter(x=>String(x.symbol||"").toUpperCase()===symbol).slice(0,20);
  const supplyRow = findRows(supply).find(x=>String(x.symbol||"").toUpperCase()===symbol) || (supply && !Array.isArray(supply) ? supply[symbol] : null);
  if (!quote && !bars.length && !profile && !financialReports.length) return { ok:false, error:"Symbol not found or data unavailable: " + symbol };
  const closes = bars.map(x => x.close);
  const macd = calcMACD(closes), st = calcSuperTrend(bars,10,3), bb=calcBB(closes,20,2), range=calc52WeekRange(bars);
  const latestReport=financialReports[0]||{};
  return {
    ok:true,symbol,quote:quote||{},profile:profile||null,financialReports,dividends:dividendRows,disclosures:disclosureRows,supplyDemand:supplyRow||null,
    history:bars.slice(-260),historyRows:bars.length,
    weekHigh:pick(quote,["fifty_two_week_high","week_52_high","high52","high_52_week"])??range?.high??null,
    weekLow:pick(quote,["fifty_two_week_low","week_52_low","low52","low_52_week"])??range?.low??null,
    weekCalculated:!!range,
    indicators:{
      rsi:calcRSI(closes,14),ema9:calcEMA(closes,9),ema20:calcEMA(closes,20),ema50:calcEMA(closes,50),ema200:calcEMA(closes,200),
      sma20:calcSMA(closes,20),sma50:calcSMA(closes,50),sma100:calcSMA(closes,100),sma200:calcSMA(closes,200),
      macd:macd?.value??null,macdSignal:macd?.signal??null,bbLower:bb?.lower??null,bbMiddle:bb?.middle??null,bbUpper:bb?.upper??null,
      atr:calcATR(bars,14),adx:calcADX(bars,14),supertrend:st?.value??null,supertrendTrend:st?.trend??null,obv:calcOBV(bars),
      support:bars.length?Math.min(...bars.slice(-20).map(x=>x.low).filter(Number.isFinite)):null,
      resistance:bars.length?Math.max(...bars.slice(-20).map(x=>x.high).filter(Number.isFinite)):null
    },
    financialSummary:{eps:latestReport.eps??null,pe:latestReport.pe??null,book_value:latestReport.net_worth_per_share??null,paid_up_capital:latestReport.paid_up_capital??null,profit:latestReport.profit??null,financial_period:latestReport.fy_nepali||latestReport.fy||latestReport.quarter||null}
  };
}
function calcSMA(values,period){if(values.length<period)return null;const a=values.slice(-period);return a.reduce((x,y)=>x+y,0)/period;}

async function trackUsage(message, command, args, env) {
  if (!env.DB || !message.from?.id) return;
  const now = new Date().toISOString();
  const id = String(message.from.id);
  const username = message.from.username || null;
  const language = message.from.language_code || null;
  const symbol = command === "/stock" ? (args[0] || "").toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0,15) : null;
  await env.DB.prepare(
    "INSERT INTO users (telegram_id, username, language_code, first_seen, last_seen, total_messages) VALUES (?, ?, ?, ?, ?, 1) ON CONFLICT(telegram_id) DO UPDATE SET username=excluded.username, language_code=excluded.language_code, last_seen=excluded.last_seen, total_messages=users.total_messages+1"
  ).bind(id, username, language, now, now).run();
  await env.DB.prepare(
    "INSERT INTO usage_events (telegram_id, command, symbol, created_at) VALUES (?, ?, ?, ?)"
  ).bind(id, command.slice(0,32), symbol, now).run();
}
async function formatUserStats(env) {
  if (!env.DB) return "Analytics database जोडिएको छैन।";
  const [total, today, commands, countries] = await Promise.all([
    env.DB.prepare("SELECT COUNT(*) AS total FROM users").first(),
    env.DB.prepare("SELECT COUNT(*) AS total FROM users WHERE last_seen >= ?").bind(new Date(Date.now()-86400000).toISOString()).first(),
    env.DB.prepare("SELECT command, COUNT(*) AS uses FROM usage_events GROUP BY command ORDER BY uses DESC LIMIT 10").all(),
    env.DB.prepare("SELECT COALESCE(country, 'Not provided') AS country, COUNT(*) AS users FROM users GROUP BY country ORDER BY users DESC LIMIT 10").all()
  ]);
  const cmdLines = (commands.results || []).map(x => x.command + ": " + x.uses).join("\\n") || "अहिलेसम्म छैन";
  const countryLines = (countries.results || []).map(x => x.country + ": " + x.users).join("\\n") || "अहिलेसम्म छैन";
  return "📊 Syntoo NEPSE Bot — User Analytics\\n\\nTotal users: " + (total?.total || 0) + "\\nActive users (last 24h): " + (today?.total || 0) + "\\n\\nCommand usage:\\n" + cmdLines + "\\n\\nCountry (voluntarily provided only):\\n" + countryLines;
}

async function send(env, chatId, text) {
  if (!env.TELEGRAM_BOT_TOKEN) throw new Error("TELEGRAM_BOT_TOKEN secret सेट गरिएको छैन");
  const response = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true })
  });
  if (!response.ok) throw new Error("Telegram API HTTP " + response.status);
}

async function getJson(url) {
  const response = await fetch(url, { headers: { "accept": "application/json" } });
  if (!response.ok) throw new Error("Data source HTTP " + response.status);
  return response.json();
}

function extractQuote(payload, symbol) {
  if (!payload || typeof payload !== "object") return null;
  const candidate = payload[symbol] || payload.data?.[symbol] || payload.data?.find?.(x => (x.symbol || x.Symbol) === symbol);
  return candidate && typeof candidate === "object" ? candidate : null;
}

function extractYonepseQuote(payload, symbol) {
  if (!Array.isArray(payload)) return null;
  const row = payload.find(x => String(x.symbol || "").toUpperCase() === symbol);
  if (!row) return null;
  return { company_name: row.name, ltp: row.ltp, previous_close: row.previous_close, percent_change: row.percent_change, high: row.high, low: row.low, volume: row.volume, transaction: row.trades, market_cap: row.market_cap, last_updated: row.last_updated };
}
function extractYonepseFinancial(payload, symbol) {
  if (!Array.isArray(payload)) return null;
  const company = payload.find(x => String(x.symbol || "").toUpperCase() === symbol);
  if (!company || !Array.isArray(company.reports) || !company.reports.length) return null;
  const reports = [...company.reports].sort((a,b) => String(b.submitted_date || b.fy || "").localeCompare(String(a.submitted_date || a.fy || "")));
  const latest = reports[0];
  return { eps: latest.eps, pe: latest.pe, book_value: latest.net_worth_per_share, financial_period: latest.fy_nepali || latest.fy || latest.quarter };
}
async function getCachedJson(url, ttlSeconds=900) {
  const key = new Request(url, { method: "GET" });
  const cache = caches.default;
  const cached = await cache.match(key);
  if (cached) return cached.json();
  const response = await fetch(url, { headers: { "accept": "application/json" } });
  if (!response.ok) throw new Error("Data source HTTP " + response.status);
  const copy = response.clone();
  await cache.put(key, new Response(await copy.text(), { headers: { "content-type": "application/json", "Cache-Control": "public, max-age=" + ttlSeconds } }));
  return response.json();
}
function extractYonepseProfile(payload, symbol) {
  if (!payload) return null;
  const rows = Array.isArray(payload) ? payload : (payload.data || payload.companies || []);
  if (!Array.isArray(rows)) return null;
  const row = rows.find(x => String(x.symbol || x.Symbol || "").toUpperCase() === symbol);
  if (!row) return null;
  const result = {};
  const keys = {
    floated_shares: ["floated_shares","floatedShares","float_shares","floatShares","public_shares","publicShares","listed_shares","listedShares"]
  };
  for (const [target, candidates] of Object.entries(keys)) {
    for (const key of candidates) {
      if (row[key] !== undefined && row[key] !== null && row[key] !== "") { result[target] = row[key]; break; }
    }
  }
  return result;
}
function mergeQuotes(primary, fallback) {
  if (!primary && !fallback) return null;
  return { ...(fallback || {}), ...(primary || {}) };
}
function extractBars(payload) {
  const rows = Array.isArray(payload) ? payload : (payload?.data || payload?.prices || payload?.results || []);
  if (!Array.isArray(rows)) return [];
  return rows.map(r => ({
    date: r.date || r.Date,
    open: num(r.open ?? r.Open),
    high: num(r.high ?? r.High),
    low: num(r.low ?? r.Low),
    close: num(r.ltp ?? r.close ?? r.Close ?? r.LTP),
    volume: num(r.qty ?? r.volume ?? r.Volume ?? r.Quantity)
  })).filter(x => Number.isFinite(x.close)).sort((a,b) => String(a.date).localeCompare(String(b.date)));
}

function formatStock(symbol, quote, bars) {
  const last = bars.at(-1);
  const prev = bars.at(-2);
  const ltp = pick(quote, ["ltp","LTP","close","Close"]) ?? last?.close;
  const change = pick(quote, ["percent_change","change_percent","ChangePercent","perChange"]);
  const high = pick(quote, ["high","High"]) ?? last?.high;
  const low = pick(quote, ["low","Low"]) ?? last?.low;
  const volume = pick(quote, ["qty","volume","Volume","total_traded_quantity"]) ?? last?.volume;
  const weekRange = calc52WeekRange(bars);
  const weekHigh = pick(quote, ["fifty_two_week_high","week_52_high","high52","high_52_week"]) ?? weekRange?.high;
  const weekLow = pick(quote, ["fifty_two_week_low","week_52_low","low52","low_52_week"]) ?? weekRange?.low;
  const closes = bars.map(x => x.close);
  const rsi = calcRSI(closes, 14);
  const ema20 = calcEMA(closes, 20);
  const ema50 = calcEMA(closes, 50);
  const macd = calcMACD(closes);
  const bb = calcBB(closes, 20, 2);
  const trend = ema20 != null && ema50 != null ? (ema20 > ema50 ? "Uptrend (EMA20 > EMA50)" : "Downtrend (EMA20 < EMA50)") : "Unavailable";
  return [
    "Stock Data for " + symbol + ":",
    quote?.company_name || quote?.companyName || quote?.name || "",
    "",
    "LTP: " + fmt(ltp),
    "Change Percent: " + fmt(change, "%"),
    "Previous Close: " + fmt(pick(quote, ["previous_close","previousClose","PreviousClose"]) ?? prev?.close),
    "Day High: " + fmt(high),
    "Day Low: " + fmt(low),
    "52 Week High: " + fmt(weekHigh) + (weekHigh != null && pick(quote, ["fifty_two_week_high","week_52_high","high52","high_52_week"]) == null ? " (Calculated)" : ""),
    "52 Week Low: " + fmt(weekLow) + (weekLow != null && pick(quote, ["fifty_two_week_low","week_52_low","low52","low_52_week"]) == null ? " (Calculated)" : ""),
    "Transaction: " + fmt(pick(quote, ["transaction","transactions","total_transactions","trades"])),
    "",
    "EPS: " + fmt(pick(quote, ["eps","EPS"])),
    "PE: " + fmt(pick(quote, ["pe","PE","p_e_ratio"])),
    "Book Value: " + fmt(pick(quote, ["book_value","bookValue","net_worth_per_share","netWorthPerShare"])),
    "Market Cap: " + (pick(quote, ["market_cap","marketCap"]) == null ? "Unavailable" : "रु. " + fmt(pick(quote, ["market_cap","marketCap"])) + " करोड"),
    "",
    "Volume: " + fmt(volume),
    "RSI(14): " + fmt(rsi),
    "MACD(12,26,9): " + (macd ? fmt(macd.value) + " (signal " + fmt(macd.signal) + ")" : "Unavailable"),
    "EMA20: " + fmt(ema20),
    "EMA50: " + fmt(ema50),
    "Bollinger Bands (lower / middle / upper): " + (bb ? [bb.lower,bb.middle,bb.upper].map(x => fmt(x)).join(" / ") : "Unavailable"),
    "ADX(14): " + fmt(calcADX(bars, 14)),
    "SuperTrend(10,3): " + (calcSuperTrend(bars, 10, 3) ? fmt(calcSuperTrend(bars, 10, 3).value) + " (" + calcSuperTrend(bars, 10, 3).trend + ")" : "Unavailable"),
    "ATR(14): " + fmt(calcATR(bars, 14)),
    "OBV: " + fmt(calcOBV(bars)),
    "Support: " + fmt(last?.low),
    "Resistance: " + fmt(last?.high),
    "",
    "Trend: " + trend,
    "",
    "History rows available: " + bars.length,
    "",
    "Thank you 🙏🙏 for using Syntoo's bot. Please share it with your friends and groups."
  ].join("\n");
}

function formatMarket(payload) {
  if (!payload || typeof payload !== "object") return "हालको बजार डेटा उपलब्ध छैन।";
  const rows = Object.entries(payload.data && !Array.isArray(payload.data) ? payload.data : payload)
    .filter(([k,v]) => v && typeof v === "object" && !Array.isArray(v))
    .slice(0, 12);
  if (!rows.length) return "सार्वजनिक स्रोतबाट बजार snapshot प्राप्त भयो, तर यसको संरचना चिन्न सकिएन। /stock SYMBOL प्रयोग गर्नुहोस्।";
  const lines = rows.map(([symbol,q]) => symbol + ": LTP " + fmt(pick(q,["ltp","LTP","close"])) + " | Change " + fmt(pick(q,["percent_change","change_percent","perChange"]), "%"));
  return "📊 NEPSE — Latest available snapshot\n\n" + lines.join("\n") + "\n\nयो पूर्ण NEPSE index summary होइन; स्रोतमा उपलब्ध पहिलो snapshot entries मात्र हुन्।";
}

function calcEMA(values, period) {
  if (values.length < period) return null;
  const k = 2 / (period + 1);
  let ema = values.slice(0, period).reduce((a,b)=>a+b,0) / period;
  for (const value of values.slice(period)) ema = value*k + ema*(1-k);
  return ema;
}
function calcRSI(values, period) {
  if (values.length <= period) return null;
  let gain=0, loss=0;
  for(let i=1;i<=period;i++){const d=values[i]-values[i-1]; if(d>0)gain+=d;else loss-=d;}
  let ag=gain/period, al=loss/period;
  for(let i=period+1;i<values.length;i++){const d=values[i]-values[i-1];ag=(ag*(period-1)+Math.max(d,0))/period;al=(al*(period-1)+Math.max(-d,0))/period;}
  if(al===0)return 100;
  return 100-100/(1+ag/al);
}
function calcMACD(values) {
  if(values.length<35)return null;
  const fast=calcEMA(values,12), slow=calcEMA(values,26);
  if(fast==null||slow==null)return null;
  const line=fast-slow;
  const series=[];
  for(let i=26;i<=values.length;i++){const a=calcEMA(values.slice(0,i),12),b=calcEMA(values.slice(0,i),26);if(a!=null&&b!=null)series.push(a-b);}
  const signal=calcEMA(series,9);
  return signal==null?null:{value:line,signal};
}
function calcBB(values,period,mult) {
  if(values.length<period)return null;
  const a=values.slice(-period), mean=a.reduce((x,y)=>x+y,0)/period;
  const sd=Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/period);
  return {lower:mean-mult*sd,middle:mean,upper:mean+mult*sd};
}
function calc52WeekRange(bars) {
  if (!Array.isArray(bars) || !bars.length) return null;
  const lastDate = bars.at(-1)?.date;
  let windowBars = [];
  if (lastDate) {
    const end = new Date(lastDate);
    if (!Number.isNaN(end.getTime())) {
      const start = new Date(end.getTime() - 365 * 24 * 60 * 60 * 1000);
      windowBars = bars.filter(b => {
        const d = new Date(b.date);
        return !Number.isNaN(d.getTime()) && d >= start && d <= end;
      });
    }
  }
  if (windowBars.length < 30) windowBars = bars.slice(-252);
  const highs = windowBars.map(b => b.high).filter(Number.isFinite);
  const lows = windowBars.map(b => b.low).filter(Number.isFinite);
  if (!highs.length || !lows.length) return null;
  return { high: Math.max(...highs), low: Math.min(...lows), rows: windowBars.length };
}
function calcTR(b, prev) {
  if (b.high == null || b.low == null) return null;
  return prev == null ? b.high-b.low : Math.max(b.high-b.low,Math.abs(b.high-prev),Math.abs(b.low-prev));
}
function calcATR(bars,n=14) {
  if(bars.length<n+1)return null;
  const tr=bars.slice(1).map((b,i)=>calcTR(b,bars[i].close));
  if(tr.some(x=>x==null))return null;
  let a=tr.slice(0,n).reduce((x,y)=>x+y,0)/n;
  for(const x of tr.slice(n))a=(a*(n-1)+x)/n;
  return a;
}
function calcADX(bars,n=14) {
  if(bars.length<2*n+1)return null;
  const tr=[],p=[],m=[];
  for(let i=1;i<bars.length;i++){const up=bars[i].high-bars[i-1].high,down=bars[i-1].low-bars[i].low;tr.push(calcTR(bars[i],bars[i-1].close));p.push(up>down&&up>0?up:0);m.push(down>up&&down>0?down:0);}
  if(tr.some(x=>x==null))return null;
  let t=tr.slice(0,n).reduce((a,b)=>a+b,0),ps=p.slice(0,n).reduce((a,b)=>a+b,0),ms=m.slice(0,n).reduce((a,b)=>a+b,0),dx=[];
  for(let i=n;i<tr.length;i++){if(i>n){t=t-t/n+tr[i];ps=ps-ps/n+p[i];ms=ms-ms/n+m[i];}const a=t?100*ps/t:0,b=t?100*ms/t:0;dx.push(a+b?100*Math.abs(a-b)/(a+b):0);}
  if(dx.length<n)return null;
  let adx=dx.slice(0,n).reduce((a,b)=>a+b,0)/n;for(const x of dx.slice(n))adx=(adx*(n-1)+x)/n;return adx;
}
function calcSuperTrend(bars,n=10,mult=3) {
  if(bars.length<n+1)return null;
  const tr=bars.slice(1).map((b,i)=>calcTR(b,bars[i].close));if(tr.some(x=>x==null))return null;
  let atr=tr.slice(0,n).reduce((a,b)=>a+b,0)/n,upper=null,lower=null,trend="Up";
  for(let i=n;i<bars.length;i++){if(i>n)atr=(atr*(n-1)+tr[i-1])/n;const mid=(bars[i].high+bars[i].low)/2,bu=mid+mult*atr,bl=mid-mult*atr;upper=upper===null||bu<upper||bars[i-1].close>upper?bu:upper;lower=lower===null||bl>lower||bars[i-1].close<lower?bl:lower;if(trend==="Down"&&bars[i].close>upper)trend="Up";else if(trend==="Up"&&bars[i].close<lower)trend="Down";}
  return {value:trend==="Up"?lower:upper,trend};
}
function calcOBV(bars) {
  if(bars.length<2)return null;
  let obv=0;
  for(let i=1;i<bars.length;i++){if(bars[i].close>bars[i-1].close)obv+=bars[i].volume||0;else if(bars[i].close<bars[i-1].close)obv-=bars[i].volume||0;}
  return obv;
}
function pick(obj,keys){if(!obj)return null;for(const k of keys){const v=obj[k];if(v!==undefined&&v!==null&&v!=="")return num(v)??v;}return null;}
function num(v){if(v===null||v===undefined||v==="")return null;const n=Number(String(v).replace(/,/g,"").replace(/%/g,""));return Number.isFinite(n)?n:null;}
function fmt(v,suffix=""){const n=typeof v==="number"?v:num(v);return n===null?"Unavailable":n.toLocaleString("en-US",{maximumFractionDigits:2})+suffix;}
function safeError(err){return String(err?.message||"unknown error").slice(0,140);}
function json(data){return new Response(JSON.stringify(data),{headers:{"content-type":"application/json;charset=UTF-8","access-control-allow-origin":"*","access-control-allow-methods":"GET, OPTIONS","access-control-allow-headers":"Content-Type, Accept","access-control-max-age":"86400"}});}
