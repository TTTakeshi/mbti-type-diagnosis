const trafficDataUrl = "./assets/data/traffic.json";

const formatDate = (value) =>
  new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
  }).format(new Date(value));

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const createLinePath = (values, x, y) =>
  values
    .map((value, index) => `${index === 0 ? "M" : "L"} ${x(index)} ${y(value)}`)
    .join(" ");

async function renderTraffic() {
  const response = await fetch(trafficDataUrl, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Traffic data could not be loaded: ${response.status}`);
  }

  const data = await response.json();
  document.querySelector("#views-count").textContent = data.views.count.toLocaleString("ja-JP");
  document.querySelector("#views-uniques").textContent = data.views.uniques.toLocaleString("ja-JP");
  document.querySelector("#clones-count").textContent = data.clones.count.toLocaleString("ja-JP");
  document.querySelector("#clones-uniques").textContent = data.clones.uniques.toLocaleString("ja-JP");
  document.querySelector("#traffic-updated").textContent =
    `最終更新: ${new Intl.DateTimeFormat("ja-JP", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(data.updatedAt))}`;

  const chart = document.querySelector("#traffic-chart");
  const width = 760;
  const height = 280;
  const margin = { top: 18, right: 18, bottom: 42, left: 44 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;
  const views = data.views.views.map((item) => item.count);
  const clones = data.clones.clones.map((item) => item.count);
  const dates = data.views.views.map((item) => item.timestamp);
  const maxValue = Math.max(1, ...views, ...clones);
  const yMax = Math.ceil(maxValue / 5) * 5;
  const x = (index) => margin.left + (index * plotWidth) / Math.max(1, dates.length - 1);
  const y = (value) => margin.top + plotHeight - (value / yMax) * plotHeight;

  const gridLines = Array.from({ length: 5 }, (_, index) => {
    const value = (yMax / 4) * index;
    const position = y(value);
    return `
      <line class="chart-grid" x1="${margin.left}" x2="${width - margin.right}" y1="${position}" y2="${position}" />
      <text class="chart-label" x="${margin.left - 10}" y="${position + 4}" text-anchor="end">${value}</text>
    `;
  }).join("");

  const dateLabels = dates
    .map((date, index) => {
      if (index % 2 !== 0 && index !== dates.length - 1) return "";
      return `<text class="chart-label" x="${x(index)}" y="${height - 12}" text-anchor="middle">${escapeHtml(formatDate(date))}</text>`;
    })
    .join("");

  const viewsPath = createLinePath(views, x, y);
  const clonesPath = createLinePath(clones, x, y);
  const areaPath = `${viewsPath} L ${x(views.length - 1)} ${margin.top + plotHeight} L ${x(0)} ${margin.top + plotHeight} Z`;
  const viewsPoints = views
    .map((value, index) => `<circle class="chart-point" cx="${x(index)}" cy="${y(value)}" r="4" fill="#f04462"><title>${escapeHtml(formatDate(dates[index]))}: ${value}閲覧</title></circle>`)
    .join("");
  const clonePoints = clones
    .map((value, index) => `<circle class="chart-point" cx="${x(index)}" cy="${y(value)}" r="4" fill="#6c7de8"><title>${escapeHtml(formatDate(dates[index]))}: ${value}クローン</title></circle>`)
    .join("");

  chart.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" aria-label="閲覧数とクローン数の14日推移">
      ${gridLines}
      <path class="views-area" d="${areaPath}" />
      <path class="views-line" d="${viewsPath}" />
      <path class="clones-line" d="${clonesPath}" />
      ${viewsPoints}
      ${clonePoints}
      ${dateLabels}
    </svg>
  `;
}

renderTraffic().catch((error) => {
  const chart = document.querySelector("#traffic-chart");
  chart.textContent = "トラフィックデータを読み込めませんでした。";
  console.error(error);
});
