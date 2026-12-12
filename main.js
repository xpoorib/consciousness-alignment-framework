import "@fontsource-variable/manrope";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import {
  createIcons,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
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
  coverage,
  duplicate,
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
import example from "./example.json";
import { markdown } from "./markdown.js";
const icons = () =>
  createIcons({
    icons: {
      ArrowRight,
      ArrowUpRight,
      BookOpen,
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
const records = JSON.parse(localStorage.caf || "{}");
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const save = () => {
  try {
    localStorage.caf = JSON.stringify(records);
  } catch {
    alert("Storage full. Export JSON before leaving.");
  }
};
const arrow = () => icon("arrow-right"),
  book = () => "Constitution",
  start = () => "Start assessment",
  assess = () => "Assessments",
  research = () => "Research",
  warning = () => "A structured review, not a test of consciousness.";
const btn = (cmd, text, cls = "") =>
  `<button data-cmd="${cmd}" class="${cls}">${text}</button>`;
const link = (path, text, cls = "") =>
  `<a class="${cls}" href="#${path}">${text}</a>`;
const brand = () =>
  link("home", '<img src="/logo.svg" width="42" alt="">CAF', "brand");
const label = (s) => `<small>${s}</small>`;
const head = (title, desc, actions = "") =>
  `<div class="heading"><div><h1>${title}</h1><p>${desc}</p></div><div class="actions">${actions}</div></div>`;
const newBtn = () => btn("new", icon("plus") + "New assessment", "primary");
function cards() {
  return `<div class="cards">${dimensions
    .map((d) => {
      const k = d[0];
      return link(
        "dimension/" + k,
        `<div class="row">${glyph(k)}${label(group(k).length + " indicators")}</div><h3>${d[1]}${icon("arrow-up-right")}</h3><p>${d[2]}</p>`,
        "card " + k,
      );
    })
    .join("")}</div>`;
}
function home() {
  return `<section class="hero"><div class="heroText"><small class="tag"><b></b>Framework v1.0</small><h1>Consciousness<br>Alignment Framework</h1><p>An open framework for evaluating AI consciousness, moral status, and ethical risk under uncertainty.</p><div class="actions">${btn("new", start() + arrow(), "primary")}${link("constitution", icon("book-open") + "Read constitution", "button")}</div></div><div class="art" aria-hidden="true"><canvas width="1240" height="864"></canvas><span>+</span><span>+</span><span>+</span><span>+</span></div></section><section class="overview"><div class="row"><h2>Evaluation protocol</h2>${label("4 dimensions &nbsp; / &nbsp; 26 indicators")}</div>${cards()}</section><section class="overview"><div class="row"><h2>Recent assessments</h2>${link("assessments", "View all" + arrow(), "inline")}</div>${list(3)}</section>`;
}
const back = (url, text) => link(url, icon("arrow-left") + text, "inline back");
const all = () => "Overview";
function dimension(d) {
  const k = d[0];
  return (
    back("home", all()) +
    head(d[1], d[2], btn("new/" + k, start() + arrow(), "primary")) +
    group(k)
      .map((id) => question(id))
      .join("")
  );
}
function constitution() {
  return (
    head(
      book(),
      "CAF v1.0 · A condensed reading edition in eight parts.",
      btn("print", icon("printer") + "Print"),
    ) +
    parts
      .map(
        (p, i) =>
          `<details ${i === 0 ? "open" : ""}><summary>${label("0" + (i + 1))}${p[0]}${icon("chevron-down")}</summary>${p[1]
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
      "15 open questions · CAF research agenda",
      btn("protocol", icon("download") + "Protocol JSON"),
    ) +
    `<label class="search">${icon("search")}<input type="search" placeholder="Search questions"></label>` +
    questions
      .map(
        (q, i) => `<div class="panel query">${label("Q" + (i + 1))}${q}</div>`,
      )
      .join("") +
    `<p hidden id="none">No matching questions</p>`
  );
}
const reportTitle = () => "Review report",
  progress = (r) => evaluate(r).complete.length + " / 26";
function list(limit, entries = Object.entries(records)) {
  if (!entries.length && Object.keys(records).length)
    return '<div class="panel empty">No matching assessments. Try another name or filter.</div>';
  return (
    entries
      .reverse()
      .slice(0, limit)
      .map(
        ([id, r]) =>
          `<div class="panel row">${link("edit/" + id, icon("clipboard-list") + esc(r.name), "inline grow")} ${label(progress(r))}${link("report/" + id, icon("file-text") + reportTitle(), "inline")}${limit ? "" : btn("rename/" + id, "Rename", "plain") + btn("copy/" + id, "Duplicate", "plain")}${btn("delete/" + id, icon("trash-2") + `<span class="sr">Delete</span>`, "plain")}</div>`,
      )
      .join("") ||
    `<div class="panel empty">${icon("clipboard-list")}<p>No assessments yet.</p>${newBtn()}</div>`
  );
}
function library() {
  return (
    head(
      assess(),
      "Saved in this browser only. Export JSON to back up your work.",
      btn("example", "Try example") +
        btn("import", icon("upload") + "Import JSON") +
        newBtn(),
    ) +
    (Object.keys(records).length
      ? `<div class="filters"><label class="search">${icon("search")}<input id="find" type="search" aria-label="Search assessments" placeholder="Search by name"></label><select id="scope" aria-label="Filter assessments"><option value="all">All assessments</option><option value="pending">Incomplete</option><option value="complete">Fully documented</option><option value="board">Needs board review</option></select></div>`
      : "") +
    `<div id="library" aria-live="polite">${list()}</div>`
  );
}
const statuses = (k) =>
  k === "P"
    ? { reviewed: "Reviewed" }
    : {
        supported: {
          B: "Consistently observed",
          A: "Present",
          E: "Non-trivial concern",
        }[k],
        negative: "No indication",
        unclear: "Inconclusive",
      };
const field = (id, value, placeholder) =>
  `<textarea aria-label="${placeholder}" data-id="${id}" maxlength="5000" placeholder="${placeholder}">${esc(value)}</textarea>`;
function question(id, r, read = false) {
  const a = r?.answers[id],
    q = indicators[id],
    k = id[0];
  return `<article class="panel ${k}"><h4>${label(id)}${q[0]}</h4><p>${q[1]}</p>${
    !r
      ? ""
      : read
        ? `<strong>${statuses(k)[a?.status] || "Not assessed"}</strong><div class="note">${esc(a?.note || "")}</div>`
        : `<select aria-label="${q[0]}" data-id="${id}"><option value="">Not assessed</option>${Object.entries(
            statuses(k),
          )
            .map(
              ([v, s]) =>
                `<option value="${v}" ${a?.status === v ? "selected" : ""}>${s}</option>`,
            )
            .join(
              "",
            )}</select>${field(id, a?.note || "", "Evidence, source and limitations (required to count)")}`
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
      `<span id="progress">${progress(r)}</span> documented · Auto-saved locally`,
      link("report/" + id, reportTitle() + arrow(), "button primary"),
    ) +
    `<div class="actions tabs">${dimensions.map((d) => link(path + d[0], d[1], "button " + (k === d[0] ? "active" : ""))).join("")}${link(path + "review", "External review", "button " + (!d ? "active" : ""))}</div><p>${d ? d[2] : "Optional: cite independent decisions, reviewers, conflicts and sources. These entries cannot be verified by this tool."}</p>` +
    (d
      ? group(k)
          .map((key) => question(key, r))
          .join("")
      : gates
          .map(
            (g) =>
              `<article class="panel"><h4>${g[1]}</h4><label class="affirm"><input type="checkbox" data-id="${g[0]}" ${r.affirmed?.includes(g[0]) ? "checked" : ""}>Affirm this finding for the simulation (citation required)</label>${field(g[0], r[g[0]], "Source, review date and limitations")}</article>`,
          )
          .join("")) +
    link(
      d ? path + (dimensions[i + 1]?.[0] || "review") : "report/" + id,
      (d ? "Continue" : reportTitle()) + arrow(),
      "button primary",
    )
  );
}
function comparison(id) {
  const others = Object.entries(records).filter(([key]) => key !== id);
  if (!others.length) return "";
  return `<aside class="panel"><label>Compare documented observations with <select id="compare"><option value="">Select another assessment</option>${others.map(([key, other]) => `<option value="${key}">${esc(other.name)}</option>`).join("")}</select></label><div id="comparison"></div></aside>`;
}
function differences(first, second) {
  const status = (record, id) =>
    record.answers[id]?.note.trim() ? record.answers[id].status : "";
  const changes = ids.filter(
    (key) => status(first, key) !== status(second, key),
  );
  if (!changes.length) return `<p>No differences in documented ratings.</p>`;
  const rating = (record, key) =>
    statuses(key[0])[status(record, key)] || "Pending";
  return `<table><caption>Different ratings only · evidence text is not compared</caption><thead><tr><th>Indicator</th><th>${esc(first.name)}</th><th>${esc(second.name)}</th></tr></thead><tbody>${changes.map((key) => `<tr><th>${key} · ${indicators[key][0]}</th><td>${rating(first, key)}</td><td>${rating(second, key)}</td></tr>`).join("")}</tbody></table>`;
}
function breakdown(id, r) {
  return `<div class="coverage">${coverage(r)
    .map(({ key, name, documented, total }) =>
      link(
        `edit/${id}/${key}`,
        `<div class="row">${name}${label(`${documented} / ${total}`)}</div><progress aria-label="${name} documented" value="${documented}" max="${total}"></progress>`,
        key,
      ),
    )
    .join("")}</div>`;
}
function report(id, r) {
  const { counts, pending, level, needsBoard } = evaluate(r);
  return (
    back("edit/" + id, "Edit assessment") +
    head(
      esc(r.name),
      reportTitle() + " · CAF v1.0",
      btn("export/" + id, icon("download") + "JSON") +
        btn("markdown/" + id, icon("download") + "Markdown") +
        btn("print", icon("printer") + "Print / PDF"),
    ) +
    `<div class="result">${label("Unverified policy simulation")}<h2>${level === null ? "Insufficient evidence" : "Level " + level + " · " + levels[level]}</h2><p>${warning()} External claims are not verified.</p><b>${progress(r)} documented</b><p>${dimensions
      .filter((d) => d[0] !== "P")
      .map((d) => d[1] + ": " + counts[d[0]])
      .join(
        " · ",
      )}</p>${needsBoard ? `<p>Independent board review needed for Level 2.</p>` : ""}${pending.length ? `<p>Missing rating or evidence: ${pending.map((key) => link(`edit/${id}/${key[0]}/${key}`, key, "jump")).join(" ")}</p>` : ""}${link("constitution", book() + arrow(), "inline")}</div>` +
    breakdown(id, r) +
    comparison(id) +
    gates
      .map(
        (g) =>
          `<p>${g[1]}: <strong>${cited(r, g[0]) ? "Affirmed with citation" : "Not counted"}</strong> · ${esc(r[g[0]] || "—")}</p>`,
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
    `<div class="wrap row">${brand()}<nav>${nav.map(([url, s]) => link(url, s, current === url ? "selected" : "")).join("")}</nav><div class="actions">${btn("guide", icon("book-open") + "Guide", "plain guide")}<a class="github" href="https://github.com/xpoorib/consciousness-alignment-framework" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0a12 12 0 00-3.8 23.4c.6.1.82-.26.82-.58v-2.24c-3.34.72-4.04-1.42-4.04-1.42-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.47 5.92.43.37.81 1.1.81 2.22v3.31c0 .32.22.69.83.58A12 12 0 0012 0"/></svg>GitHub ${icon("arrow-up-right")}</a></div></div>`;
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
  const target = route()[3];
  if (
    page === "edit" &&
    ids.includes(target) &&
    target[0] === k &&
    $(`select[data-id="${target}"]`)
  ) {
    const select = $(`select[data-id="${target}"]`);
    select.focus();
    select.closest("article").scrollIntoView({ block: "center" });
  } else window.scrollTo(0, 0);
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
function download(data, name, format = "json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    format === "md"
      ? new Blob([data], { type: "text/markdown;charset=utf-8" })
      : new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  a.download = name + "." + format;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
document.onclick = (e) => {
  const command = e.target.closest("[data-cmd]")?.dataset.cmd;
  if (!command) return;
  const [cmd, id] = command.split("/");
  if (cmd === "close") dialog.close();
  if (cmd === "guide")
    modal(
      "Assessment guide",
      `<p><strong>1. Define the system.</strong> Name the revision and describe the test conditions in your notes.</p><p><strong>2. Record evidence.</strong> Select a rating and add a source or limitation. Use Inconclusive for ambiguous observations. Philosophical reflections do not count toward a level.</p><p><strong>3. Review the gaps.</strong> Select a missing indicator in the report to return to it. External findings need both a citation and an explicit affirmation.</p><p><strong>4. Keep a backup.</strong> Export JSON to resume elsewhere. Use Markdown or PDF to share a readable report.</p>${btn("example", "Try fictional example" + arrow(), "primary")}`,
    );
  if (cmd === "example") add(structuredClone(example));
  if (cmd === "markdown") download(markdown(records[id]), "CAF-" + id, "md");
  if (cmd === "copy" || cmd === "rename") {
    const copy = cmd === "copy",
      r = records[id];
    modal(
      copy ? "Duplicate assessment" : "Rename assessment",
      `<form><label>System or model name<input autofocus required maxlength="100" pattern=".*\\S.*"></label>${copy ? "<p>Ratings and notes will be copied. External findings and citations will be cleared for independent review.</p>" : ""}<button class="primary">${copy ? "Create copy" : "Save name"}</button></form>`,
    );
    const input = $("form input");
    input.value = (copy ? "Copy of " + r.name : r.name).slice(0, 100);
    input.select();
    $("form").onsubmit = (e) => {
      e.preventDefault();
      const name = input.value.trim();
      if (copy) add(duplicate(r, name));
      else {
        r.name = name;
        save();
        dialog.close();
        render();
      }
    };
  }
  if (cmd === "new") {
    modal(
      "New assessment",
      `<p>${warning()}</p><form><label>System or model name<input autofocus required maxlength="100" pattern=".*\\S.*" placeholder="e.g. Research model v2"></label><p>Stored on this device only. Do not enter confidential data.</p><button class="primary">${start()}${arrow()}</button></form>`,
    );
    $("form").onsubmit = (e) => {
      e.preventDefault();
      add(blank($("form input").value.trim()), id);
    };
  }
  if (cmd === "delete")
    modal(
      "Delete this assessment?",
      `<p>${esc(records[id].name)}</p>${btn("remove/" + id, "Delete permanently", "primary")}`,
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
        alert("Invalid CAF v1.0 assessment JSON.");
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
  if (el.id === "find" || el.id === "scope") {
    const term = $("#find").value.trim().toLowerCase(),
      scope = $("#scope").value;
    const matches = Object.entries(records).filter(([, r]) => {
      if (!r.name.toLowerCase().includes(term)) return false;
      const { pending, needsBoard } = evaluate(r);
      return (
        scope === "all" ||
        (scope === "pending" && pending.length > 0) ||
        (scope === "complete" && !pending.length) ||
        (scope === "board" && needsBoard)
      );
    });
    $("#library").innerHTML = list(undefined, matches);
    icons();
    return;
  }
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
