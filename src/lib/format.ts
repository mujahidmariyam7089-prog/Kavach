export function formatINR(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  return "Rs " + new Intl.NumberFormat("en-IN").format(rounded);
}

export function formatINRSymbol(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  return "\u20B9" + new Intl.NumberFormat("en-IN").format(rounded);
}

export function formatIndianShort(amount: number, lang: "en" | "hi" = "en"): string {
  const abs = Math.abs(amount);
  const croreWord = lang === "hi" ? "करोड़" : "crore";
  const lakhWord = lang === "hi" ? "लाख" : "lakh";
  if (abs >= 10000000) {
    const cr = amount / 10000000;
    return `\u20B9${Number.isInteger(cr) || cr >= 10 ? cr.toFixed(cr >= 10 ? 0 : 1) : cr.toFixed(2).replace(/0$/, "")} ${croreWord}`;
  }
  if (abs >= 100000) {
    const lk = amount / 100000;
    return `\u20B9${lk >= 10 ? lk.toFixed(0) : lk.toFixed(1).replace(/\.0$/, "")} ${lakhWord}`;
  }
  if (abs >= 1000) {
    return `\u20B9${new Intl.NumberFormat("en-IN").format(Math.round(amount))}`;
  }
  return `\u20B9${Math.round(amount)}`;
}

export function formatIndianShortPlain(amount: number): string {
  const abs = Math.abs(amount);
  if (abs >= 10000000) {
    const cr = amount / 10000000;
    return `${cr.toFixed(2).replace(/\.?0+$/, "")} crore`;
  }
  if (abs >= 100000) {
    const lk = amount / 100000;
    return `${lk.toFixed(1).replace(/\.0$/, "")} lakh`;
  }
  return new Intl.NumberFormat("en-IN").format(Math.round(amount));
}
