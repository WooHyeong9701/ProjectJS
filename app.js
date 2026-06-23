const STORAGE_KEY = "naemam-stock-app:v1";

const markets = {
  kospi: [
    ["SK하이닉스", "2,569,000", "14,592,400", "350,000", "11.99%", "down", 42],
    ["삼성전자", "310,500", "75,770,440", "43,000", "12.16%", "down", 48],
    ["SK스퀘어", "1,821,000", "4,729,246", "149,000", "7.56%", "down", 52],
    ["삼성전자우", "202,500", "4,719,383", "21,500", "9.60%", "down", 47],
    ["삼성전기", "1,948,000", "2,031,110", "280,000", "12.57%", "down", 46],
    ["현대차", "505,000", "4,365,271", "76,000", "13.08%", "down", 45],
    ["LG에너지솔루션", "360,500", "703,108", "25,000", "6.49%", "down", 43],
    ["삼성생명", "421,500", "1,001,212", "29,000", "6.44%", "down", 54],
    ["삼성물산", "457,500", "1,705,415", "62,500", "12.02%", "down", 49],
    ["HD현대중공업", "580,000", "508,627", "56,000", "8.81%", "down", 42],
    ["삼성바이오로직스", "1,269,000", "89,556", "26,000", "2.01%", "down", 40],
    ["두산에너빌리티", "88,300", "8,883,175", "5,900", "6.26%", "down", 44],
    ["KB금융", "156,500", "2,112,621", "500", "0.32%", "down", 51],
    ["한화에어로스페이스", "1,047,000", "247,493", "78,000", "6.93%", "down", 46],
    ["기아", "137,600", "1,938,426", "13,800", "9.11%", "down", 48],
    ["SK", "691,000", "1,374,561", "39,000", "5.34%", "down", 45],
    ["셀트리온", "193,200", "1,112,906", "5,400", "2.87%", "up", 53],
  ],
  kosdaq: [
    ["알테오젠", "414,500", "1,842,305", "28,500", "6.41%", "down", 50],
    ["에코프로비엠", "156,800", "812,442", "9,200", "5.54%", "down", 45],
    ["HLB", "98,700", "1,337,104", "4,600", "4.45%", "down", 43],
    ["레인보우로보틱스", "316,000", "292,188", "19,500", "5.81%", "down", 48],
    ["리가켐바이오", "121,600", "371,090", "7,100", "5.52%", "down", 46],
    ["펄어비스", "54,200", "705,411", "1,900", "3.39%", "up", 55],
    ["삼천당제약", "188,300", "188,220", "8,600", "4.37%", "down", 44],
    ["JYP Ent.", "76,900", "284,118", "2,600", "3.27%", "down", 48],
    ["파마리서치", "257,000", "118,402", "11,500", "4.29%", "down", 42],
    ["에코프로", "71,400", "543,270", "2,100", "2.86%", "down", 47],
  ],
};

const marketCodes = {
  SK하이닉스: "000660",
  삼성전자: "005930",
  SK스퀘어: "402340",
  삼성전자우: "005935",
  삼성전기: "009150",
  현대차: "005380",
  LG에너지솔루션: "373220",
  삼성생명: "032830",
  삼성물산: "028260",
  HD현대중공업: "329180",
  삼성바이오로직스: "207940",
  두산에너빌리티: "034020",
  KB금융: "105560",
  한화에어로스페이스: "012450",
  기아: "000270",
  SK: "034730",
  셀트리온: "068270",
};

const state = loadState();
const elements = {
  rankingList: document.querySelector("#rankingList"),
  tabs: [...document.querySelectorAll(".market-tab")],
  template: document.querySelector("#rankingRowTemplate"),
  toast: document.querySelector("#toast"),
};

let activeMarket = "kospi";
let toastTimer = 0;

init();

function init() {
  bindEvents();
  renderMarket();
  registerServiceWorker();
}

function bindEvents() {
  elements.tabs.forEach((button) => {
    button.addEventListener("click", () => {
      activeMarket = button.dataset.market;
      elements.tabs.forEach((tab) => tab.classList.toggle("is-active", tab === button));
      renderMarket();
    });
  });
}

function renderMarket() {
  elements.rankingList.replaceChildren();
  markets[activeMarket].forEach((stock) => {
    const [name, marketCap, volume, change, rate, direction, barTop] = stock;
    const row = elements.template.content.firstElementChild.cloneNode(true);
    row.classList.toggle("is-up", direction === "up");
    row.querySelector(".stock-name").textContent = name;
    row.querySelector(".market-value strong").textContent = marketCap;
    row.querySelector(".market-value span").textContent = volume;
    row.querySelector(".change-value strong").textContent = change;
    row.querySelector(".change-value b").textContent = rate;
    row.querySelector(".chart-bar").style.top = `${barTop}%`;
    row.addEventListener("click", () => addToWatchlist({ name, marketCap }));
    elements.rankingList.append(row);
  });
}

function addToWatchlist({ name, marketCap }) {
  const code = marketCodes[name] || "";
  const exists = state.stocks.some((stock) => stock.name === name || stock.code === code);
  if (exists) {
    showToast(`${name}은 이미 관심종목에 있습니다.`);
    return;
  }

  state.stocks.unshift({
    id: crypto.randomUUID(),
    name,
    code,
    price: parseNumber(marketCap),
    previousPrice: parseNumber(marketCap),
    target: 0,
    stop: 0,
    memo: "시가총액 화면에서 추가",
    holding: false,
    shares: 0,
    avgPrice: 0,
  });
  persist();
  showToast(`${name}을 관심종목에 추가했습니다.`);
}

function loadState() {
  const fallback = {
    stocks: [],
    note: "",
  };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE_KEY)) };
  } catch {
    return fallback;
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function parseNumber(value) {
  return Number(String(value).replaceAll(",", "")) || 0;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    elements.toast.classList.remove("is-visible");
  }, 1800);
}

async function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    try {
      await navigator.serviceWorker.register("./service-worker.js");
    } catch (error) {
      console.warn("Service worker registration failed", error);
    }
  }
}
