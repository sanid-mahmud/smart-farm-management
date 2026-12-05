export const fmtDate = (d: Date | string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

export const toInputDate = (d: Date | string) => new Date(d).toISOString().slice(0, 10);

export const fmtMoney = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "BDT", maximumFractionDigits: 0 });
