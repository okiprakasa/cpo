/* =========================================================
   Kalkulator rantai produk: maju (dari bahan) dan mundur (dari target).
   Rendemen = [rendah, tengah, tinggi] per 1 satuan bahan masuk tahap itu.
   Angka adalah kisaran khas industri yang dibulatkan, bukan data satu pabrik.
   ========================================================= */
(function () {
  "use strict";
  const D = window.FAME_DATA;
  const root = document.getElementById("chainCalc");
  if (!root) return;

  /* o = keluaran yang bisa dirantai; c = keluaran samping (tidak dirantai); n = bahan penolong yang dibutuhkan */
  const S = [
    { id: "pks", name: "Pabrik kelapa sawit", href: "#pks", from: "tbs",
      o: [["cpo", .20, .215, .23], ["pk", .04, .05, .06], ["efb", .20, .215, .23], ["fiber-frond", .12, .125, .13], ["pks-shell", .05, .055, .06]],
      note: "Ditambah limbah cair (POME) ±0,6–1 m³ per ton TBS." },
    { id: "kcp", name: "Pabrik minyak inti (pres)", href: "#pabrikkcp", from: "pk",
      o: [["cpko", .44, .455, .48], ["pke", .50, .52, .54]] },
    { id: "ref", name: "Refinery (rafinasi fisik)", href: "#pabrikref", from: "cpo",
      o: [["rbdpo", .92, .935, .95], ["pfad", .035, .045, .06], ["sbe", .012, .018, .025]],
      n: [["Bentonit", .008, .012, .02]], note: "RBDPO turun dan PFAD naik bila ALB CPO tinggi." },
    { id: "fraksi", name: "Fraksinasi kering", href: "#pabrikref", from: "rbdpo",
      o: [["olein", .70, .75, .80], ["stearin", .20, .25, .30]] },
    { id: "refpk", name: "Refinery minyak inti", href: "#pabrikref", from: "cpko",
      o: [["rbdpko", .93, .945, .96], ["pkfad", .03, .045, .06]] },
    { id: "fraksipk", name: "Fraksinasi minyak inti", href: "#klaster/inti", from: "rbdpko",
      o: [["pk-olein", .60, .68, .75], ["pk-stearin", .25, .32, .40]] },
    { id: "bio", name: "Pabrik biodiesel", href: "#pabrikbio", from: "rbdpo",
      o: [["fame", .95, .97, .99], ["crude-glycerin", .11, .13, .14], ["fatty-matter", .005, .01, .02]],
      n: [["Metanol (terpakai)", .10, .11, .12], ["Katalis & asam", .01, .015, .02]] },
    { id: "gly", name: "Pemurnian gliserin", href: "#pabrikoleo", from: "crude-glycerin",
      o: [["refined-glycerin", .74, .76, .78], ["glycerin-pitch", .02, .03, .05]],
      note: "Dari gliserin kasar ±80%; air dan garam terbuang." },
    { id: "split", name: "Fat splitting + distilasi", href: "#pabrikoleo", from: "stearin",
      o: [["fatty-acid", .90, .925, .94], ["fa-pitch", .02, .03, .04]],
      c: [["refined-glycerin", .09, .093, .10, "Gliserin murni (setelah dimurnikan)"]],
      n: [["Air yang bereaksi", .055, .06, .065]] },
    { id: "sabun", name: "Netralisasi menjadi sabun", href: "#pabrikoleo", from: "fatty-acid",
      o: [["soap-noodle", 1.20, 1.23, 1.25]],
      n: [["Soda kaustik (NaOH)", .15, .155, .16]], note: "Sabun noodle dengan kadar air ±12%. Berat naik karena natrium dan air ikut masuk." },
    { id: "mepk", name: "Transesterifikasi minyak inti", href: "#pabrikoleo", from: "rbdpko",
      o: [["me-oleo", .97, .98, .99]],
      c: [["crude-glycerin", .11, .13, .14, "Gliserin kasar"]],
      n: [["Metanol (terpakai)", .12, .13, .14]] },
    { id: "foh", name: "Hidrogenolisis", href: "#pabrikoleo", from: "me-oleo",
      o: [["fatty-alcohol", .86, .875, .89]],
      c: [["methanol", .12, .14, .15, "Metanol yang lepas (dipakai lagi)"]],
      n: [["Hidrogen", .015, .018, .02]] },
    { id: "hvo", name: "Kilang green diesel (HVO)", href: "#klaster/energi", from: "rbdpo",
      o: [["green-diesel", .78, .82, .85]],
      c: [[null, .04, .045, .05, "Propana (gas)"]],
      n: [["Hidrogen", .03, .035, .04]], note: "Sisanya menjadi air dan CO₂; sebagian kilang juga menghasilkan nafta atau bioavtur." }
  ];

  const by = {};                        // produk → tahap yang membuatnya
  S.forEach((s) => s.o.forEach((x) => { by[x[0]] = s; }));
  const name = (id) => (D.items[id] && (D.items[id].short || D.items[id].name)) || id;
  const path = (t) => { const p = []; let s = by[t]; while (s) { p.unshift(s); s = by[s.from]; } return p; };

  const TARGETS = [
    ["Dari PKS", ["cpo", "pk", "efb", "pks-shell"]],
    ["Minyak inti", ["cpko", "pke", "rbdpko", "pk-olein", "pk-stearin", "pkfad"]],
    ["Refinery", ["rbdpo", "olein", "stearin", "pfad"]],
    ["Energi", ["fame", "green-diesel", "crude-glycerin", "fatty-matter"]],
    ["Oleokimia", ["fatty-acid", "soap-noodle", "me-oleo", "fatty-alcohol", "refined-glycerin"]]
  ];

  const $ = (q) => root.querySelector(q);
  const nf = (v) => {
    const a = Math.abs(v), d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
    return new Intl.NumberFormat("id-ID", { maximumFractionDigits: d }).format(v);
  };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const R = (r) => `<span class="cc-v"><b>${nf(r[1])}</b> <span class="cc-rng">(${nf(r[0])}–${nf(r[2])})</span></span>`;
  const lab = (id, txt) => id && D.items[id] ? `<button type="button" class="link-btn" data-item="${id}">${esc(txt || name(id))}</button>` : esc(txt || id);
  const mul = (a, y) => [a[0] * y[0], a[1] * y[1], a[2] * y[2]];

  $("#ccTarget").innerHTML = TARGETS.map(([g, ids]) => `<optgroup label="${g}">${ids.filter((id) => by[id] && D.items[id]).map((id) => `<option value="${id}">${esc(name(id))}</option>`).join("")}</optgroup>`).join("");
  $("#ccTarget").value = "fame";

  function fillStart() {
    const t = $("#ccTarget").value, p = path(t), old = $("#ccStart").value;
    const opts = p.map((s) => s.from);
    $("#ccStart").innerHTML = opts.map((id) => `<option value="${id}">${esc(name(id))}</option>`).join("");
    $("#ccStart").value = opts.includes(old) ? old : opts[0];
  }

  function calc() {
    const t = $("#ccTarget").value, start = $("#ccStart").value, back = $("#ccMode").value === "back";
    const qty = Math.max(0, +$("#ccQty").value || 0);
    const p = path(t); const i0 = p.findIndex((s) => s.from === start); const steps = p.slice(i0);
    $("#ccQtyLab").textContent = back ? `Target ${name(t)} (ton)` : `Bahan awal: ${name(start)} (ton)`;
    // jumlah bahan masuk tiap tahap: [rendah, tengah, tinggi]
    const inAmt = new Array(steps.length);
    if (!back) {
      let a = [qty, qty, qty];
      steps.forEach((s, k) => { inAmt[k] = a; const next = steps[k + 1]; if (next) a = mul(a, s.o.find((x) => x[0] === next.from).slice(1)); });
    } else {
      let need = [qty, qty, qty];
      for (let k = steps.length - 1; k >= 0; k--) {
        const s = steps[k], prod = k === steps.length - 1 ? t : steps[k + 1].from, y = s.o.find((x) => x[0] === prod);
        need = [need[0] / y[3], need[1] / y[2], need[2] / y[1]];   // rendemen tinggi → bahan sedikit
        inAmt[k] = need;
      }
    }
    const last = steps[steps.length - 1], fin = mul(inAmt[steps.length - 1], last.o.find((x) => x[0] === t).slice(1));
    const head = back
      ? `Untuk <b>${nf(qty)} ton ${esc(name(t))}</b> diperlukan sekitar <b>${nf(inAmt[0][1])} ton ${esc(name(start))}</b> <span class="cc-rng">(kisaran ${nf(inAmt[0][0])}–${nf(inAmt[0][2])} ton)</span>.`
      : `Dari <b>${nf(qty)} ton ${esc(name(start))}</b> diperoleh sekitar <b>${nf(fin[1])} ton ${esc(name(t))}</b> <span class="cc-rng">(kisaran ${nf(fin[0])}–${nf(fin[2])} ton)</span>.`;
    $("#ccOut").innerHTML = `<p class="cc-head">${head}</p>` + steps.map((s, k) => {
      const nextId = k < steps.length - 1 ? steps[k + 1].from : t;
      const outs = s.o.map((x) => [x[0], mul(inAmt[k], x.slice(1)), x[0] === nextId]);
      return `<div class="cc-step">
        <p class="cc-st"><span class="cc-n">${k + 1}</span><a href="${s.href}">${esc(s.name)}</a></p>
        <div class="cc-rows">
          <div class="cc-row in"><span>Masuk: ${lab(s.from)}</span>${R(inAmt[k])}</div>
          ${(s.n || []).map((x) => `<div class="cc-row need"><span>+ ${esc(x[0])}</span>${R(mul(inAmt[k], x.slice(1)))}</div>`).join("")}
          ${outs.map(([id, r, main]) => `<div class="cc-row ${main ? "main" : "co"}"><span>${main ? "→" : "·"} ${lab(id)}</span>${R(r)}</div>`).join("")}
          ${(s.c || []).map((x) => `<div class="cc-row co"><span>· ${lab(x[0], x[4])}</span>${R(mul(inAmt[k], x.slice(1, 4)))}</div>`).join("")}
        </div>
        ${s.note ? `<p class="small muted cc-note">${esc(s.note)}</p>` : ""}
      </div>`;
    }).join("") + `<p class="small muted">Ton. Angka tebal = nilai tengah; dalam kurung = kisaran bila semua tahap berjalan di batas bawah atau batas atas rendemennya. ${back ? "Hitungan mundur memakai rendemen tinggi untuk batas bawah bahan dan rendemen rendah untuk batas atas." : ""}</p>`;
  }

  ["#ccTarget"].forEach((q) => $(q).addEventListener("change", () => { fillStart(); calc(); }));
  ["#ccStart", "#ccMode"].forEach((q) => $(q).addEventListener("change", calc));
  $("#ccQty").addEventListener("input", calc);
  fillStart(); $("#ccStart").value = "tbs"; calc();

  window.RANTAI = { S, path };
})();
