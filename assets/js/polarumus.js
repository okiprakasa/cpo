/* =========================================================
   Pola rumus: dari kode asam lemak (Cn:d) ke rumus kimia, massa molar,
   angka penyabunan, angka yodium, dan neraca transesterifikasi.
   ========================================================= */
(function () {
  "use strict";
  const root = document.getElementById("polaCalc");
  if (!root) return;
  const $ = (q) => root.querySelector(q);
  const AR = { C: 12.011, H: 1.008, O: 15.999, Na: 22.99 };
  const SUB = "₀₁₂₃₄₅₆₇₈₉";
  const sub = (n) => String(n).replace(/\d/g, (c) => SUB[c]);
  const fml = (c, h, o, na) => `C${sub(c)}H${sub(h)}${na ? "Na" : ""}${o ? "O" + (o > 1 ? sub(o) : "") : ""}`;
  const mass = (c, h, o, na) => c * AR.C + h * AR.H + o * AR.O + (na ? AR.Na : 0);
  const nf = (v, d = 1) => new Intl.NumberFormat("id-ID", { maximumFractionDigits: d, minimumFractionDigits: d }).format(v);
  const NAME = { "4:0": "butirat", "6:0": "kaproat", "8:0": "kaprilat", "10:0": "kaprat", "12:0": "laurat", "14:0": "miristat", "16:0": "palmitat", "16:1": "palmitoleat",
    "18:0": "stearat", "18:1": "oleat", "18:2": "linoleat", "18:3": "linolenat", "20:0": "arakidat", "22:0": "behenat", "22:1": "erukat", "24:0": "lignoserat" };
  // molekul yang ada di peraga 3D
  const M3 = { "acid12:0": "laurat", "acid14:0": "miristat", "acid16:0": "palmitat", "acid18:0": "stearat", "acid18:1": "oleat", "acid18:2": "linoleat", "acid18:3": "linolenat",
    "me16:0": "fame", "me18:1": "metiloleat", "tg16:0": "ppp", "tg18:0": "sss", "tg18:1": "ooo", "foh16:0": "setil", "soap16:0": "sabun", "hdo16:0": "hvo" };

  function calc() {
    let n = Math.round(+$("#pcN").value || 0), d = +$("#pcD").value || 0;
    n = Math.max(4, Math.min(24, n));
    const note = $("#pcNote");
    if (n < 2 * d + 2) { d = Math.floor((n - 2) / 2); $("#pcD").value = d; }
    const key = n + ":" + d, nm = NAME[key];
    $("#pcName").innerHTML = `Kode <b>C${n}:${d}</b>${nm ? ` = asam <b>${nm}</b>` : ""}${d ? ` · ${d} ikatan rangkap` : " · jenuh"}`;
    const rows = [
      ["acid", "Asam lemak", n, 2 * n - 2 * d, 2, 0],
      ["me", "Metil ester (FAME)", n + 1, 2 * n + 2 - 2 * d, 2, 0],
      ["tg", "Trigliserida (tiga asam sama)", 3 * n + 3, 6 * n + 2 - 6 * d, 6, 0],
      ["dg", "Digliserida", 2 * n + 3, 4 * n + 4 - 4 * d, 5, 0],
      ["mg", "Monogliserida", n + 3, 2 * n + 6 - 2 * d, 4, 0],
      ["foh", "Alkohol lemak", n, 2 * n + 2 - 2 * d, 1, 0],
      ["soap", "Sabun natrium", n, 2 * n - 1 - 2 * d, 2, 1],
      ["hdo", "Alkana HVO, jalur HDO", n, 2 * n + 2, 0, 0],
      ["dco", "Alkana HVO, jalur dekarboksilasi", n - 1, 2 * n, 0, 0]
    ];
    const m3 = (k) => { const id = M3[k + key]; return id ? ` <button type="button" class="link-btn pc-3d" data-pc3d="${id}">3D</button>` : ""; };
    const tg = rows[2], acid = rows[0], me = rows[1];
    const Mtg = mass(tg[2], tg[3], tg[4]), Macid = mass(acid[2], acid[3], acid[4]), Mme = mass(me[2], me[3], me[4]);
    const Mmeoh = mass(1, 4, 1), Mgly = mass(3, 8, 3);
    const sv = 3 * 56.106 * 1000 / Mtg, ivTg = 3 * d * 253.81 / Mtg * 100, ivAc = d * 253.81 / Macid * 100;
    $("#pcOut").innerHTML = `<div class="table-wrap plain"><table class="simple-table pc-tab"><thead><tr><th>Kelompok</th><th>Rumus</th><th>Massa molar</th></tr></thead><tbody>
      ${rows.map(([k, lab, c, h, o, na]) => `<tr><td>${lab}</td><td class="mono">${fml(c, h, o, na)}${m3(k)}</td><td class="num">${nf(mass(c, h, o, na))} g/mol</td></tr>`).join("")}
      </tbody></table></div>
      <div class="pc-facts">
        <div><b>${nf(sv, 0)}</b><span>angka penyabunan trigliseridanya (mg KOH/g). Rantai makin pendek, angka makin tinggi.</span></div>
        <div><b>${nf(ivTg, 0)}</b><span>angka yodium trigliseridanya (g I₂/100 g); asam lemaknya ${nf(ivAc, 0)}. Tiap ikatan rangkap mengikat satu molekul I₂.</span></div>
        <div><b>${nf(3 * Mme / Mtg, 3)} ton</b><span>FAME dari 1 ton trigliserida ini, memakai ${nf(3 * Mmeoh / Mtg, 3)} ton metanol dan melepas ${nf(Mgly / Mtg, 3)} ton gliserol (teoretis).</span></div>
      </div>
      <p class="small muted">Cek neraca atom transesterifikasi: C ${tg[2]} + 3 = 3 + 3×${me[2]} (${tg[2] + 3}); H ${tg[3]} + 12 = 8 + 3×${me[3]} (${tg[3] + 12}); O 6 + 3 = 3 + 3×2 (9). Kiri sama dengan kanan.</p>`;
    note.textContent = "";
  }
  root.addEventListener("input", (e) => { if (e.target.matches("#pcN, #pcD")) calc(); });
  root.addEventListener("change", (e) => { if (e.target.matches("#pcD")) calc(); });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-pc3d]"); if (!b) return;
    const v = document.getElementById("mol3d");
    if (v && v._m3) { v._m3.single(); v._m3.load(b.dataset.pc3d); v.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
  root.querySelectorAll("[data-pcset]").forEach((b) => b.addEventListener("click", () => { const [n, d] = b.dataset.pcset.split(":"); $("#pcN").value = n; $("#pcD").value = d; calc(); }));
  calc();
})();
