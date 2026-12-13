export interface StatutoryChunk {
  id: string;
  title: string;
  keywords: string[];
  citation: string;
  summary: string;
}

const STATUTORY_CHUNKS: StatutoryChunk[] = [
  {
    id: "ita-2026-slabs",
    title: "করবর্ষ ২০২৬-২৭ আয়কর স্ল্যাব",
    keywords: ["tax", "slab", "threshold", "income", "আয়কর", "স্ল্যাব", "করমুক্ত", "2026", "2027", "psr"],
    citation: "আয়কর আইন ২০২৩ (অর্থ আইন ২০২৬ সংশোধিত)",
    summary:
      "করবর্ষ ২০২৬-২৭ অনুযায়ী সাধারণ করমুক্ত সীমা ৪,০০,০০০ টাকা (নারী/৬৫+ ৪,৫০,০০০ টাকা, প্রতিবন্ধী/তৃতীয় লিঙ্গ ৫,২৫,০০০ টাকা)। পরবর্তী স্ল্যাব: ১০%, ১৫%, ২০%, ২৫% ও ৩০%। ন্যূনতম কর ৫,০০০ টাকা।",
  },
  {
    id: "pwd-sor-2025",
    title: "PWD Schedule of Rates (২০১৪–২০২৬)",
    keywords: ["pwd", "sor", "contractor", "plar", "ঠিকাদার", "গণপূর্ত", "sro 182", "vds", "ait"],
    citation: "PWD SoR 2022 (2nd Rev / SRO 182-Law/2025)",
    summary:
      "PWD রেটে বেস খরচের উপর ৩.৫% ওভারহেড ও ১০% ঠিকাদারের মুনাফা যোগ হয়। নির্মাণ ভ্যাট: ২০১৪ (৫.৫%), ২০১৮ (৬%, ফ্যাক্টর 1.06383), ২০২২-২৪ (৭.৫%, ফ্যাক্টর 1.08108), এবং ২০২৫-২৬ (১০%, ফ্যাক্টর 1.11111, PLAR 24.85%)। PSR না থাকলে AIT ১.৫ গুণ কাটা হয়।",
  },
  {
    id: "nbr-gp-rate",
    title: "NBR GP Rate ও Sec 183 অ্যাসেসমেন্ট",
    keywords: ["gp", "gross profit", "জিপি", "মুনাফা", "183", "163", "audit", "construction"],
    citation: "আয়কর আইন ২০২৩ — ধারা ১৮৩ ও ১৬৩",
    summary:
      "সিভিল কন্সট্রাকশনে এনবিআর বেঞ্চমার্ক GP Rate ১৫% এবং লেবার/মাটি কাটা কাজে ১২%। ঘোষিত GP বেঞ্চমার্কের নিচে হলে ভাউচার ঘাটতিতে Sec 183 অনুযায়ী হিসাব বাতিলের ঝুঁকি থাকে। Sec 163 অনুযায়ী গ্রস বিলের ০.৬% ন্যূনতম কর প্রযোজ্য।",
  },
  {
    id: "vat-mushak",
    title: "মূসক ৯.১, ৬.৩ ও VDS ৬.৬",
    keywords: ["vat", "mushak", "ভ্যাট", "মূসক", "রিটার্ন", "vds", "চালান"],
    citation: "মূসক ও সম্পূরক শুল্ক আইন ২০১২",
    summary:
      "প্রতি মাসের ১৫ তারিখের মধ্যে মূসক ৯.১ রিটার্ন দাখিল করতে হয়। মূসক ৬.৩ হলো কর চালানপত্র এবং মূসক ৬.৬ হলো উৎসে ভ্যাট কর্তন (VDS) সনদ।",
  },
];

export function retrieveStatutoryContext(query: string, topK = 2): StatutoryChunk[] {
  const q = query.toLowerCase();
  return STATUTORY_CHUNKS.map((chunk) => {
    const score = chunk.keywords.reduce((acc, kw) => (q.includes(kw) ? acc + (kw.length >= 4 ? 2 : 1) : acc), 0);
    return { chunk, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.chunk);
}
