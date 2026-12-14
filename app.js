const $ = id => document.getElementById(id);
let lang = 0, currency = "USD", item = null, pay = null, order = null;
const t = k => TEXT[k][lang];
const money = n => currency === "USD" ? "$" + n.toFixed(2) : (Math.round(n * KHR_PER_USD / 100) * 100).toLocaleString("en-US") + " ៛";
const num = n => n.toLocaleString("en-US");
const itemName = i => i.type === "bundle" ? BUNDLES[i.n][1]
  : num(PACKS[i.n][0] * BONUS_X) + " " + t("diamonds");
const itemPrice = i => (i.type === "bundle" ? BUNDLES[i.n][3] : PACKS[i.n][1]);

function button(box, cls, on, html, click) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "opt " + cls;
  b.setAttribute("aria-pressed", on);
  b.innerHTML = html;
  b.onclick = () => { click(); render(); };
  box.append(b);
}

function render() {
  const focused = [...document.querySelectorAll(".opt")].indexOf(document.activeElement);
  document.documentElement.lang = lang ? "km" : "en";
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  $("getEvent").textContent = t("getEvent") + " · " + money(BUNDLES[0][3]);
  $("bundleList").replaceChildren();
  BUNDLES.forEach(([pic, name, info, price], n) => {
    const on = item?.type === "bundle" && item.n === n, card = document.createElement("article");
    card.className = "bundle" + (on ? " on" : "");
    card.innerHTML = `<div class="art"><img src="img/${pic}" alt=""><button type="button" class="zoom" aria-label="${t("zoomIn")}">🔍</button></div>
      <div class="meta"><div><strong>${name}</strong><small>${info[lang]}</small></div><b>${money(price)}</b></div>`;
    button(card.querySelector(".meta"), "select", on, t(on ? "selected" : "select"), () => item = { type: "bundle", n });
    card.querySelector(".art img").onclick = card.querySelector(".zoom").onclick = () => {
      $("zoomImg").src = "img/" + pic;
      $("zoomImg").alt = name;
      $("zoom").showModal();
    };
    $("bundleList").append(card);
  });
  $("packs").replaceChildren();
  PACKS.forEach(([base, price, art], n) => button($("packs"), "pack", item?.type === "pack" && item.n === n,
    `<img src="img/${art}.svg" alt=""><s>${BONUS_X > 1 ? num(base) : ""}</s><strong>${num(base * BONUS_X)}</strong><small>${t("diamonds")}</small><span class="price">${money(price)}</span>`,
    () => item = { type: "pack", n }));
  $("offer").hidden = BONUS_X < 2;
  $("pays").replaceChildren();
  PAYMENTS.forEach((p, n) => button($("pays"), "", pay === n, p[lang], () => pay = n));
  $("sum").textContent = item ? itemName(item) : t("none");
  $("price").textContent = money(item ? itemPrice(item) : 0);
  $("err").textContent = "";
  $("status").textContent = "";
  [["lang", lang ? "km" : "en"], ["cur", currency]].forEach(([id, v]) =>
    [...$(id).children].forEach(b => b.setAttribute("aria-pressed", b.dataset.v === v)));
  if (focused >= 0) document.querySelectorAll(".opt")[focused].focus({ preventScroll: true });
}
$("lang").onclick = e => { if (e.target.dataset.v) { lang = e.target.dataset.v === "km" ? 1 : 0; render(); } };
$("cur").onclick = e => { if (e.target.dataset.v) { currency = e.target.dataset.v; render(); } };
$("getEvent").onclick = () => { item = { type: "bundle", n: 0 }; render(); $("shop").scrollIntoView(); };

const end = Date.now() + EVENT_DAYS * 864e5;
function tick() {
  let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
  [["d", 86400], ["h", 3600], ["m", 60], ["s", 1]].forEach(([id, size]) => {
    $(id).textContent = String(Math.floor(s / size)).padStart(2, "0");
    s %= size;
  });
}
tick(); setInterval(tick, 1000); render();

function show(title, rows, note, done) {
  $("dtitle").textContent = t(title);
  $("details").replaceChildren(...rows.flatMap(([k, v]) => {
    const dt = document.createElement("dt"), dd = document.createElement("dd");
    dt.textContent = t(k); dd.textContent = v;
    return [dt, dd];
  }));
  $("dnote").textContent = t(note);
  $("back").textContent = t("back");
  $("back").hidden = done;
  $("ok").textContent = t(done ? "done" : "confirm");
  $("ok").onclick = done ? () => $("dialog").close()
    : () => show("complete", [["orderNo", "DEMO-" + Date.now().toString().slice(-6)], ...order], "nothing", true);
}
$("back").onclick = () => $("dialog").close();
const idProblem = () => /^\d{5,12}$/.test($("pid").value.trim()) ? "" : "badId";
function checkId() {
  const problem = idProblem();
  $("status").className = problem ? "bad" : "good";
  $("status").textContent = t(problem || "idOk");
}
$("check").onclick = checkId;
$("pid").oninput = () => {
  $("status").textContent = $("err").textContent = "";
  try { localStorage.setItem("gemdock-player", $("pid").value); } catch {}
};
try { $("pid").value = (localStorage.getItem("gemdock-player") || ""); } catch {}
$("where").onclick = () => $("findId").open = true;
$("form").onkeydown = e => { if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); checkId(); } };
$("form").onsubmit = e => {
  e.preventDefault();
  const id = $("pid").value.trim();
  const problem = idProblem() ? idProblem() : !item ? "noItem" : pay === null ? "noPay" : "";
  if (problem) { $("err").textContent = t(problem); return; }
  order = [["player", id], ["item", itemName(item)], ["pay", PAYMENTS[pay][lang]], ["total", money(itemPrice(item))]];
  show("check", order, "warn", false);
  $("dialog").showModal();
};
