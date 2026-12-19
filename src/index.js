const API = "https://samirwagle.github.io/Nepse-All-Scraper/docs/api";
const YONEPSE = "https://shubhamnpk.github.io/yonepse/data";
const CACHE_TTL = 60;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === "/health") return json({ ok: true, app: "Syntoo NEPSE Bot", time: new Date().toISOString() });
    if (url.pathname !== "/telegram") return new Response("Syntoo NEPSE Bot is running. Telegram webhook: /telegram", { status: 200 });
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
function json(data){return new Response(JSON.stringify(data),{headers:{"content-type":"application/json;charset=UTF-8"}});}
