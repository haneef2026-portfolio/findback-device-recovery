"use strict";
const KEY = "findback-reports-v1";
const form = document.querySelector("#report-form");
const list = document.querySelector("#reports");
const search = document.querySelector("#search");
const status = document.querySelector("#status");
let reports = [];
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
  if (Array.isArray(saved)) reports = saved;
} catch { status.textContent = "Browser storage unavailable or invalid."; }
function render() {
  list.replaceChildren();
  const q = search.value.trim().toLowerCase();
  const matches = reports.filter(r => [r.type,r.brand,r.model,r.colour,r.area].join(" ").toLowerCase().includes(q));
  if (!matches.length) {
    const p = document.createElement("p"); p.textContent = "No matching reports."; list.append(p); return;
  }
  for (const r of matches) {
    const article = document.createElement("article");
    const heading = document.createElement("strong");
    heading.textContent = `${r.type}: ${r.brand} ${r.model}`;
    const detail = document.createElement("p");
    detail.textContent = `Colour: ${r.colour} | Area: ${r.area}`;
    article.append(heading, detail); list.append(article);
  }
}
form.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(form);
  const report = {};
  for (const field of ["type","brand","model","colour","area"]) report[field] = String(data.get(field) || "").trim();
  if (Object.values(report).some(v => !v)) { status.textContent = "Complete all fields."; return; }
  const next = [report, ...reports];
  try { localStorage.setItem(KEY, JSON.stringify(next)); }
  catch { status.textContent = "Could not save in browser storage."; return; }
  reports = next; form.reset(); search.value = ""; render(); status.textContent = "Report saved in this browser.";
});
search.addEventListener("input", render);
render();
