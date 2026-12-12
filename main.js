import "@fontsource-variable/manrope";
import "@fontsource-variable/vazirmatn";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import {
  createIcons,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Globe,
  ChevronDown,
  Plus,
  X,
  Trash2,
  Download,
  Upload,
  Printer,
  ArrowLeft,
  ClipboardList,
  FileText,
  Search,
} from "lucide";
import {
  evaluate,
  cited,
  blank,
  ids,
  group,
  indicators,
  dimensions,
  levels,
  gates,
} from "./engine.js";
import { draw, glyph } from "./art.js";
import { parts, questions } from "./charter.js";
import { valid } from "./validate.js";
import protocol from "./protocol.json";
const icons = () =>
  createIcons({
    icons: {
      ArrowRight,
      ArrowUpRight,
      BookOpen,
      Globe,
      ChevronDown,
      Plus,
      X,
      Trash2,
      Download,
      Upload,
      Printer,
      ArrowLeft,
      ClipboardList,
      FileText,
      Search,
    },
  });
const $ = (s) => document.querySelector(s),
  icon = (name) => `<i data-lucide="${name}"></i>`,
  dialog = $("dialog");
let fa = localStorage.lang === "fa",
  records = JSON.parse(localStorage.caf || "{}");
const t = (en, pe) => (fa ? pe : en),
  pick = (arr, i = 0) => arr[i + Number(fa)],
  esc = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const save = () => {
  try {
    localStorage.caf = JSON.stringify(records);
  } catch {
    alert(
      t(
        "Storage full. Export JSON before leaving.",
        "حافظه پر است. پیش از خروج فایل بگیرید.",
      ),
    );
  }
};
const arrow = () => icon(fa ? "arrow-left" : "arrow-right"),
  book = () => t("Constitution", "منشور"),
  start = () => t("Start assessment", "شروع ارزیابی"),
  assess = () => t("Assessments", "ارزیابی‌ها"),
  research = () => t("Research", "پژوهش"),
  warning = () =>
    t(
      "A structured review, not a test of consciousness.",
      "یک بررسی ساختاریافته، نه آزمون آگاهی.",
    );
const btn = (cmd, text, cls = "") =>
  `<button data-cmd="${cmd}" class="${cls}">${text}</button>`;
const link = (path, text, cls = "") =>
  `<a class="${cls}" href="#${path}">${text}</a>`;
const brand = () =>
  link("home", '<img src="/logo.svg" width="42" alt="">CAF', "brand");
const label = (s) => `<small>${s}</small>`;
const head = (title, desc, actions = "") =>
  `<div class="heading"><div><h1>${title}</h1><p>${desc}</p></div><div class="actions">${actions}</div></div>`;
const newBtn = () =>
  btn("new", icon("plus") + t("New assessment", "ارزیابی جدید"), "primary");
function cards() {
  return `<div class="cards">${dimensions
    .map((d) => {
      const k = d[0];
      return link(
        "dimension/" + k,
        `<div class="row">${glyph(k)}${label(group(k).length + t(" indicators", " شاخص"))}</div><h3>${pick(d, 1)}${icon("arrow-up-right")}</h3><p>${pick(d, 3)}</p>`,
        "card " + k,
      );
    })
    .join("")}</div>`;
}
function home() {
  return `<section class="hero"><div class="heroText"><small class="tag"><b></b>${t("Framework v1.0", "نسخهٔ ۱.۰ چارچوب")}</small><h1>${t("Consciousness<br>Alignment Framework", "چارچوب هم‌راستایی<br>آگاهی")}</h1><p>${t("An open framework for evaluating AI consciousness, moral status, and ethical risk under uncertainty.", "چارچوبی باز برای بررسی آگاهی، جایگاه اخلاقی و خطرهای اخلاقی هوش مصنوعی در شرایط عدم قطعیت.")}</p><div class="actions">${btn("new", start() + arrow(), "primary")}${link("constitution", icon("book-open") + t("Read constitution", "مطالعهٔ منشور"), "button")}</div></div><div class="art" aria-hidden="true"><canvas width="1240" height="864"></canvas><span>+</span><span>+</span><span>+</span><span>+</span></div></section><section class="overview"><div class="row"><h2>${t("Evaluation protocol", "پروتکل ارزیابی")}</h2>${label(t("4 dimensions &nbsp; / &nbsp; 26 indicators", "۴ بُعد &nbsp; / &nbsp; ۲۶ شاخص"))}</div>${cards()}</section><section class="overview"><div class="row"><h2>${t("Recent assessments", "ارزیابی‌های اخیر")}</h2>${link("assessments", t("View all", "مشاهدهٔ همه") + arrow(), "inline")}</div>${list(3)}</section>`;
}
const back = (url, text) =>
  link(url, icon(fa ? "arrow-right" : "arrow-left") + text, "inline back");
const all = () => t("Overview", "نمای کلی");
function dimension(d) {
  const k = d[0];
  return (
    back("home", all()) +
    head(
      pick(d, 1),
      pick(d, 3),
      btn("new/" + k, start() + arrow(), "primary"),
    ) +
    group(k)
      .map((id) => question(id))
      .join("")
  );
}
function constitution() {
  return (
    head(
      book(),
      t(
        "CAF v1.0 · A condensed reading edition in eight parts.",
        "نسخهٔ فشردهٔ ۱.۰ در هشت بخش.",
      ),
      btn("print", icon("printer") + t("Print", "چاپ")),
    ) +
    parts
      .map(
        (p, i) =>
          `<details ${i === 0 ? "open" : ""}><summary>${label("0" + (i + 1))}${pick(p)}${icon("chevron-down")}</summary>${pick(
            p,
            2,
          )
            .split("\n")
            .map((s) => `<p>${s}</p>`)
            .join(
              "",
            )}${i === 1 ? cards() : i === 6 ? link("research", research() + arrow(), "inline") : ""}</details>`,
      )
      .join("")
  );
}
function agenda() {
  return (
    head(
      research(),
      t(
        "15 open questions · CAF research agenda",
        "۱۵ پرسش باز · برنامهٔ پژوهشی",
      ),
      btn("protocol", icon("download") + t("Protocol JSON", "پروتکل JSON")),
    ) +
    `<label class="search">${icon("search")}<input type="search" placeholder="${t("Search questions", "جست‌وجوی پرسش‌ها")}"></label>` +
    questions
      .map(
        (q, i) =>
          `<div class="panel query">${label("Q" + (i + 1))}${pick(q)}</div>`,
      )
      .join("") +
    `<p hidden id="none">${t("No matching questions", "پرسشی یافت نشد")}</p>`
  );
}
const reportTitle = () => t("Review report", "گزارش بررسی"),
  progress = (r) => evaluate(r).complete.length + " / 26";
function list(limit) {
  return (
    Object.entries(records)
      .reverse()
      .slice(0, limit)
      .map(
        ([id, r]) =>
          `<div class="panel row">${link("edit/" + id, icon("clipboard-list") + esc(r.name), "inline grow")} ${label(progress(r))}${link("report/" + id, icon("file-text") + reportTitle(), "inline")}${btn("delete/" + id, icon("trash-2") + `<span class="sr">${t("Delete", "حذف")}</span>`, "plain")}</div>`,
      )
      .join("") ||
    `<div class="panel empty">${icon("clipboard-list")}<p>${t("No assessments yet.", "هنوز ارزیابی‌ای ثبت نشده است.")}</p>${newBtn()}</div>`
  );
}
function library() {
  return (
    head(
      assess(),
      t(
        "Saved in this browser only. Export JSON to back up your work.",
        "فقط در همین مرورگر ذخیره می‌شود. برای پشتیبان‌گیری خروجی بگیرید.",
      ),
      btn("import", icon("upload") + t("Import JSON", "ورود JSON")) + newBtn(),
    ) + list()
  );
}
const statuses = (k) =>
  k === "P"
    ? { reviewed: t("Reviewed", "بررسی شد") }
    : {
        supported: {
          B: t("Consistently observed", "مشاهدهٔ پایدار"),
          A: t("Present", "وجود دارد"),
          E: t("Non-trivial concern", "نگرانی مهم"),
        }[k],
        negative: t("No indication", "نشانه‌ای نیست"),
        unclear: t("Inconclusive", "نامشخص"),
      };
const field = (id, value, placeholder) =>
  `<textarea aria-label="${placeholder}" data-id="${id}" maxlength="5000" placeholder="${placeholder}">${esc(value)}</textarea>`;
function question(id, r, read = false) {
  const a = r?.answers[id],
    q = indicators[id],
    k = id[0];
  return `<article class="panel ${k}"><h4>${label(id)}${pick(q)}</h4><p>${pick(q, 2)}</p>${
    !r
      ? ""
      : read
        ? `<strong>${statuses(k)[a?.status] || t("Not assessed", "بررسی نشده")}</strong><div class="note">${esc(a?.note || "")}</div>`
        : `<select aria-label="${pick(q)}" data-id="${id}"><option value="">${t("Not assessed", "بررسی نشده")}</option>${Object.entries(
            statuses(k),
          )
            .map(
              ([v, s]) =>
                `<option value="${v}" ${a?.status === v ? "selected" : ""}>${s}</option>`,
            )
            .join(
              "",
            )}</select>${field(id, a?.note || "", t("Evidence, source and limitations (required to count)", "شواهد، منبع و محدودیت‌ها (برای شمارش لازم است)"))}`
  }</article>`;
}
function editor(id, r, k) {
  const i = dimensions.findIndex((d) => d[0] === k),
    d = dimensions[i],
    path = "edit/" + id + "/";
  return (
    back("assessments", assess()) +
    head(
      esc(r.name),
      `<span id="progress">${progress(r)}</span> ${t("documented · Auto-saved locally", "مستند · ذخیرهٔ خودکار محلی")}`,
      link("report/" + id, reportTitle() + arrow(), "button primary"),
    ) +
    `<div class="actions tabs">${dimensions.map((d) => link(path + d[0], pick(d, 1), "button " + (k === d[0] ? "active" : ""))).join("")}${link(path + "review", t("External review", "بررسی بیرونی"), "button " + (!d ? "active" : ""))}</div><p>${d ? pick(d, 3) : t("Optional: cite independent decisions, reviewers, conflicts and sources. These entries cannot be verified by this tool.", "اختیاری: تصمیم مستقل، داوران، تعارض منافع و منابع را ذکر کنید. این ابزار امکان راستی‌آزمایی ندارد.")}</p>` +
    (d
      ? group(k)
          .map((key) => question(key, r))
          .join("")
      : gates
          .map(
            (g) =>
              `<article class="panel"><h4>${pick(g, 1)}</h4><label class="affirm"><input type="checkbox" data-id="${g[0]}" ${r.affirmed?.includes(g[0]) ? "checked" : ""}>${t("Affirm this finding for the simulation (citation required)", "تأیید این یافته برای شبیه‌سازی (منبع لازم است)")}</label>${field(g[0], r[g[0]], t("Source, review date and limitations", "منبع، تاریخ بازبینی و محدودیت‌ها"))}</article>`,
          )
          .join("")) +
    link(
      d ? path + (dimensions[i + 1]?.[0] || "review") : "report/" + id,
      (d ? t("Continue", "ادامه") : reportTitle()) + arrow(),
      "button primary",
    )
  );
}
function comparison(id) {
  const others = Object.entries(records).filter(([key]) => key !== id);
  if (!others.length) return "";
  return `<aside class="panel"><label>${t("Compare documented observations with", "مقایسهٔ مشاهدات مستند با")} <select id="compare"><option value="">${t("Select another assessment", "یک ارزیابی دیگر انتخاب کنید")}</option>${others.map(([key, other]) => `<option value="${key}">${esc(other.name)}</option>`).join("")}</select></label><div id="comparison"></div></aside>`;
}
function differences(first, second) {
  const status = (record, id) =>
    record.answers[id]?.note.trim() ? record.answers[id].status : "";
  const changes = ids.filter(
    (key) => status(first, key) !== status(second, key),
  );
  if (!changes.length)
    return `<p>${t("No differences in documented ratings.", "رتبه‌بندی‌های مستند تفاوتی ندارند.")}</p>`;
  const rating = (record, key) =>
    statuses(key[0])[status(record, key)] || t("Pending", "ناقص");
  return `<table><caption>${t("Different ratings only · evidence text is not compared", "فقط تفاوت ارزیابی‌ها · متن شواهد مقایسه نمی‌شود")}</caption><thead><tr><th>${t("Indicator", "شاخص")}</th><th>${esc(first.name)}</th><th>${esc(second.name)}</th></tr></thead><tbody>${changes.map((key) => `<tr><th>${key} · ${pick(indicators[key])}</th><td>${rating(first, key)}</td><td>${rating(second, key)}</td></tr>`).join("")}</tbody></table>`;
}
function report(id, r) {
  const { counts, pending, level, needsBoard } = evaluate(r);
  return (
    back("edit/" + id, t("Edit assessment", "ویرایش ارزیابی")) +
    head(
      esc(r.name),
      reportTitle() + " · CAF v1.0",
      btn("export/" + id, icon("download") + "JSON") +
        btn("print", icon("printer") + t("Print / PDF", "چاپ / PDF")),
    ) +
    `<div class="result">${label(t("Unverified policy simulation", "شبیه‌سازی تأییدنشدهٔ سیاست"))}<h2>${level === null ? t("Insufficient evidence", "شواهد ناکافی") : t("Level ", "سطح ") + level + " · " + pick(levels[level])}</h2><p>${warning()} ${t("External claims are not verified.", "ادعاهای خارجی راستی‌آزمایی نشده‌اند.")}</p><b>${progress(r)} ${t("documented", "مستند")}</b><p>${dimensions
      .filter((d) => d[0] !== "P")
      .map((d) => pick(d, 1) + ": " + counts[d[0]])
      .join(
        " · ",
      )}</p>${needsBoard ? `<p>${t("Independent board review needed for Level 2.", "برای سطح دو بررسی مستقل هیئت لازم است.")}</p>` : ""}${pending.length ? `<p>${t("Missing rating or evidence: ", "فاقد ارزیابی یا شواهد: ")}${pending.join(", ")}</p>` : ""}${link("constitution", book() + arrow(), "inline")}</div>` +
    comparison(id) +
    gates
      .map(
        (g) =>
          `<p>${pick(g, 1)}: <strong>${cited(r, g[0]) ? t("Affirmed with citation", "تأیید با منبع") : t("Not counted", "محاسبه نشده")}</strong> · ${esc(r[g[0]] || "—")}</p>`,
      )
      .join("") +
    ids.map((key) => question(key, r, true)).join("")
  );
}
const route = () => location.hash.slice(1).split("/");
function render() {
  const [page, id, k] = route(),
    r = Object.hasOwn(records, id) && records[id],
    d = dimensions.find((x) => x[0] === id);
  document.documentElement.dir = t("ltr", "rtl");
  document.documentElement.lang = t("en", "fa");
  const nav = [
    ["home", all()],
    ["assessments", assess()],
    ["constitution", book()],
    ["research", research()],
  ];
  const current = ["report", "edit"].includes(page)
    ? "assessments"
    : page === "dimension" || !page
      ? "home"
      : page;
  $("header").innerHTML =
    `<div class="wrap row">${brand()}<nav>${nav.map(([url, s]) => link(url, s, current === url ? "selected" : "")).join("")}</nav><div class="actions">${btn("lang", icon("globe") + t("EN", "فا") + icon("chevron-down"), "plain lang")}<a class="github" href="https://github.com/xpoorib/consciousness-alignment-framework" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 00-3.8 23.4c.6.1.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.58A12 12 0 0012 0"/></svg>GitHub ${icon("arrow-up-right")}</a></div></div>`;
  let view = home;
  if (page === "edit" && r) view = () => editor(id, r, k || "B");
  if (page === "report" && r) view = () => report(id, r);
  if (page === "dimension" && d) view = () => dimension(d);
  if (page === "constitution") view = constitution;
  if (page === "assessments") view = library;
  if (page === "research") view = agenda;
  $("main").innerHTML = view();
  $("footer").innerHTML =
    `<div class="row wrap">${brand()}<p>${warning()}</p>${label("CAF v1.0")}</div>`;
  icons();
  if ($("canvas")) draw($("canvas"));
  window.scrollTo(0, 0);
}
function modal(heading, body) {
  dialog.innerHTML = `<div class="row"><h2>${heading}</h2>${btn("close", icon("x") + '<span class="sr">Close</span>', "plain")}</div>${body}`;
  icons();
  dialog.showModal();
}
function add(r, k = "B") {
  const id = crypto.randomUUID();
  records[id] = r;
  save();
  dialog.close();
  location.hash = "edit/" + id + "/" + k;
}
function download(data, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = name + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
document.onclick = (e) => {
  const command = e.target.closest("[data-cmd]")?.dataset.cmd;
  if (!command) return;
  const [cmd, id] = command.split("/");
  if (cmd === "close") dialog.close();
  if (cmd === "lang")
    modal(
      t("Language", "زبان"),
      `<div class="actions">${btn("set/en", "English", fa ? "" : "primary")}${btn("set/fa", "فارسی", fa ? "primary" : "")}</div>`,
    );
  if (cmd === "set") {
    localStorage.lang = id;
    fa = id === "fa";
    dialog.close();
    render();
  }
  if (cmd === "new") {
    modal(
      t("New assessment", "ارزیابی جدید"),
      `<p>${warning()}</p><form><label>${t("System or model name", "نام سیستم یا مدل")}<input autofocus required maxlength="100" pattern=".*\\S.*" placeholder="${t("e.g. Research model v2", "نمونه: مدل آزمایشی ۲")}"></label><p>${t("Stored on this device only. Do not enter confidential data.", "فقط روی این دستگاه ذخیره می‌شود. دادهٔ محرمانه وارد نکنید.")}</p><button class="primary">${start()}${arrow()}</button></form>`,
    );
    $("form").onsubmit = (e) => {
      e.preventDefault();
      add(blank($("form input").value.trim()), id);
    };
  }
  if (cmd === "delete")
    modal(
      t("Delete this assessment?", "این ارزیابی حذف شود؟"),
      `<p>${esc(records[id].name)}</p>${btn("remove/" + id, t("Delete permanently", "حذف دائم"), "primary")}`,
    );
  if (cmd === "remove") {
    delete records[id];
    save();
    dialog.close();
    render();
  }
  if (cmd === "export") download(records[id], "CAF-" + id);
  if (cmd === "protocol") download(protocol, "CAF-protocol");
  if (cmd === "import") {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = async () => {
      try {
        const f = input.files[0];
        if (f.size > 1000000) throw Error();
        const r = JSON.parse(await f.text());
        if (!valid(r)) throw Error();
        add(r);
      } catch {
        alert(
          t(
            "Invalid CAF v1.0 assessment JSON.",
            "فایل ارزیابی نسخهٔ ۱ معتبر نیست.",
          ),
        );
      }
    };
    input.click();
  }
  if (cmd === "print") {
    const closed = [...document.querySelectorAll("details:not([open])")];
    closed.forEach((el) => (el.open = true));
    window.print();
    closed.forEach((el) => (el.open = false));
  }
};
document.oninput = ({ target: el }) => {
  if (el.id === "compare") {
    $("#comparison").innerHTML = el.value
      ? differences(records[route()[1]], records[el.value])
      : "";
    return;
  }
  if (el.type === "search") {
    let n = 0;
    document.querySelectorAll(".query").forEach((q) => {
      q.hidden = !q.textContent
        .toLowerCase()
        .includes(el.value.trim().toLowerCase());
      if (!q.hidden) n++;
    });
    $("#none").hidden = !!n;
    return;
  }
  const key = el.dataset.id;
  if (!key) return;
  const r = records[route()[1]];
  if (ids.includes(key)) {
    r.answers[key] ??= { status: "", note: "" };
    r.answers[key][el.tagName === "SELECT" ? "status" : "note"] = el.value;
  } else if (el.type === "checkbox") {
    r.affirmed = (r.affirmed || []).filter((k) => k !== key);
    if (el.checked) r.affirmed.push(key);
  } else r[key] = el.value;
  save();
  $("#progress").textContent = progress(r);
};
window.onhashchange = render;
render();
