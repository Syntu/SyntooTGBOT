const API = "https://samirwagle.github.io/Nepse-All-Scraper/docs/api";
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
  const command = rawCommand.split("@")[0].toLowerCase();
  try {
    if (command === "/start") return send(env, chatId,
      "नमस्कार! म Syntoo's NEPSE Bot हुँ।\n\n" +
      "उपलब्ध कमाण्डहरू:\n/help - सहायता\n/stock AKPL - शेयर विवरण\n/market - उपलब्ध बजार सारांश\n\n" +
      "डेटा सार्वजनिक स्रोतबाट आउँछ। Live tick guarantee छैन; अनुपलब्ध तथ्याङ्क अनुमान गरिँदैन।");
    if (command === "/help") return send(env, chatId,
      "📊 Syntoo's NEPSE Bot\n\n" +
      "/stock SYMBOL — शेयरको पछिल्लो उपलब्ध मूल्य र प्राविधिक विवरण\n" +
      "/market — पछिल्लो उपलब्ध बजार snapshot\n" +
      "/health — Worker status (वेब URL मा)\n\n" +
      "उदाहरण: /stock AKPL");
    if (command === "/stock") {
      const symbol = (args[0] || "").toUpperCase().replace(/[^A-Z0-9-]/g, "");
      if (!symbol) return send(env, chatId, "कृपया symbol दिनुहोस्। उदाहरण: /stock AKPL");
      const [latest, history] = await Promise.all([
        getJson(API + "/latest.json"),
        getJson(API + "/prices/" + encodeURIComponent(symbol) + ".json")
      ]);
      const quote = extractQuote(latest, symbol);
      const bars = extractBars(history);
      if (!quote && !bars.length) return send(env, chatId, symbol + " का लागि अहिले सार्वजनिक स्रोतमा डेटा भेटिएन। पछि पुनः प्रयास गर्नुहोस्।");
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
    "52 Week High: " + fmt(pick(quote, ["fifty_two_week_high","week_52_high","high52"])),
    "52 Week Low: " + fmt(pick(quote, ["fifty_two_week_low","week_52_low","low52"])),
    "Transaction: " + fmt(pick(quote, ["transaction","transactions","total_transactions"])),
    "",
    "EPS: " + fmt(pick(quote, ["eps","EPS"])),
    "PE: " + fmt(pick(quote, ["pe","PE","p_e_ratio"])),
    "Floated Shares: " + fmt(pick(quote, ["floated_shares","floatedShares"])),
    "Market Cap: " + fmt(pick(quote, ["market_cap","marketCap"])),
    "",
    "Volume: " + fmt(volume),
    "RSI(14): " + fmt(rsi),
    "MACD(12,26,9): " + (macd ? fmt(macd.value) + " (signal " + fmt(macd.signal) + ")" : "Unavailable"),
    "EMA20: " + fmt(ema20),
    "EMA50: " + fmt(ema50),
    "Bollinger Bands (lower / middle / upper): " + (bb ? [bb.lower,bb.middle,bb.upper].map(x => fmt(x)).join(" / ") : "Unavailable"),
    "ADX: Unavailable",
    "SuperTrend: Unavailable",
    "ATR: Unavailable",
    "OBV: " + fmt(calcOBV(bars)),
    "Support: " + fmt(last?.low),
    "Resistance: " + fmt(last?.high),
    "",
    "Trend: " + trend,
    "History rows available: " + bars.length,
    "",
    "Source: Nepse-All-Scraper public API (unofficial). Missing fields are shown as Unavailable.",
    "Thank you for using Syntoo's bot. Please share it with your friends and groups."
  ].filter(Boolean).join("\n");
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
