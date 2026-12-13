export const badgeBaseClass =
  "inline-flex items-center rounded-full px-[9px] py-[6px] text-[10px] font-[750] uppercase tracking-[0.04em]";

export const typeBadgeClass = (type: string) =>
  `${badgeBaseClass} ${type === "found" ? "bg-[#dff0e5] text-[#326c4b]" : "bg-[#f7e7da] text-[#985833]"}`;

export const statusBadgeClass = (status: string) =>
  `${badgeBaseClass} ${status === "resolved" || status === "closed" ? "bg-[#e8ebea] text-[#65716b]" : "bg-[#e1f0e5] text-[#326c4b]"}`;

export const categoryBadgeClass =
  "inline-flex items-center rounded-full bg-soft px-[9px] py-[6px] text-[10px] font-[750] tracking-normal text-muted";
