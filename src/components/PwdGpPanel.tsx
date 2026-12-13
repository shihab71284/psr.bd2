"use client";

import { useMemo, useState } from "react";

const PWD_EDITIONS = {
  "2025_rev2": { label: "PWD SoR 2022 (2nd Rev / FY 2025-26 & 2026-27)", vat: 10.0, factor: 1.11111, plar: 24.85, ait: { civil: 5.0, mega: 7.0, supply: 5.0, consult: 10.0 } },
  "2023_rev1": { label: "PWD SoR 2022 (1st Rev / FY 2023-24 & 2024-25)", vat: 7.5, factor: 1.08108, plar: 22.703, ait: { civil: 5.0, mega: 7.0, supply: 5.0, consult: 10.0 } },
  "2022_init": { label: "PWD SoR 2022 (Initial / FY 2022-23)", vat: 7.5, factor: 1.08108, plar: 22.703, ait: { civil: 5.0, mega: 7.0, supply: 5.0, consult: 10.0 } },
  "2018": { label: "PWD SoR 2018 (FY 2018-19 to 2021-22)", vat: 6.0, factor: 1.06383, plar: 22.703, ait: { civil: 5.0, mega: 6.0, supply: 4.0, consult: 10.0 } },
  "2014": { label: "PWD SoR 2014 (FY 2014-15 to 2017-18)", vat: 5.5, factor: 1.0582, plar: 20.31, ait: { civil: 4.0, mega: 5.0, supply: 3.0, consult: 7.5 } },
} as const;

const GP_SECTORS: Record<string, { gp: number; label: string }> = {
  construction: { gp: 15, label: "সিভিল কন্সট্রাকশন কন্ট্রাক্ট (NBR GP: 15%)" },
  earthwork: { gp: 12, label: "মাটি কাটা ও লেবার কন্ট্রাক্ট (NBR GP: 12%)" },
  supply: { gp: 10, label: "সরকারি / সাধারণ সাপ্লাই (NBR GP: 10%)" },
  wholesale: { gp: 8, label: "পাইকারি ও হার্ডওয়্যার / রড-সিমেন্ট (NBR GP: 8%)" },
  retail: { gp: 15, label: "খুচরা ও ফার্মেসি (NBR GP: 15%)" },
  mfg: { gp: 20, label: "ম্যানুফ্যাকচারিং ও শিল্প (NBR GP: 20%)" },
  it: { gp: 30, label: "আইটি ও কনসালটেন্সি (NBR GP: 30%)" },
  restaurant: { gp: 28, label: "রেস্টুরেন্ট ও ক্যাটারিং (NBR GP: 28%)" },
};

const GP_YEAR_CONFIGS: Record<string, { threshold: number; corpCashless: number; corpNonCash: number; slabs: [number, number][] }> = {
  "2026-27": { threshold: 400000, corpCashless: 0.25, corpNonCash: 0.275, slabs: [[300000, 0.1], [400000, 0.15], [500000, 0.2], [2000000, 0.25], [Infinity, 0.3]] },
  "2025-26": { threshold: 350000, corpCashless: 0.25, corpNonCash: 0.275, slabs: [[100000, 0.05], [400000, 0.1], [500000, 0.15], [500000, 0.2], [2000000, 0.25], [Infinity, 0.3]] },
  "2024-25": { threshold: 350000, corpCashless: 0.25, corpNonCash: 0.275, slabs: [[100000, 0.05], [300000, 0.1], [400000, 0.15], [500000, 0.2], [Infinity, 0.25]] },
  "2023-24": { threshold: 350000, corpCashless: 0.275, corpNonCash: 0.3, slabs: [[100000, 0.05], [300000, 0.1], [400000, 0.15], [500000, 0.2], [Infinity, 0.25]] },
  "2022-23": { threshold: 300000, corpCashless: 0.275, corpNonCash: 0.3, slabs: [[100000, 0.05], [300000, 0.1], [400000, 0.15], [500000, 0.2], [Infinity, 0.25]] },
};

function fmt(n: number) {
  return `${n < 0 ? "-" : ""}৳${Math.round(Math.abs(n)).toLocaleString("en-US")}`;
}

function calcSlabTax(income: number, cfg: { threshold: number; slabs: [number, number][] }) {
  if (income <= 0) return 0;
  if (income <= cfg.threshold) return 5000;
  let rem = income - cfg.threshold;
  let tax = 0;
  for (const [limit, rate] of cfg.slabs) {
    if (rem <= 0) break;
    const chunk = Math.min(rem, limit);
    tax += chunk * rate;
    rem -= chunk;
  }
  return Math.max(tax, 5000);
}

const inputCls = "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600";

export default function PwdGpPanel() {
  const [mode, setMode] = useState<"pwd" | "gp">("pwd");

  // PWD
  const [edition, setEdition] = useState<keyof typeof PWD_EDITIONS>("2025_rev2");
  const [calcType, setCalcType] = useState<"item" | "plar">("item");
  const [workType, setWorkType] = useState<"civil" | "mega" | "supply" | "consult">("civil");
  const [mat, setMat] = useState(650000);
  const [lab, setLab] = useState(250000);
  const [eqp, setEqp] = useState(100000);
  const [plarArea, setPlarArea] = useState(2000);
  const [plarRate, setPlarRate] = useState(2400);
  const [tenderPct, setTenderPct] = useState(-5);
  const [retPct, setRetPct] = useState(10);
  const [hasPsr, setHasPsr] = useState(true);

  // GP
  const [ay, setAy] = useState("2026-27");
  const [sector, setSector] = useState("construction");
  const [turnover, setTurnover] = useState(25000000);
  const [cogs, setCogs] = useState(22250000);
  const [opex, setOpex] = useState(1200000);
  const [tdsPaid, setTdsPaid] = useState(500000);
  const [entity, setEntity] = useState<"individual" | "company_cashless" | "company_noncash">("individual");

  const pwd = useMemo(() => {
    const ed = PWD_EDITIONS[edition];
    const base = calcType === "item" ? mat + lab + eqp : plarArea * plarRate;
    const oh = base * 0.035;
    const profit = base * 0.1;
    const sub = base + oh + profit;
    const sor = calcType === "plar" ? base * (1 + ed.plar / 100) : sub * ed.factor;
    const vatAdd = sor - sub;
    const gross = sor * (1 + tenderPct / 100);
    const vds = gross * (ed.vat / 100);
    const aitRate = ed.ait[workType] * (hasPsr ? 1 : 1.5);
    const ait = gross * (aitRate / 100);
    const ret = gross * (retPct / 100);
    const net = gross - vds - ait - ret;
    return { ed, base, oh, profit, vatAdd, sor, gross, vds, aitRate, ait, ret, net };
  }, [edition, calcType, workType, mat, lab, eqp, plarArea, plarRate, tenderPct, retPct, hasPsr]);

  const gp = useMemo(() => {
    const sec = GP_SECTORS[sector];
    const cfg = GP_YEAR_CONFIGS[ay];
    const declGp = turnover - cogs;
    const declGpPct = turnover > 0 ? (declGp / turnover) * 100 : 0;
    const benchGp = turnover * (sec.gp / 100);
    const declNp = Math.max(0, declGp - opex);
    const benchNp = Math.max(0, benchGp - opex);
    const taxFn = (np: number) =>
      entity === "individual" ? calcSlabTax(np, cfg) : np * (entity === "company_cashless" ? cfg.corpCashless : cfg.corpNonCash);
    const declTax = taxFn(declNp);
    const benchTax = taxFn(benchNp);
    const minTax = turnover * 0.006;
    const netPayable = benchTax - tdsPaid;
    return { sec, declGp, declGpPct, benchGp, declNp, benchNp, declTax, benchTax, minTax, netPayable };
  }, [ay, sector, turnover, cogs, opex, tdsPaid, entity]);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900">বছরভিত্তিক PWD Rate ও NBR GP Rate ক্যালকুলেটর (২০১৪–২০২৬)</h2>
          <p className="text-xs text-slate-500">ঠিকাদারি বিলের VDS/AIT, PSR পেনাল্টি ও এনবিআর Gross Profit (GP) অ্যাসেসমেন্ট যাচাই করুন।</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setMode("pwd")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${mode === "pwd" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}
          >
            PWD Rate ও বিল
          </button>
          <button
            type="button"
            onClick={() => setMode("gp")}
            className={`rounded-lg px-3.5 py-2 text-xs font-semibold ${mode === "gp" ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-700"}`}
          >
            GP Rate অ্যাসেসমেন্ট
          </button>
        </div>
      </div>

      {mode === "pwd" ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold text-slate-700">PWD SoR সংস্করণ (বছর)</span>
              <select value={edition} onChange={(e) => setEdition(e.target.value as keyof typeof PWD_EDITIONS)} className={inputCls}>
                {Object.entries(PWD_EDITIONS).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">হিসাবের পদ্ধতি</span>
                <select value={calcType} onChange={(e) => setCalcType(e.target.value as "item" | "plar")} className={inputCls}>
                  <option value="item">Item-Rate Analysis</option>
                  <option value="plar">Plinth Area (PLAR)</option>
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">কাজের ধরন</span>
                <select value={workType} onChange={(e) => setWorkType(e.target.value as "civil" | "mega" | "supply" | "consult")} className={inputCls}>
                  <option value="civil">Civil Contract</option>
                  <option value="mega">Mega (&gt;5 Cr)</option>
                  <option value="supply">Goods Supply</option>
                  <option value="consult">Consultancy</option>
                </select>
              </label>
            </div>
            {calcType === "item" ? (
              <div className="grid grid-cols-3 gap-2">
                <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">মালামাল</span><input type="number" value={mat} onChange={(e) => setMat(Number(e.target.value) || 0)} className={inputCls} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">শ্রমিক</span><input type="number" value={lab} onChange={(e) => setLab(Number(e.target.value) || 0)} className={inputCls} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">যন্ত্রপাতি</span><input type="number" value={eqp} onChange={(e) => setEqp(Number(e.target.value) || 0)} className={inputCls} /></label>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">প্লিন্থ এরিয়া (Sq.ft)</span><input type="number" value={plarArea} onChange={(e) => setPlarArea(Number(e.target.value) || 0)} className={inputCls} /></label>
                <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">বেস PLAR রেট</span><input type="number" value={plarRate} onChange={(e) => setPlarRate(Number(e.target.value) || 0)} className={inputCls} /></label>
              </div>
            )}
            <div className="grid grid-cols-3 gap-2">
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">Above/Less %</span><input type="number" step="0.5" value={tenderPct} onChange={(e) => setTenderPct(Number(e.target.value) || 0)} className={inputCls} /></label>
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">রিটেনশন %</span><input type="number" step="0.5" value={retPct} onChange={(e) => setRetPct(Number(e.target.value) || 0)} className={inputCls} /></label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">PSR আছে?</span>
                <select value={hasPsr ? "yes" : "no"} onChange={(e) => setHasPsr(e.target.value === "yes")} className={inputCls}>
                  <option value="yes">হ্যাঁ</option>
                  <option value="no">না (1.5x)</option>
                </select>
              </label>
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
            <div className="flex justify-between"><span>বেস খরচ</span><strong>{fmt(pwd.base)}</strong></div>
            <div className="flex justify-between"><span>ওভারহেড (3.5%) + মুনাফা (10%)</span><strong>{fmt(pwd.oh + pwd.profit)}</strong></div>
            <div className="flex justify-between"><span>PWD VAT সংযোজন ({pwd.ed.vat}%)</span><strong>{fmt(pwd.vatAdd)}</strong></div>
            <div className="flex justify-between"><span>সরকারি PWD Schedule দর</span><strong>{fmt(pwd.sor)}</strong></div>
            <div className="flex justify-between font-semibold text-indigo-700"><span>চূড়ান্ত টেন্ডার বিল (Gross)</span><span>{fmt(pwd.gross)}</span></div>
            <div className="flex justify-between text-amber-700"><span>VDS কর্তন ({pwd.ed.vat}%)</span><span>-{fmt(pwd.vds)}</span></div>
            <div className="flex justify-between text-rose-700"><span>AIT কর্তন ({pwd.aitRate.toFixed(1)}%)</span><span>-{fmt(pwd.ait)}</span></div>
            <div className="flex justify-between text-slate-600"><span>রিটেনশন ({retPct}%)</span><span>-{fmt(pwd.ret)}</span></div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-emerald-800">
              <span>নিট প্রদেয় চেক</span><span>{fmt(pwd.net)}</span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs text-indigo-900">
              <span>বাল্ক টেন্ডার BOQ ও সার্টিফাইড রিটার্ন ফাইলিংয়ের জন্য প্রো প্ল্যান দেখুন</span>
              <a href="/pricing" className="rounded-md bg-indigo-600 px-2.5 py-1 font-bold text-white hover:bg-indigo-700">Pro Plan →</a>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">করবর্ষ (AY)</span>
                <select value={ay} onChange={(e) => setAy(e.target.value)} className={inputCls}>
                  {Object.keys(GP_YEAR_CONFIGS).map((y) => <option key={y} value={y}>AY {y}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">ব্যবসার খাত</span>
                <select value={sector} onChange={(e) => setSector(e.target.value)} className={inputCls}>
                  {Object.entries(GP_SECTORS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                </select>
              </label>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">মোট টার্নওভার (৳)</span><input type="number" value={turnover} onChange={(e) => setTurnover(Number(e.target.value) || 0)} className={inputCls} /></label>
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">প্রত্যক্ষ খরচ / COGS (৳)</span><input type="number" value={cogs} onChange={(e) => setCogs(Number(e.target.value) || 0)} className={inputCls} /></label>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">OpEx (৳)</span><input type="number" value={opex} onChange={(e) => setOpex(Number(e.target.value) || 0)} className={inputCls} /></label>
              <label className="block"><span className="mb-1 block text-xs font-semibold text-slate-700">AIT/TDS জমা</span><input type="number" value={tdsPaid} onChange={(e) => setTdsPaid(Number(e.target.value) || 0)} className={inputCls} /></label>
              <label className="block">
                <span className="mb-1 block text-xs font-semibold text-slate-700">ধরন</span>
                <select value={entity} onChange={(e) => setEntity(e.target.value as "individual" | "company_cashless" | "company_noncash")} className={inputCls}>
                  <option value="individual">ব্যক্তি/ফার্ম</option>
                  <option value="company_cashless">কোম্পানি</option>
                  <option value="company_noncash">কোম্পানি (+2.5%)</option>
                </select>
              </label>
            </div>
          </div>

          <div className="space-y-2 rounded-xl bg-slate-50 p-4 text-sm">
            <div className={`rounded-lg px-3 py-2 text-xs font-semibold ${gp.declGpPct < gp.sec.gp ? "bg-rose-100 text-rose-800" : "bg-emerald-100 text-emerald-800"}`}>
              {gp.declGpPct < gp.sec.gp
                ? `⚠️ ঘোষিত GP (${gp.declGpPct.toFixed(1)}%) NBR বেঞ্চমার্ক (${gp.sec.gp}%) থেকে কম — Rejection Risk!`
                : `✓ ঘোষিত GP (${gp.declGpPct.toFixed(1)}%) NBR বেঞ্চমার্ক (${gp.sec.gp}%) অনুযায়ী নিরাপদ।`}
            </div>
            <div className="flex justify-between"><span>ঘোষিত GP</span><strong>{fmt(gp.declGp)} ({gp.declGpPct.toFixed(1)}%)</strong></div>
            <div className="flex justify-between"><span>NBR বেঞ্চমার্ক GP ({gp.sec.gp}%)</span><strong>{fmt(gp.benchGp)}</strong></div>
            <div className="flex justify-between"><span>ঘোষিত আয়ে কর vs বেঞ্চমার্ক কর</span><strong>{fmt(gp.declTax)} / {fmt(gp.benchTax)}</strong></div>
            <div className="flex justify-between"><span>ন্যূনতম কর (Sec 163 - 0.6%)</span><strong>{fmt(gp.minTax)}</strong></div>
            <div className="flex justify-between text-emerald-700"><span>AIT/TDS ক্রেডিট</span><strong>-{fmt(tdsPaid)}</strong></div>
            <div className="flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-indigo-900">
              <span>নিট প্রদেয় / (রিফান্ড)</span>
              <span>{gp.netPayable >= 0 ? fmt(gp.netPayable) : `${fmt(Math.abs(gp.netPayable))} (রিফান্ড)`}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
