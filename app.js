const STORAGE_KEY = "naemam-stock-app:v1";

const markets = {
  kospi: [
    ["SK하이닉스", "2,555,000", "7,716,119", "364,000", "-12.47%", "down", 38],
    ["삼성전자", "310,000", "40,144,887", "43,500", "-12.31%", "down", 45],
    ["SK스퀘어", "1,832,000", "2,537,937", "138,000", "-7.01%", "down", 52],
    ["삼성전자우", "202,500", "4,719,383", "21,500", "-9.60%", "down", 59],
    ["삼성전기", "1,990,000", "1,212,201", "238,000", "-10.68%", "down", 43],
    ["현대차", "511,000", "1,868,817", "70,000", "-12.05%", "down", 50],
    ["삼성생명", "425,000", "710,092", "25,500", "-5.66%", "down", 57],
    ["LG에너지솔루션", "362,000", "484,181", "23,500", "-6.10%", "down", 41],
    ["삼성물산", "455,000", "957,626", "65,000", "-12.50%", "down", 48],
    ["HD현대중공업", "588,000", "351,455", "48,000", "-7.55%", "down", 55],
    ["삼성바이오로직스", "1,273,000", "61,840", "22,000", "-1.70%", "down", 39],
    ["두산에너빌리티", "89,200", "4,439,638", "5,000", "-5.31%", "down", 46],
    ["한화에어로스페이스", "1,073,000", "198,818", "52,000", "-4.62%", "down", 53],
    ["KB금융", "153,700", "1,743,586", "3,300", "-2.10%", "down", 60],
    ["기아", "137,400", "1,316,191", "14,000", "-9.25%", "down", 44],
    ["SK", "705,000", "756,245", "25,000", "-3.42%", "down", 51],
    ["신한지주", "97,700", "1,552,797", "200", "+0.21%", "up", 58],
    ["현대모비스", "510,000", "655,186", "59,000", "-10.37%", "down", 42],
    ["삼성SDI", "469,000", "712,421", "64,000", "-12.01%", "down", 49],
    ["셀트리온", "160,500", "580,032", "8,000", "-4.75%", "down", 56],
    ["LS ELECTRIC", "232,500", "1,569,759", "12,500", "-5.10%", "down", 40],
    ["HD현대일렉트릭", "949,000", "189,398", "84,000", "-8.13%", "down", 47],
    ["효성중공업", "3,616,000", "75,142", "218,000", "-5.69%", "down", 54],
    ["LG전자", "202,000", "1,955,116", "25,500", "-11.21%", "down", 38],
    ["한화오션", "104,500", "2,015,373", "12,000", "-10.30%", "down", 45],
    ["NAVER", "202,500", "1,683,494", "19,500", "-8.78%", "down", 52],
    ["하나금융지주", "115,500", "769,408", "4,200", "-3.51%", "down", 59],
    ["KODEX 200", "132,820", "30,448,394", "15,535", "-10.47%", "down", 43],
    ["삼성화재", "646,000", "144,594", "39,000", "-5.69%", "down", 50],
    ["HD한국조선해양", "364,500", "216,183", "33,000", "-8.30%", "down", 57],
  ],
  kosdaq: [
    ["알테오젠", "333,000", "441,868", "17,500", "-4.99%", "down", 38],
    ["에코프로비엠", "150,900", "683,987", "15,800", "-9.48%", "down", 45],
    ["에코프로", "103,000", "1,018,580", "11,500", "-10.04%", "down", 52],
    ["레인보우로보틱스", "503,000", "156,483", "70,000", "-12.22%", "down", 59],
    ["주성엔지니어링", "184,200", "1,586,196", "13,700", "-6.92%", "down", 43],
    ["코오롱티슈진", "95,200", "337,655", "6,400", "-6.30%", "down", 50],
    ["원익IPS", "150,100", "1,163,952", "22,400", "-12.99%", "down", 57],
    ["리노공업", "84,900", "1,251,301", "7,500", "-8.12%", "down", 41],
    ["HLB", "47,500", "957,135", "3,300", "-6.50%", "down", 48],
    ["이오테크닉스", "460,000", "163,127", "58,000", "-11.20%", "down", 55],
    ["삼천당제약", "223,500", "152,029", "18,000", "-7.45%", "down", 39],
    ["에이비엘바이오", "92,100", "385,324", "5,600", "-5.73%", "down", 46],
    ["리가켐바이오", "138,000", "567,932", "4,100", "+3.06%", "up", 53],
    ["피에스케이", "159,700", "491,690", "20,500", "-11.38%", "down", 60],
    ["심텍", "120,500", "757,819", "13,500", "-10.07%", "down", 44],
    ["파두", "89,800", "2,476,513", "26,100", "-22.52%", "down", 51],
    ["펩트론", "188,500", "223,878", "16,500", "-8.05%", "down", 58],
    ["HPSP", "53,000", "3,542,095", "7,000", "-11.67%", "down", 42],
    ["디앤디파마텍", "96,100", "1,285,279", "11,400", "-10.60%", "down", 49],
    ["ISC", "190,400", "485,946", "7,800", "-3.94%", "down", 56],
    ["제주반도체", "110,800", "4,739,498", "23,200", "-17.31%", "down", 40],
    ["케어젠", "69,500", "82,393", "3,400", "-4.66%", "down", 47],
    ["로보티즈", "254,500", "218,141", "34,500", "-11.94%", "down", 54],
    ["유진테크", "162,000", "202,854", "25,300", "-13.51%", "down", 38],
    ["서진시스템", "56,700", "2,002,098", "9,700", "-14.61%", "down", 45],
    ["보로노이", "185,900", "68,758", "14,600", "-7.28%", "down", 52],
    ["하나마이크론", "49,650", "2,921,642", "7,150", "-12.59%", "down", 59],
    ["테스", "157,700", "315,745", "25,700", "-14.01%", "down", 43],
    ["현대무벡스", "26,850", "1,174,599", "3,950", "-12.82%", "down", 50],
    ["휴젤", "242,000", "72,896", "11,000", "-4.35%", "down", 57],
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
  신한지주: "055550",
  현대모비스: "012330",
  삼성SDI: "006400",
  셀트리온: "068270",
  "LS ELECTRIC": "010120",
  HD현대일렉트릭: "267260",
  효성중공업: "298040",
  LG전자: "066570",
  한화오션: "042660",
  NAVER: "035420",
  하나금융지주: "086790",
  "KODEX 200": "069500",
  삼성화재: "000810",
  HD한국조선해양: "009540",
  알테오젠: "196170",
  에코프로비엠: "247540",
  에코프로: "086520",
  레인보우로보틱스: "277810",
  주성엔지니어링: "036930",
  코오롱티슈진: "950160",
  원익IPS: "240810",
  리노공업: "058470",
  HLB: "028300",
  이오테크닉스: "039030",
  삼천당제약: "000250",
  에이비엘바이오: "298380",
  리가켐바이오: "141080",
  피에스케이: "319660",
  심텍: "222800",
  파두: "440110",
  펩트론: "087010",
  HPSP: "403870",
  디앤디파마텍: "347850",
  ISC: "095340",
  제주반도체: "080220",
  케어젠: "214370",
  로보티즈: "108490",
  유진테크: "084370",
  서진시스템: "178320",
  보로노이: "310210",
  하나마이크론: "067310",
  테스: "095610",
  현대무벡스: "319400",
  휴젤: "145020",
};

const state = loadState();
const elements = {
  marketScreen: document.querySelector("#marketScreen"),
  detailScreen: document.querySelector("#detailScreen"),
  detailBackButton: document.querySelector("#detailBackButton"),
  detailName: document.querySelector("#detailName"),
  detailPrice: document.querySelector("#detailPrice"),
  detailChange: document.querySelector("#detailChange"),
  detailCode: document.querySelector("#detailCode"),
  detailMarket: document.querySelector("#detailMarket"),
  detailMiniChart: document.querySelector("#detailMiniChart"),
  priceChart: document.querySelector("#priceChart"),
  volumeChart: document.querySelector("#volumeChart"),
  axisCurrent: document.querySelector("#axisCurrent"),
  rankingList: document.querySelector("#rankingList"),
  tabs: [...document.querySelectorAll(".market-tab")],
  template: document.querySelector("#rankingRowTemplate"),
  toast: document.querySelector("#toast"),
};

const marketOrder = ["kospi", "kosdaq"];
let activeMarket = "kospi";
let toastTimer = 0;
let touchStartX = 0;
let touchStartY = 0;
let touchCurrentX = 0;
let isSwiping = false;
let didSwipe = false;
let activePointerId = null;
let isSwitchingMarket = false;

init();

function init() {
  bindEvents();
  renderMarket();
  registerServiceWorker();
}

function bindEvents() {
  elements.detailBackButton.addEventListener("click", closeDetail);
  elements.tabs.forEach((button) => {
    button.addEventListener("click", () => switchMarket(button.dataset.market));
  });
  elements.rankingList.addEventListener("touchstart", handleTouchStart, { passive: true });
  elements.rankingList.addEventListener("touchmove", handleTouchMove, { passive: true });
  elements.rankingList.addEventListener("touchend", handleTouchEnd);
  elements.rankingList.addEventListener("touchcancel", resetSwipe);
  elements.rankingList.addEventListener("pointerdown", handlePointerStart);
  elements.rankingList.addEventListener("pointermove", handlePointerMove);
  elements.rankingList.addEventListener("pointerup", handlePointerEnd);
  elements.rankingList.addEventListener("pointercancel", resetSwipe);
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
    row.addEventListener("click", () => {
      if (didSwipe) return;
      openDetail(stock);
    });
    elements.rankingList.append(row);
  });
}

function switchMarket(nextMarket, direction = getDirection(nextMarket)) {
  if (isSwitchingMarket || !markets[nextMarket] || nextMarket === activeMarket) return;

  const list = elements.rankingList;
  isSwitchingMarket = true;
  list.classList.add(`is-exiting-${direction}`);

  window.setTimeout(() => {
    activeMarket = nextMarket;
    updateTabs();
    renderMarket();
    list.classList.remove("is-exiting-left", "is-exiting-right");
    list.classList.add(`is-entering-${direction}`);
    list.getBoundingClientRect();
    list.classList.remove(`is-entering-${direction}`);
    window.setTimeout(() => {
      isSwitchingMarket = false;
    }, 190);
  }, 130);
}

function updateTabs() {
  elements.tabs.forEach((tab) => {
    tab.classList.toggle("is-active", tab.dataset.market === activeMarket);
  });
}

function getDirection(nextMarket) {
  return marketOrder.indexOf(nextMarket) > marketOrder.indexOf(activeMarket) ? "left" : "right";
}

function handleTouchStart(event) {
  if (isSwitchingMarket) return;
  const touch = event.touches[0];
  startSwipe(touch.clientX, touch.clientY);
}

function handleTouchMove(event) {
  if (isSwitchingMarket) return;
  const touch = event.touches[0];
  moveSwipe(touch.clientX, touch.clientY);
}

function handleTouchEnd() {
  if (isSwitchingMarket) return;
  endSwipe();
}

function handlePointerStart(event) {
  if (isSwitchingMarket) return;
  if (event.button !== 0 && event.pointerType === "mouse") return;
  activePointerId = event.pointerId;
  event.currentTarget.setPointerCapture?.(event.pointerId);
  startSwipe(event.clientX, event.clientY);
}

function handlePointerMove(event) {
  if (isSwitchingMarket) return;
  if (activePointerId !== event.pointerId) return;
  moveSwipe(event.clientX, event.clientY);
}

function handlePointerEnd(event) {
  if (isSwitchingMarket) return;
  if (activePointerId !== event.pointerId) return;
  activePointerId = null;
  endSwipe();
}

function startSwipe(clientX, clientY) {
  touchStartX = clientX;
  touchStartY = clientY;
  touchCurrentX = clientX;
  isSwiping = false;
  didSwipe = false;
}

function moveSwipe(clientX, clientY) {
  const deltaX = clientX - touchStartX;
  const deltaY = clientY - touchStartY;

  touchCurrentX = clientX;
  if (!isSwiping && Math.abs(deltaX) > 12 && Math.abs(deltaX) > Math.abs(deltaY) * 1.4) {
    isSwiping = true;
    elements.rankingList.classList.add("is-dragging");
  }

  if (!isSwiping) return;
  const dragX = Math.max(-34, Math.min(34, deltaX * 0.32));
  elements.rankingList.style.transform = `translateX(${dragX}px)`;
}

function endSwipe() {
  if (!isSwiping) {
    resetSwipe();
    return;
  }

  const deltaX = touchCurrentX - touchStartX;
  const currentIndex = marketOrder.indexOf(activeMarket);
  const nextIndex = deltaX < -52 ? currentIndex + 1 : deltaX > 52 ? currentIndex - 1 : currentIndex;
  didSwipe = nextIndex !== currentIndex && marketOrder[nextIndex];
  resetSwipe();

  if (didSwipe) {
    const nextMarket = marketOrder[nextIndex];
    switchMarket(nextMarket, deltaX < 0 ? "left" : "right");
    window.setTimeout(() => {
      didSwipe = false;
    }, 220);
  }
}

function resetSwipe() {
  elements.rankingList.classList.remove("is-dragging");
  elements.rankingList.style.transform = "";
  isSwiping = false;
  activePointerId = null;
}

function openDetail(stock) {
  const [name, price, volume, change, rate, direction] = stock;
  const code = marketCodes[name] || "";
  const isUp = direction === "up";
  const arrow = isUp ? "▲" : "▼";
  const marketName = activeMarket === "kospi" ? "코스피" : "코스닥";

  elements.detailScreen.classList.toggle("is-up", isUp);
  elements.detailName.textContent = name;
  elements.detailPrice.textContent = price;
  elements.detailChange.textContent = `${change} ${arrow} ${rate.replace("+", "").replace("-", "")}`;
  elements.detailCode.textContent = code ? `A${code}` : "A------";
  elements.detailMarket.textContent = marketName;
  elements.axisCurrent.textContent = price;
  elements.detailMiniChart.innerHTML = renderMiniChart(name);
  elements.priceChart.innerHTML = renderPriceChart(name, isUp);
  elements.volumeChart.innerHTML = renderVolumeChart(name, volume);
  elements.marketScreen.classList.add("is-hidden");
  elements.detailScreen.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function closeDetail() {
  elements.detailScreen.classList.add("is-hidden");
  elements.marketScreen.classList.remove("is-hidden");
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderMiniChart(name) {
  const points = makeSeries(name, 28, 95, 44, 0.76);
  return `
    <svg viewBox="0 0 110 55" role="img" aria-label="미니 차트">
      <path d="${toLinePath(points)}" fill="none" stroke="#6aa5d7" stroke-width="2" />
      <line x1="0" y1="10" x2="110" y2="10" stroke="#d8dce2" stroke-dasharray="3 3" />
    </svg>
  `;
}

function renderPriceChart(name, isUp) {
  const base = makeSeries(name, 96, 430, 332, 2.15);
  const fast = smoothSeries(base, 0.72, -7);
  const slow = smoothSeries(base, 0.55, 9);
  const candleSeed = hashText(name);
  const candles = base
    .filter((_, index) => index % 2 === 0)
    .map((point, index) => {
      const wiggle = ((candleSeed + index * 17) % 13) - 6;
      const color = index % 3 === 0 ? "#dc5050" : "#316fc0";
      return `<line x1="${point.x}" y1="${point.y - 8 - wiggle}" x2="${point.x}" y2="${point.y + 8 + wiggle}" stroke="${color}" stroke-width="1.2" />
        <rect x="${point.x - 1.8}" y="${point.y - 4}" width="3.6" height="8" fill="${color}" />`;
    })
    .join("");

  return `
    <svg viewBox="0 0 430 332" preserveAspectRatio="none" role="img" aria-label="가격 차트">
      <g stroke="#e8dada" stroke-width="1">
        <line x1="0" y1="68" x2="430" y2="68" />
        <line x1="0" y1="146" x2="430" y2="146" />
        <line x1="0" y1="224" x2="430" y2="224" />
        <line x1="42" y1="0" x2="42" y2="332" stroke-dasharray="4 4" stroke="#9aa3ad" />
        <line x1="274" y1="0" x2="274" y2="332" stroke-dasharray="4 4" stroke="#9aa3ad" />
      </g>
      <g>${candles}</g>
      <path d="${toLinePath(base)}" fill="none" stroke="${isUp ? "#d94242" : "#356fb6"}" stroke-width="1.7" />
      <path d="${toLinePath(fast)}" fill="none" stroke="#e21f8a" stroke-width="1.6" />
      <path d="${toLinePath(slow)}" fill="none" stroke="#b833df" stroke-width="1.6" />
    </svg>
  `;
}

function renderVolumeChart(name) {
  const seed = hashText(`${name}volume`);
  const bars = Array.from({ length: 95 }, (_, index) => {
    const x = index * 4.56;
    const wave = Math.abs(Math.sin((seed + index * 11) / 8));
    const spike = index % 13 === 0 ? 52 : 0;
    const height = 18 + wave * 78 + spike;
    const y = 150 - Math.min(132, height);
    const color = index % 3 === 0 ? "#d84f54" : "#3272c7";
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="2.9" height="${(150 - y).toFixed(1)}" fill="${color}" opacity="0.86" />`;
  }).join("");
  const line = makeSeries(`${name}vol`, 70, 430, 150, 0.52, 54);

  return `
    <svg viewBox="0 0 430 150" preserveAspectRatio="none" role="img" aria-label="거래량 차트">
      <g stroke="#efe2e2" stroke-width="1">
        <line x1="0" y1="38" x2="430" y2="38" />
        <line x1="0" y1="76" x2="430" y2="76" />
        <line x1="0" y1="114" x2="430" y2="114" />
      </g>
      ${bars}
      <path d="${toLinePath(line)}" fill="none" stroke="#1d5dd1" stroke-width="1.3" />
      <path d="${toLinePath(smoothSeries(line, 0.7, 4))}" fill="none" stroke="#e12c8d" stroke-width="1.2" />
      <path d="${toLinePath(smoothSeries(line, 0.55, -2))}" fill="none" stroke="#f0a51b" stroke-width="1.2" />
    </svg>
  `;
}

function makeSeries(key, count, width, height, lift, center = null) {
  const seed = hashText(key);
  return Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);
    const growth = Math.pow(t, lift);
    const noise = Math.sin((seed + index * 5) / 6) * 0.028 + Math.sin(index / 2.3) * 0.018;
    const lateSurge = t > 0.72 ? Math.pow((t - 0.72) / 0.28, 2) * 0.24 : 0;
    const yRatio = center === null ? 0.94 - growth * 0.78 - lateSurge + noise : 0.52 + noise * 5;
    return {
      x: Number((t * width).toFixed(2)),
      y: Number(Math.max(6, Math.min(height - 8, yRatio * height)).toFixed(2)),
    };
  });
}

function smoothSeries(points, factor, offset) {
  return points.map((point, index) => {
    const prev = points[Math.max(0, index - 2)];
    const next = points[Math.min(points.length - 1, index + 2)];
    return {
      x: point.x,
      y: Number(((prev.y + point.y * factor + next.y) / (2 + factor) + offset).toFixed(2)),
    };
  });
}

function toLinePath(points) {
  return points.map((point, index) => `${index ? "L" : "M"}${point.x},${point.y}`).join(" ");
}

function hashText(text) {
  return [...text].reduce((sum, char) => sum + char.charCodeAt(0), 0);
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
    const storage = getStorage();
    return { ...fallback, ...JSON.parse(storage?.getItem(STORAGE_KEY) || "null") };
  } catch {
    return fallback;
  }
}

function persist() {
  const storage = getStorage();
  if (storage) {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

function getStorage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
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
