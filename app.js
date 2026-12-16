const $ = (s) => document.getElementById(s);
const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
const current = Number(today.slice(0, 4));
for (let y = current; y >= 1980; y--) $("year").add(new Option(y, y));
const venues = {
  东京: [8619, 6, 26299, 44, 7880, 11572, 2205, 3],
  大阪: [270, 3889],
  名古屋: [26227],
  香港: [9090, 9093],
  横滨: [11340, 13671],
  西宫: [54],
  神户: [232],
  调布: [8574],
};
function guess(key, v) {
  for (const [name, ids] of Object.entries(venues))
    if (ids.includes(+key)) return name;
  for (const [name, re] of Object.entries({
    横滨: /横浜|横滨|Yokohama/i,
    大阪: /大阪|Osaka/i,
    香港: /Hong Kong|AsiaWorld|香港/i,
    东京: /東京|TOKYO|渋谷|新宿|池袋|秋葉原|下北沢|お台場|六本木|代々木|中野サンプラザ|豊洲|有明|Shibuya/i,
    千叶: /幕張メッセ|千葉市/,
    神户: /神戸|Kobe/i,
    埼玉市: /さいたまスーパーアリーナ/,
    首尔: /Seoul|ソウル|서울/i,
    台北: /台北|Taipei/i,
    名古屋: /名古屋|Nagoya/i,
    上海: /上海|Shanghai/i,
    福冈: /福岡|Fukuoka/i,
    京都: /^京都|Kyoto/i,
    仙台: /仙台|Sendai/i,
    札幌: /札幌|Sapporo/i,
    广岛: /広島|Hiroshima/i,
    川崎: /川崎/,
  }))
    if (re.test(v)) return name;
  return "";
}
function parse(md, year) {
  const events = [];
  const blocks = md
    .replace(/\r/g, "")
    .split(/^\s*(?:[*+-]\s+)?(\d{4}-\d\d-\d\d)\s*\([日月火水木金土]\)/m);
  for (let i = 1; i < blocks.length; i += 2) {
    const date = blocks[i],
      body = blocks[i + 1];
    const title = body.match(
      /\[([^\n]*?)\]\(https?:\/\/(?:www\.)?eventernote\.com\/events\/(\d+)\)/,
    );
    if (!title) continue;
    const venue = body.match(
      /会場[:：]\s*\[(.*?)\]\(https?:\/\/(?:www\.)?eventernote\.com\/places\/(\d+)\)/,
    );
    const v =
      venue?.[1].replace(/^!_/, "").replace(" (サーキットイベント等)", "") ||
      "—";
    events.push({
      key: title[2],
      date,
      d: date.slice(5).replace("-", "."),
      time:
        body.match(/開演\s*(\d{1,2}:\d\d)/)?.[1].padStart(5, "0") || "--:--",
      title: title[1].replace(/\\([\[\]*_])/g, "$1"),
      v,
      city: guess(venue?.[2], v),
      checked: true,
    });
  }
  return events.filter((r) => r.date.startsWith(year + "-"));
}
const sample = [
  ["01.18", "19:00", "Winter Echo Tour / DAY 1", "Zepp Osaka Bayside", "大阪"],
  ["04.02", "17:30", "春の音楽祭「桜の下で」", "日本武道館", "东京"],
  ["07.16", "18:00", "Blue Hour 3rd LIVE", "ぴあアリーナMM", "横滨"],
  [
    "09.21",
    "20:00",
    "Midnight Letters in Hong Kong",
    "AsiaWorld-Arena",
    "香港",
  ],
];
function showSample() {
  $("stats").textContent = tr("sample");
  render(
    $("ticket"),
    sample.map(([d, time, title, v, city]) => ({ d, time, title, v, city })),
    "sample",
    current,
  );
}
let data = [],
  user = "",
  year = "";
function refresh() {
  const list = data.filter((r) => r.checked);
  $("paper").hidden = $("save").hidden = !list.length;
  $("stats").textContent = list.length
    ? render($("ticket"), list, $("anon").checked ? "anonymous" : user, year)
    : tr("one");
}
$("anon").onchange = refresh;
function editor() {
  $("rows").replaceChildren();
  for (const r of data) {
    let div = document.createElement("div"),
      check = document.createElement("input"),
      label = document.createElement("span"),
      city = document.createElement("input");
    div.className = "row";
    check.type = "checkbox";
    check.checked = r.checked;
    check.ariaLabel = tr("include") + " " + r.title;
    check.onchange = () => {
      r.checked = check.checked;
      refresh();
    };
    label.textContent = r.d + " " + r.title;
    city.type = "text";
    city.value = cityName(r.city);
    city.placeholder = tr("city");
    city.maxLength = 15;
    city.ariaLabel = r.v + " " + tr("city");
    city.oninput = () => {
      r.city = city.value.trim();
      if (!message[0] || message[0] === "missing") updateMissing();
      refresh();
    };
    div.append(check, label, city);
    $("rows").append(div);
  }
  $("tools").hidden = false;
  refresh();
  $("paper").scrollTop = 0;
}
$("form").onsubmit = async (e) => {
  e.preventDefault();
  const input = $("uid").value.trim();
  const id =
    input.match(
      /^(?:https?:\/\/)?(?:www\.)?eventernote\.com\/users\/([^/?#]+)/i,
    )?.[1] || input.replace(/^@/, "");
  if (!/^[\p{L}\p{N}_-][\p{L}\p{N}_.-]{0,79}$/u.test(id))
    return notify("badID");
  const y = $("year").value;
  $("go").disabled = true;
  try {
    let map = new Map(),
      total;
    for (let page = 1; page <= 100; page++) {
      notify("loading", y, page);
      const url =
        "https://r.jina.ai/https://www.eventernote.com/users/" +
        encodeURIComponent(id) +
        "/events?year=" +
        y +
        "&sort=event_date&order=DESC&page=" +
        page;
      const res = await fetch(url, {
        credentials: "omit",
        signal: AbortSignal.timeout(35000),
      });
      if (!res.ok) throw issue(res.status === 429 ? "busy" : "failed");
      const md = await res.text();
      if (page === 1)
        total = Number(
          md
            .match(/参加イベント一覧\s*[（(]([\d,]+)[)）]/)?.[1]
            ?.replaceAll(",", ""),
        );
      const before = map.size;
      for (const r of parse(md, y)) map.set(r.key, r);
      if (map.size >= total || (!total && !md.includes("page=" + (page + 1))))
        break;
      if (before === map.size || page === 100) throw issue("partial");
      await new Promise((done) => setTimeout(done, 1200));
    }
    if (total && map.size !== total) throw issue("count", map.size, total);
    const list = [...map.values()]
      .filter((r) => r.date <= today)
      .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    if (!list.length) throw issue("empty");
    user = id;
    year = y;
    data = list;
    editor();
    updateMissing();
    if (innerWidth <= 780) $("preview").scrollIntoView({ behavior: "smooth" });
  } catch (err) {
    notify(...(err.i18n || ["network"]));
  } finally {
    $("go").disabled = false;
  }
};
$("save").onclick = () => {
  $("ticket").toBlob((blob) => {
    if (!blob) return notify("long");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "Live-Receipt-" + year + "-" + lang + ".png";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60000);
  }, "image/png");
};

let message = [];
function issue(...i18n) {
  return Object.assign(new Error(i18n[0]), { i18n });
}
function notify(...args) {
  message = args;
  const key = args[0];
  $("msg").textContent = key
    ? tr(...args) +
      (data.length &&
      [
        "busy",
        "network",
        "failed",
        "empty",
        "partial",
        "count",
        "badID",
      ].includes(key)
        ? tr("last")
        : "")
    : "";
}
function updateMissing() {
  const n = data.filter((r) => !r.city).length;
  if (n) notify("missing", n);
  else notify();
}
function localize() {
  document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
  document.title = "Live Receipt · " + tr("title");
  for (const el of document.querySelectorAll("[data-t]"))
    el.textContent = tr(el.dataset.t);
  for (const btn of document.querySelectorAll("[data-lang]"))
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  $("uid").placeholder = tr("hint");
  $("ticket").setAttribute("aria-label", tr("preview"));
  notify(...message);
  if (data.length) {
    let pos = $("rows").scrollTop;
    editor();
    $("rows").scrollTop = pos;
  } else showSample();
}
for (const btn of document.querySelectorAll("[data-lang]"))
  btn.onclick = () => {
    lang = btn.dataset.lang;
    try {
      localStorage.setItem("receipt-language", lang);
    } catch {}
    localize();
  };
localize();
