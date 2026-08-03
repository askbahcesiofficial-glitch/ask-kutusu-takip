const MS_PER_DAY = 24 * 60 * 60 * 1000;
const TRACKING_CODE_PREFIX = "2153694";
const TURKEY_TIME_ZONE = "Europe/Istanbul";
const TURKEY_DATE_PARTS_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: TURKEY_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const TURKEY_DATE_TIME_PARTS_FORMATTER = new Intl.DateTimeFormat("en-CA", {
  timeZone: TURKEY_TIME_ZONE,
  hourCycle: "h23",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});
const TURKEY_DISPLAY_DATE_FORMATTER = new Intl.DateTimeFormat("tr-TR", {
  timeZone: TURKEY_TIME_ZONE,
  day: "numeric",
  month: "long",
  year: "numeric",
});
const CUSTOMS_EXTRA_WAIT_DAYS = 10;
const BASE_TRANSIT_DAYS = 17;
const TOTAL_TRANSIT_DAYS = BASE_TRANSIT_DAYS + CUSTOMS_EXTRA_WAIT_DAYS;
const DELIVERY_DAY_OFFSET = TOTAL_TRANSIT_DAYS - 1;

const orderShipments = [
  ...Array.from({ length: 31 }, (_, index) => buildShipment(index + 1, 8)),
];

const baseTimeline = [
  {
    day: 1,
    title: "Sipariş oluşturuldu",
    location: "Shenzhen, Çin - Satıcı hazırlık deposu",
    copy: "Sipariş kaydı oluşturuldu ve ürün satıcı hazırlık deposunda işleme alındı.",
  },
  {
    day: 2,
    title: "Ürün paketleme sürecine alındı",
    location: "Shenzhen, Çin - Aşk Kutusu çıkış hazırlık birimi",
    copy: "Ürün korumalı paketleme ve çıkış hazırlığı için operasyon birimine aktarıldı.",
  },
  {
    day: 3,
    title: "Paketleme ve barkod işlemi tamamlandı",
    location: "Shenzhen, Çin - Operasyon deposu",
    copy: "Paketleme tamamlandı, gönderiye takip barkodu ve depo çıkış etiketi tanımlandı.",
  },
  {
    day: 4,
    title: "Çin içi transfer süreci başladı",
    location: "Shenzhen - Guangzhou, Çin - Bölgesel transfer hattı",
    copy: "Gönderi uluslararası çıkış için Shenzhen deposundan Guangzhou hattına sevk edildi.",
  },
  {
    day: 5,
    title: "Ana çıkış merkezine ulaştı",
    location: "Guangzhou, Çin - Uluslararası çıkış deposu",
    copy: "Paket Guangzhou uluslararası çıkış deposuna ulaştı ve ihracat sırasına alındı.",
  },
  {
    day: 6,
    title: "İhracat evrakları kontrol ediliyor",
    location: "Guangzhou, Çin - Çin gümrük ön kontrol birimi",
    copy: "İhracat evrakları ve gönderi bilgileri Çin gümrük ön kontrolünde inceleniyor.",
  },
  {
    day: 7,
    title: "Çin gümrük çıkış sırasında bekliyor",
    location: "Guangzhou Baiyun, Çin - Havalimanı kargo gümrüğü",
    copy: "Gönderi Çin çıkış gümrüğü sırasında bekliyor; Dubai aktarmalı rota planı korunuyor.",
  },
  {
    day: 8,
    title: "Çin çıkış onayı alındı",
    marker: "✈",
    location: "Guangzhou Baiyun, Çin - Uluslararası kargo terminali",
    copy: "Çin çıkış onayı tamamlandı ve paket Dubai aktarma seferine yönlendirildi.",
  },
  {
    day: 9,
    title: "Dubai aktarma merkezine ulaştı",
    location: "Dubai, BAE - Al Maktoum kargo aktarma merkezi",
    copy: "Paket Dubai aktarma merkezine ulaştı ve Türkiye bağlantısı için kayıt altına alındı.",
  },
  {
    day: 10,
    title: "Dubai aktarma ayrıştırması yapılıyor",
    location: "Dubai, BAE - Bölgesel ayrıştırma hub'ı",
    copy: "Gönderi Dubai aktarma merkezinde Türkiye varış rotasına göre ayrıştırılıyor.",
  },
  {
    day: 11,
    title: "Bağlantı uçuşu ve çıkış planı bekleniyor",
    location: "Dubai, BAE - Türkiye bağlantı hattı",
    copy: "Paket Dubai'de bağlantı uçuşu ve çıkış planı için aktarma bekleme sürecinde.",
  },
  {
    day: 12,
    title: "Dubai çıkış işlemleri tamamlandı",
    marker: "✈",
    location: "Dubai, BAE - Türkiye sevk terminali",
    copy: "Dubai çıkış işlemleri tamamlandı; gönderi İstanbul varış hattına sevk edildi.",
  },
  {
    day: 13,
    title: "Türkiye varış merkezine ulaştı",
    location: "İstanbul, Türkiye - İstanbul Havalimanı kargo terminali",
    copy: "Gönderi İstanbul Havalimanı kargo terminaline ulaştı ve varış kaydı oluşturuldu.",
  },
  {
    day: 14,
    title: "Türkiye gümrük sırasına alındı",
    location: "İstanbul, Türkiye - İthalat gümrük kontrol alanı",
    copy: "Paket ithalat gümrük kontrol alanına alındı ve işlem sırasını bekliyor.",
  },
  {
    day: 15,
    title: "Gümrük kontrolünde bekliyor",
    location: "İstanbul, Türkiye - Gümrük işlem merkezi",
    copy: "Gönderi yerel teslimat öncesi gümrük kontrolünde bekliyor.",
  },
  {
    day: 16,
    title: "Gümrükten çıktı, yerel dağıtıma sevk edildi",
    location: "İstanbul, Türkiye - Yerel dağıtım transfer merkezi",
    copy: "Gümrük işlemleri tamamlandı ve paket yerel dağıtım transfer merkezine sevk edildi.",
  },
  {
    day: 17,
    title: "Sipariş teslim edildi",
    marker: "✓",
    location: "Türkiye - Alıcı teslimat bölgesi",
    copy: "Gönderi alıcı teslimat bölgesinde teslim edildi.",
  },
];

const timeline = extendCustomsWait(baseTimeline, {
  afterDay: 15,
  extraDays: CUSTOMS_EXTRA_WAIT_DAYS,
  makeItem: (day, offset) => ({
    day,
    title: "Gümrük kontrolünde bekliyor",
    location: "İstanbul, Türkiye - Gümrük işlem merkezi",
    copy:
      offset === CUSTOMS_EXTRA_WAIT_DAYS
        ? "Gönderi gümrük kontrolünde bekliyor; son ek inceleme günü tamamlanmak üzere."
        : "Gönderi gümrük kontrolünde bekliyor; ek inceleme süreci devam ediyor.",
  }),
});

const form = document.querySelector("#trackingForm");
const orderInput = document.querySelector("#orderInput");
const dateInput = document.querySelector("#dateInput");
const lookupError = document.querySelector("#lookupError");
const orderCode = document.querySelector("#orderCode");
const statusTitle = document.querySelector("#statusTitle");
const statusCopy = document.querySelector("#statusCopy");
const dayValue = document.querySelector("#dayValue");
const deliveryDate = document.querySelector("#deliveryDate");
const statePill = document.querySelector("#statePill");
const scanId = document.querySelector("#scanId");
const currentLocation = document.querySelector("#currentLocation");
const lastUpdated = document.querySelector("#lastUpdated");
const activeStage = document.querySelector("#activeStage");
const localCarrier = document.querySelector("#localCarrier");
const progressFill = document.querySelector("#progressFill");
const progressLabel = document.querySelector("#progressLabel");
const timelineList = document.querySelector("#timelineList");
const routeProgress = document.querySelector("#routeProgress");
const gaugeMeter = document.querySelector("#gaugeMeter");
const statusNeedle = document.querySelector("#statusNeedle");
const copyLinkButton = document.querySelector("#copyLinkButton");
const toast = document.querySelector("#toast");

if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}

function extendCustomsWait(baseTimeline, { afterDay, extraDays, makeItem }) {
  return baseTimeline
    .flatMap((item) => {
      const timelineItem = item.day > afterDay ? { ...item, day: item.day + extraDays } : item;

      if (item.day !== afterDay) return [timelineItem];

      const waitDays = Array.from({ length: extraDays }, (_, index) =>
        makeItem(afterDay + index + 1, index + 1),
      );

      return [timelineItem, ...waitDays];
    })
    .sort((a, b) => a.day - b.day);
}

function normalizeOrderCode(value) {
  return String(value || "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "");
}

function buildShipment(day, month, year = 2026) {
  const dayPart = String(day).padStart(2, "0");
  const monthPart = String(month).padStart(2, "0");
  const yearPart = String(year).slice(-2);

  return {
    code: `${TRACKING_CODE_PREFIX}${dayPart}${monthPart}${yearPart}`,
    shipDate: `${year}-${monthPart}-${dayPart}`,
  };
}

function orderNumberFromCode(code) {
  return code.replace(/^AO-/, "");
}

const shipmentIndex = new Map();

orderShipments.forEach((shipment) => {
  const number = orderNumberFromCode(shipment.code);
  [shipment.code, shipment.code.replace("-", ""), number, `#${number}`].forEach((alias) => {
    shipmentIndex.set(normalizeOrderCode(alias), shipment);
  });
});

function findShipment(order) {
  return shipmentIndex.get(normalizeOrderCode(order));
}

function getShipmentElapsedDays(shipment) {
  const shipDate = parseLocalDate(shipment.shipDate);
  if (!shipDate) return 0;
  return Math.floor((startOfToday() - shipDate) / MS_PER_DAY);
}

function isShipmentActive(shipment) {
  return getShipmentElapsedDays(shipment) >= 0;
}

function getCurrentShipmentDay(shipment) {
  return clamp(getShipmentElapsedDays(shipment) + 1, 1, TOTAL_TRANSIT_DAYS);
}

function getDayLocation(day) {
  return timeline[clamp(day, 1, TOTAL_TRANSIT_DAYS) - 1].location;
}

function getPublicLocation(location) {
  const parts = String(location || "").split(" - ");
  if (parts.length <= 1) return location;
  return parts.slice(0, -1).join(" - ");
}

function getGaugeStatusLabel(day) {
  if (day <= 1) return "SİPARİŞ OLUŞTURULDU";
  if (day < TOTAL_TRANSIT_DAYS) return "TAŞIMA DURUMUNDA";
  return "TESLİM EDİLDİ";
}

function getGaugeStage(day) {
  if (day <= 1) return 1;
  if (day <= 7) return 2;
  if (day <= 12) return 3;
  if (day < TOTAL_TRANSIT_DAYS) return 4;
  return 5;
}

function setGaugeNeedle(day) {
  if (!statusNeedle || !gaugeMeter) return;
  const stage = getGaugeStage(day);
  const stageAngles = {
    1: -158,
    2: -124,
    3: -90,
    4: -56,
    5: -22,
  };
  const angle = stageAngles[stage];
  gaugeMeter.dataset.stage = String(stage);
  statusNeedle.style.setProperty("--needle-angle", `${angle}deg`);
}

function getRouteContext(currentDay, shipDate, shipment) {
  const lastScanDate = addDays(shipDate, Math.max(currentDay - 1, 0));
  const scanSuffix = orderNumberFromCode(shipment.code);
  const location = getDayLocation(currentDay);

  if (currentDay <= 3) {
    return {
      stage: "china",
      state: "Hazırlıkta",
      location,
      activeStage: "Sipariş hazırlık ve barkod",
      localCarrier: "Türkiye ağı bekleniyor",
      scan: `AO-CN-PREP-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "10:20"),
    };
  }

  if (currentDay <= 5) {
    return {
      stage: "china",
      state: "Çin içi transferde",
      location,
      activeStage: "Guangzhou çıkış transferi",
      localCarrier: "Türkiye ağı bekleniyor",
      scan: `AO-CN-TRF-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "13:40"),
    };
  }

  if (currentDay <= 7) {
    return {
      stage: "china",
      state: "Çin gümrükte bekliyor",
      location,
      activeStage: "Çin gümrük çıkış kontrolü",
      localCarrier: "Türkiye ağı bekleniyor",
      scan: `AO-CN-CUS-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "15:05"),
    };
  }

  if (currentDay === 8) {
    return {
      stage: "china",
      state: "Çin çıkış yaptı",
      location,
      activeStage: "Uluslararası çıkış tamamlandı",
      localCarrier: "Türkiye ağı bekleniyor",
      scan: `AO-CN-DEP-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "18:20"),
    };
  }

  if (currentDay <= 12) {
    return {
      stage: "dubai",
      state: currentDay === 12 ? "Dubai çıkışta" : "Dubai aktarmada",
      location,
      activeStage: "Dubai aktarma ve bağlantı uçuşu",
      localCarrier: "Türkiye ağı bekleniyor",
      scan: `AO-DXB-HUB-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "09:35"),
    };
  }

  if (currentDay <= 15 + CUSTOMS_EXTRA_WAIT_DAYS) {
    return {
      stage: "turkey",
      state: currentDay === 13 ? "Türkiye varışta" : "Türkiye gümrükte bekliyor",
      location,
      activeStage: "İstanbul varış ve ithalat gümrüğü",
      localCarrier: "Yerel taşıyıcı hazırlanıyor",
      scan: `AO-TR-ARR-${scanSuffix}`,
      lastScan: formatScanTime(lastScanDate, "16:45"),
    };
  }

  return {
    stage: "local",
    state: currentDay === TOTAL_TRANSIT_DAYS ? "Teslim edildi" : "Yerel dağıtıma sevk edildi",
    location,
    activeStage: currentDay === TOTAL_TRANSIT_DAYS ? "Teslim edildi" : "Yerel dağıtım hazırlığı",
    localCarrier: currentDay === TOTAL_TRANSIT_DAYS ? "Teslimat tamamlandı" : "Türkiye teslimat ağı",
    scan: `AO-TR-LOCAL-${scanSuffix}`,
    lastScan: formatScanTime(lastScanDate, currentDay === TOTAL_TRANSIT_DAYS ? "20:10" : "11:55"),
  };
}

function parseLocalDate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(Date.UTC(year, month - 1, day));
}

function toInputDate(date) {
  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  return new Date(date.getTime() + days * MS_PER_DAY);
}

function startOfToday() {
  const { year, month, day } = getTurkeyDateParts();
  return new Date(Date.UTC(year, month - 1, day));
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatDate(date) {
  return TURKEY_DISPLAY_DATE_FORMATTER.format(date);
}

function formatScanTime(date, time) {
  return `${formatDate(date)} ${time} TSİ`;
}

function getTurkeyDateParts(date = new Date(), withTime = false) {
  const formatter = withTime ? TURKEY_DATE_TIME_PARTS_FORMATTER : TURKEY_DATE_PARTS_FORMATTER;
  const parts = {};
  formatter.formatToParts(date).forEach((part) => {
    if (part.type !== "literal") parts[part.type] = Number(part.value);
  });

  return {
    year: parts.year,
    month: parts.month,
    day: parts.day,
    hour: (parts.hour || 0) % 24,
    minute: parts.minute || 0,
    second: parts.second || 0,
  };
}

function getMillisecondsUntilTurkeyMidnight() {
  const now = new Date();
  const { hour, minute, second } = getTurkeyDateParts(now, true);
  const elapsedToday = ((hour * 60 + minute) * 60 + second) * 1000 + now.getMilliseconds();
  return Math.max(MS_PER_DAY - elapsedToday + 1000, 1000);
}

function defaultOrderCode() {
  const { year, month, day } = getTurkeyDateParts();
  return `${TRACKING_CODE_PREFIX}${String(day).padStart(2, "0")}${String(month).padStart(
    2,
    "0",
  )}${String(year).slice(-2)}`;
}

function getStateFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const order = params.get("order");
  return { order };
}

function buildTrackingUrl(order) {
  const url = new URL(window.location.href);
  url.search = "";
  if (order) url.searchParams.set("order", order);
  return url.toString();
}

function updateUrl(order) {
  window.history.replaceState({}, "", buildTrackingUrl(order));
}

function renderTimeline(currentDay) {
  timelineList.innerHTML = "";

  timeline.slice(0, clamp(currentDay, 1, TOTAL_TRANSIT_DAYS)).forEach((item) => {
    const li = document.createElement("li");
    li.className = item.day < currentDay ? "is-complete" : "is-current";

    const marker = document.createElement("span");
    marker.className = "timeline-marker";
    marker.textContent = item.marker || String(item.day).padStart(2, "0");

    const day = document.createElement("span");
    day.className = "timeline-day";
    day.textContent = `${item.day}. Gün`;

    const body = document.createElement("span");
    body.className = "timeline-body";

    const title = document.createElement("span");
    title.className = "timeline-title";
    title.textContent = item.title;

    const location = document.createElement("span");
    location.className = "timeline-location";
    location.textContent = item.location;

    const copy = document.createElement("span");
    copy.className = "timeline-copy";
    copy.textContent = item.copy;

    body.append(day, title, location, copy);
    li.append(marker, body);
    timelineList.append(li);
  });

  const active = timelineList.querySelector(".is-current");
  if (active) {
    timelineList.scrollTop =
      active.offsetTop - timelineList.clientHeight / 2 + active.clientHeight / 2;
  }
}

function setRouteState(currentDay, progressPercent) {
  const points = document.querySelectorAll("[data-point]");
  points.forEach((point) => {
    point.classList.remove("is-active", "is-complete");
  });

  const china = document.querySelector('[data-point="china"]');
  const dubai = document.querySelector('[data-point="dubai"]');
  const turkey = document.querySelector('[data-point="turkey"]');

  if (currentDay < 1) {
    routeProgress.style.transform = "translateY(-50%) scaleX(0)";
    return;
  }

  if (currentDay <= 8) china.classList.add("is-active");
  if (currentDay > 8) china.classList.add("is-complete");
  if (currentDay >= 9 && currentDay <= 12) dubai.classList.add("is-active");
  if (currentDay > 12) dubai.classList.add("is-complete");
  if (currentDay >= 13) turkey.classList.add("is-active");

  routeProgress.style.transform = `translateY(-50%) scaleX(${progressPercent / 100})`;
}

function setStageState(stage) {
  const stages = ["china", "dubai", "turkey", "local"];
  const currentIndex = stages.indexOf(stage);

  document.querySelectorAll("[data-stage]").forEach((item) => {
    const index = stages.indexOf(item.dataset.stage);
    item.classList.remove("is-active", "is-complete");

    if (currentIndex === -1) return;
    if (index < currentIndex) item.classList.add("is-complete");
    if (index === currentIndex) item.classList.add("is-active");
  });
}

function setViewMode(mode) {
  document.body.classList.toggle("has-result", mode === "result");
  document.body.classList.toggle("has-lookup-error", mode === "error");
}

function renderEmptyState() {
  setViewMode("empty");
  orderInput.value = "";
  dateInput.value = "";
  lookupError.textContent = "";
  orderCode.textContent = "Aşk Kutusu";
  dayValue.textContent = "-";
  deliveryDate.textContent = "-";
  currentLocation.textContent = "Kod girildikten sonra görüntülenir";
  lastUpdated.textContent = "Kod bekleniyor";
  activeStage.textContent = "Sipariş kodu bekleniyor";
  localCarrier.textContent = "Kod girildikten sonra görüntülenir";
  scanId.textContent = "Sipariş numarası";
  statePill.textContent = "Kod bekleniyor";
  statePill.classList.remove("is-warning");
  setGaugeNeedle(1);
  statusTitle.textContent = "Sipariş numaranızı giriniz";
  statusCopy.textContent =
    "Gönderi hareketlerini görüntülemek için Aşk Kutusu sipariş numaranızı yazın.";
  progressFill.style.width = "0%";
  progressLabel.textContent = "0%";
  timelineList.innerHTML = "";
  setRouteState(0, 0);
  setStageState(null);
}

function renderUnknownOrder(order) {
  setViewMode("error");
  orderInput.value = order;
  dateInput.value = "";
  lookupError.textContent = "Sipariş kodu bulunamadı";
  orderCode.textContent = order || "Kod bekleniyor";
  dayValue.textContent = "0";
  deliveryDate.textContent = "-";
  currentLocation.textContent = "-";
  lastUpdated.textContent = "-";
  activeStage.textContent = "Kod doğrulanamadı";
  localCarrier.textContent = "-";
  scanId.textContent = "Kod bulunamadı";
  statePill.textContent = "Kontrol gerekli";
  statePill.classList.add("is-warning");
  setGaugeNeedle(1);
  statusTitle.textContent = "Sipariş kodu bulunamadı";
  statusCopy.textContent =
    "Sipariş numarasını kontrol edip tekrar deneyin. Kod Aşk Kutusu takip listesine ekliyse rota otomatik açılır.";
  progressFill.style.width = "0%";
  progressLabel.textContent = "0%";
  timelineList.innerHTML = "";
  setRouteState(0, 0);
  setStageState(null);
}

function renderTracking(shipment) {
  if (!isShipmentActive(shipment)) {
    renderUnknownOrder(shipment.code);
    return;
  }

  setViewMode("result");
  const shipDate = parseLocalDate(shipment.shipDate) || startOfToday();
  const currentDay = getCurrentShipmentDay(shipment);
  const progressPercent = Math.round((currentDay / TOTAL_TRANSIT_DAYS) * 100);
  const routeContext = getRouteContext(currentDay, shipDate, shipment);
  const dayContext = timeline[currentDay - 1];
  const isDelivered = currentDay >= TOTAL_TRANSIT_DAYS;

  orderInput.value = shipment.code;
  dateInput.value = toInputDate(shipDate);
  lookupError.textContent = "";
  orderCode.textContent = shipment.code;
  dayValue.textContent = String(currentDay);
  deliveryDate.textContent = formatDate(addDays(shipDate, DELIVERY_DAY_OFFSET));
  currentLocation.textContent = getPublicLocation(routeContext.location);
  lastUpdated.textContent = routeContext.lastScan;
  activeStage.textContent = routeContext.activeStage;
  localCarrier.textContent = routeContext.localCarrier;
  scanId.textContent = shipment.code;
  statePill.textContent = getGaugeStatusLabel(currentDay);
  statePill.classList.remove("is-warning");
  setGaugeNeedle(currentDay);
  progressFill.style.width = `${progressPercent}%`;
  progressLabel.textContent = `${progressPercent}%`;
  statusTitle.textContent = isDelivered
    ? `${TOTAL_TRANSIT_DAYS}. Gün - Sipariş Teslim Edildi`
    : `${currentDay}. Gün - ${dayContext.title}`;
  statusCopy.textContent = dayContext.copy;

  renderTimeline(currentDay);
  setRouteState(currentDay, progressPercent);
  setStageState(isDelivered ? "local" : routeContext.stage);
}

function applyStateFromInputs() {
  const typedOrder = orderInput.value.trim();
  if (!typedOrder) {
    updateUrl("");
    renderEmptyState();
    return;
  }

  const shipment = findShipment(typedOrder);

  if (!shipment || !isShipmentActive(shipment)) {
    updateUrl(typedOrder);
    renderUnknownOrder(typedOrder);
    return;
  }

  updateUrl(shipment.code);
  renderTracking(shipment);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 1800);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  applyStateFromInputs();
});

if (copyLinkButton) {
  copyLinkButton.addEventListener("click", async () => {
    applyStateFromInputs();
    const shipment = findShipment(orderInput.value);
    if (!shipment || !isShipmentActive(shipment)) {
      showToast("Önce geçerli sipariş kodu girin");
      return;
    }
    const link = buildTrackingUrl(shipment ? shipment.code : orderInput.value.trim());

    try {
      await navigator.clipboard.writeText(link);
      showToast("Link kopyalandı");
    } catch {
      showToast("Kopyalama engellendi");
    }
  });
}

const initialState = getStateFromUrl();
const initialShipment = findShipment(initialState.order);
if (!initialState.order) {
  renderEmptyState();
} else if (initialShipment && isShipmentActive(initialShipment)) {
  renderTracking(initialShipment);
} else {
  renderUnknownOrder(initialState.order);
}

function scheduleTurkeyMidnightRefresh() {
  window.setTimeout(() => {
    applyStateFromInputs();
    scheduleTurkeyMidnightRefresh();
  }, getMillisecondsUntilTurkeyMidnight());
}

scheduleTurkeyMidnightRefresh();
window.requestAnimationFrame(() => window.scrollTo(0, 0));
