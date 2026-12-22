// Small helpers shared by the public pages: escaping, tooltips, tables, number formats.
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = (n, d = 0) => Number(n).toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d });
const tip = (t) => ` data-tip="${esc(t)}"`;
const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${body}</svg>`;
const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.s || 13}" fill="${o.f || "#1F272D"}" text-anchor="${o.a || "start"}"${o.w ? ` font-weight="${o.w}"` : ""}${o.x || ""}>${esc(s)}</text>`;
const table = (heads, rows) => `<details class="tab"><summary>Show the numbers as a table</summary><div class="tw"><table><thead><tr>${heads.map((h, i) => `<th${i ? ' class="n"' : ""}>${esc(h)}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ""}>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`;
(() => {
  const t = document.createElement("div"); t.id = "tip"; document.addEventListener("DOMContentLoaded", () => document.body.append(t));
  const show = (e, x, y) => { const s = e.target.closest?.("[data-tip]"); if (!s) return t.classList.remove("on"); t.textContent = s.dataset.tip; t.classList.add("on"); const w = t.offsetWidth, h = t.offsetHeight; t.style.left = Math.max(6, Math.min(innerWidth - w - 6, x + 14)) + "px"; t.style.top = (y + h + 24 > innerHeight ? y - h - 12 : y + 16) + "px"; };
  addEventListener("pointermove", (e) => show(e, e.clientX, e.clientY)); addEventListener("pointerdown", (e) => show(e, e.clientX, e.clientY));
  addEventListener("focusin", (e) => { const b = e.target.getBoundingClientRect?.(); if (b) show(e, b.left, b.bottom); });
})();
