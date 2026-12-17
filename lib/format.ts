export const fmtDate = (d: Date | null | undefined) =>
  d ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(d) : "";
