function render(a, data, id, year) {
  const city = data.map((r) => cityName(r.city) || "—"),
    places = [...new Set(city.filter((v) => v !== "—"))],
    days = new Set(data.map((r) => r.d)).size,
    N = data.length;
  const fonts = {
    mb: "bold #px Consolas,monospace",
    mr: "#px Consolas,monospace",
    cn:
      lang === "ja"
        ? 'bold #px "Yu Gothic",sans-serif'
        : lang === "en"
          ? "bold #px Arial,sans-serif"
          : 'bold #px "Microsoft YaHei",sans-serif',
    jb: 'bold #px "BIZ UDGothic","Yu Gothic",monospace',
    jr: '#px "BIZ UDGothic","Yu Gothic",monospace',
  };
  let c = a.getContext("2d");
  const W = 1440,
    L = 132,
    R = W - L,
    ink = "#232521",
    grey = "#454740",
    red = "#b73f27",
    paper = "#fcf8ec";
  function t(s, x, y, n, f = "mb", align = "left", color = ink, m = 1200) {
    c.fillStyle = color;
    c.font = fonts[f].replace("#", n);
    c.textAlign = align;
    c.fillText(s, x, y, m);
  }
  function rule(y, h = 3, d = 0) {
    c.fillStyle = ink;
    if (!d) c.fillRect(L, y, R - L, h);
    else for (let x = L; x < R - 4; x += d) c.fillRect(x, y, d * 0.57, h);
  }
  let y = 668;

  let rows = data.map(({ d, title, v, time }) => {
    c.font = fonts.jb.replace("#", 46);
    let lines = [],
      line = "";
    for (let word of title.match(/[!-~]+\s*|.\s*/gu) || []) {
      if (
        line &&
        c.measureText(line + word).width > 975 &&
        !/[」』】、。]/.test(word)
      ) {
        lines.push(line.trim());
        line = "";
      }
      line += word;
    }
    lines.push(line.trim());
    let row = { d, lines, v, time, y };
    y += 145 + (lines.length - 1) * 50;
    return row;
  });
  let H = y + 795,
    scale = Math.min(1, 15500 / H, Math.sqrt(14500000 / (1440 * H)));
  a.width = Math.floor(W * scale);
  a.height = Math.floor(H * scale);
  c.scale(scale, scale);
  c.fillStyle = "#304943";
  c.fillRect(0, 0, W, H);
  c.beginPath();
  for (let i = 0; i <= 108; i++) c.lineTo(72 + i * 12, 62 + 13 * (i % 2));
  for (let i = 108; i >= 0; i--) c.lineTo(72 + i * 12, H - 62 - 13 * (i % 2));
  c.closePath();
  c.fillStyle = paper;
  c.shadowColor = "#091911aa";
  c.shadowBlur = 26;
  c.shadowOffsetY = 21;
  c.shadowOffsetX = 9;
  c.fill();
  c.shadowColor = "transparent";
  t("EVENTERNOTE", L, 164, 42);
  t(
    "NO. " + (id.match(/\d+$/)?.[0] || id),
    R,
    164,
    42,
    "mr",
    "right",
    ink,
    650,
  );
  rule(192, 5);
  t("LIVE RECEIPT", L - 5, 332, 148, "mb", "left", ink, 885);
  c.save();
  c.translate(1190, 287);
  c.rotate(-0.16);
  c.strokeStyle = red;
  c.lineWidth = 7;
  c.strokeRect(-109, -73, 218, 146);
  c.lineWidth = 2;
  c.strokeRect(-99, -63, 198, 126);
  t(year, 0, 1, 78, "mb", "center", red);
  t(tr("stamp", N), 0, 48, 35, "cn", "center", red, 182);
  c.restore();
  t(tr("receipt"), L, 436, lang === "en" ? 40 : 53, "cn", "left", ink, 450);
  t("@" + id, R, 437, 50, "mr", "right", ink, 690);
  rule(480, 5);
  rule(492, 3);
  t(tr("date"), L, 558, 36, "cn");
  t(tr("event"), 324, 558, 36, "cn");
  t(tr("city").toUpperCase(), R, 558, 36, "cn", "right");
  rule(588, 3, 26);
  rows.forEach(({ d, lines, v, time, y }, i) => {
    t(d, L, y, 54);
    t(time, L, y + 49, 40, "mr", "left", grey);
    t(city[i], R, y, 39, "cn", "right", ink, lang === "en" ? 218 : 138);
    for (let [j, s] of lines.entries()) {
      t(s, 324, y + j * 50, 46, "jb", "left", ink, lang === "en" ? 744 : 831);
    }
    t(v, 324, y + 49 + (lines.length - 1) * 50, 38, "jr", "left", grey, 855);
    t(String(i + 1).padStart(2, "0"), R, y + 49, 34, "mr", "right", grey);
    if (i < N - 1) rule(y + 90 + (lines.length - 1) * 50, 2, 18);
  });
  y -= 45;
  rule(y, 5);
  rule(y + 12, 3);
  t(tr("total"), L, y + 110, 64, "cn");
  t(tr("shows", N), R, y + 118, 94, "cn", "right");
  t(tr("days"), L, y + 198, 43, "cn");
  t(tr("dayCount", days), R, y + 198, 45, "cn", "right");
  t(city.includes("—") ? tr("known") : tr("cities"), L, y + 267, 43, "cn");
  t(tr("cityCount", places.length), R, y + 267, 45, "cn", "right");
  rule(y + 309, 3, 24);
  t(
    places.length > 11
      ? places.slice(0, 10).join(" / ") + " …"
      : places.join("  /  ") || "—",
    720,
    y + 385,
    39,
    "cn",
    "center",
    ink,
    1160,
  );
  let seed = 36;
  function rand() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let bars = Array.from({ length: 151 }, () => 1 + Math.floor(rand() * 3)),
    unit = 920 / bars.reduce((x, b) => x + b, 0),
    x = 260;
  c.fillStyle = ink;
  bars.forEach((b, i) => {
    if (i % 2 == 0) c.fillRect(x, y + 446, b * unit, 117);
    x += b * unit;
  });
  t(
    year +
      "   " +
      data[0].d +
      " - " +
      data[N - 1].d +
      "   /   " +
      String(N).padStart(3, "0"),
    720,
    y + 609,
    34,
    "mr",
    "center",
  );
  t("* * *   SEE YOU NEXT LIVE   * * *", 720, y + 695, 48, "mb", "center");

  return [
    tr("shows", N),
    tr("dayCount", days),
    tr("cityStats", places.length),
  ].join(" · ");
}
