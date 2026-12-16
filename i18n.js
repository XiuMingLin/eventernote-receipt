const languages = ["zh", "ja", "en"];
let lang =
  (navigator.languages || [navigator.language])
    .map((s) => s.slice(0, 2))
    .find((s) => languages.includes(s)) || "en";
try {
  const saved = localStorage.getItem("receipt-language");
  if (languages.includes(saved)) lang = saved;
} catch {}
const messages = {
  title: ["年度观演小票", "年間ライブレシート", "Your Live Receipt"],
  tag: [
    "把这一年去过的现场，印在一张小票上。",
    "今年のライブの思い出を、一枚のレシートに。",
    "All the shows you went to this year, on one receipt.",
  ],
  hint: [
    "输入 ID 或粘贴主页链接",
    "ID またはプロフィールの URL",
    "ID or profile URL",
  ],
  year: ["观演年份", "参加年", "Year"],
  go: ["生成我的小票 →", "レシートを作成 →", "Create my receipt →"],
  privacy: [
    "仅查询公开记录。ID 和年份会通过 ",
    "公開されている参加記録のみを取得します。ID と年は ",
    "Your ID and year are sent to Eventernote via ",
  ],
  privacyEnd: [
    " 发送到 Eventernote。图片在浏览器内生成，仅统计日本时间今天及以前的活动。",
    " 経由で Eventernote に送信されます。画像はブラウザ内で作成します。対象は日本時間で本日までのイベントです。",
    ". Only public events through today (Japan time) are included. Your browser creates the image.",
  ],
  hide: [
    "在小票上隐藏账号",
    "レシートの ID を隠す",
    "Hide my ID on the receipt",
  ],
  edit: [
    "选择场次与修改城市",
    "イベントの選択・都市名の編集",
    "Select shows and edit cities",
  ],
  note: [
    "取消勾选可排除活动。未识别的城市可手动填写，留空不计入城市数。",
    "除外するイベントはチェックを外してください。都市名は手入力できます。空欄は都市数に含みません。",
    "Uncheck a show to exclude it. Fill in any missing cities. Blank fields do not count toward the city total.",
  ],
  sample: ["样票 / SAMPLE", "サンプル", "Sample receipt"],
  save: ["下载 PNG ↓", "PNG を保存 ↓", "Download PNG ↓"],
  preview: ["小票预览", "レシートのプレビュー", "Receipt preview"],
  one: [
    "请至少选择一场",
    "イベントを選択してください",
    "Select at least one show",
  ],
  include: ["计入", "含める", "Include"],
  badID: [
    "请填写有效的 Eventernote ID 或主页链接。",
    "Eventernote の ID またはプロフィールの URL を入力してください。",
    "Enter a valid Eventernote ID or profile URL.",
  ],
  checking: [
    "正在反向核对 {0} 年第 {1} 页…",
    "{0}年の記録を逆順で確認中（{1}ページ目）…",
    "Checking {0} in reverse order, page {1}…",
  ],
  duplicates: [
    "原站全年显示 {0} 条，按活动编号去重后读到 {1} 场（含未来场次）。小票仅列出截至今天的记录，可能有遗漏。",
    "年間{0}件のうち、重複を除くと今後の予定を含めて{1}件です。本日までの記録のみ表示します。一部の公演が抜けている可能性があります。",
    "Found {1} unique events among {0} annual entries, including future dates. The receipt includes only events through today and may be incomplete.",
  ],
  loading: [
    "正在读取 {0} 年第 {1} 页…",
    "{0}年の記録を読み込み中（{1}ページ目）…",
    "Loading {0} events, page {1}…",
  ],
  busy: [
    "读取服务繁忙，请稍后重试。",
    "混み合っています。しばらくしてから再度お試しください。",
    "The service is busy. Try again later.",
  ],
  format: [
    "读取服务没有返回完整的活动页，请稍后重试。",
    "イベントページを取得できませんでした。後ほど再度お試しください。",
    "The reader did not return the full event page. Try again later.",
  ],
  failed: [
    "读取失败，请确认账号公开且 ID 正确。",
    "取得できませんでした。ID と公開設定をご確認ください。",
    "Could not load events. Check the ID and profile visibility.",
  ],
  partial: [
    "活动列表不完整，请稍后再试。",
    "一部のイベントを取得できませんでした。後ほど再度お試しください。",
    "The event list is incomplete. Try again later.",
  ],
  count: [
    "只读到 {0} / {1} 场，请稍后重试。",
    "{1}件中{0}件のみ取得できました。後ほど再度お試しください。",
    "Only {0} of {1} events loaded. Try again later.",
  ],
  empty: [
    "未找到该年已到日期的公开活动，请核对 ID 和年份。",
    "この年の本日までの公開イベントが見つかりません。ID と年をご確認ください。",
    "No public events found for that year through today. Check the ID and year.",
  ],
  missing: [
    "有 {0} 场未识别城市，可在下方补充。",
    "都市名が不明なイベントが{0}件あります。下で入力できます。",
    "Missing cities: {0}. You can add them below.",
  ],
  network: [
    "网络连接失败或读取超时，请稍后重试。",
    "接続できないか、タイムアウトしました。後ほど再度お試しください。",
    "Connection failed or timed out. Try again later.",
  ],
  last: [
    " 仍显示上次结果。",
    "前回の結果を表示しています。",
    " Still showing the previous result.",
  ],
  long: [
    "图片过长，请分批勾选导出。",
    "画像が長すぎます。何回かに分けて保存してください。",
    "Image too long. Select fewer shows and export in batches.",
  ],
  receipt: ["年度观演小票", "年間ライブ記録", "YEAR IN LIVE SHOWS"],
  date: ["日期", "日付", "DATE"],
  event: ["演出名称  /  会场", "公演名  /  会場", "SHOW  /  VENUE"],
  city: ["城市", "都市", "City"],
  total: ["合计  TOTAL", "合計  TOTAL", "TOTAL"],
  days: ["观演天数", "参加日数", "Days attended"],
  cities: ["到访城市", "訪れた都市", "Cities visited"],
  known: ["已识别城市", "確認済みの都市", "Known cities"],
  stamp: ["全 {0} 场", "全{0}公演", "{0} SHOWS"],
  shows: ["{0} 场", "{0}公演", "{0} shows"],
  dayCount: ["{0} 天", "{0}日", "{0} days"],
  cityCount: ["{0} 座", "{0}都市", "{0} cities"],
  cityStats: ["{0} 座城市", "{0}都市", "{0} cities"],
};
function tr(key, ...args) {
  if (lang === "en" && args[0] === 1) {
    const singular = {
      stamp: "1 SHOW",
      shows: "1 show",
      dayCount: "1 day",
      cityCount: "1 city",
      cityStats: "1 city",
    };
    if (singular[key]) return singular[key];
  }
  return messages[key][languages.indexOf(lang)].replace(
    /\{(\d+)\}/g,
    (_, i) => args[i],
  );
}
const cities = [
  ["所泽", "所沢", "Tokorozawa"],
  ["立川", "立川", "Tachikawa"],
  ["柏市", "柏市", "Kashiwa"],
  ["船桥", "船橋", "Funabashi"],
  ["前桥", "前橋", "Maebashi"],
  ["常陆那珂", "ひたちなか", "Hitachinaka"],
  ["东京", "東京", "Tokyo"],
  ["大阪", "大阪", "Osaka"],
  ["名古屋", "名古屋", "Nagoya"],
  ["香港", "香港", "Hong Kong"],
  ["横滨", "横浜", "Yokohama"],
  ["西宫", "西宮", "Nishinomiya"],
  ["神户", "神戸", "Kobe"],
  ["调布", "調布", "Chofu"],
  ["千叶", "千葉", "Chiba"],
  ["埼玉市", "さいたま", "Saitama"],
  ["首尔", "ソウル", "Seoul"],
  ["台北", "台北", "Taipei"],
  ["上海", "上海", "Shanghai"],
  ["福冈", "福岡", "Fukuoka"],
  ["京都", "京都", "Kyoto"],
  ["仙台", "仙台", "Sendai"],
  ["札幌", "札幌", "Sapporo"],
  ["广岛", "広島", "Hiroshima"],
  ["川崎", "川崎", "Kawasaki"],
];
function cityName(value) {
  return (
    cities.find((row) => row.includes(value))?.[languages.indexOf(lang)] ??
    value
  );
}
