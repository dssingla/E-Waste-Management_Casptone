export const EWASTE_CATEGORIES = [
  "Laptop",
  "Desktop",
  "Mobile Phone",
  "Tablet",
  "Monitor",
  "PCB",
  "Battery",
  "Cable",
  "Printer",
  "Other",
];

export const RISK_LEVELS = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

export function createEWasteRecord(data = {}) {
  return {
    id: data.id ?? null,

    category:
      data.category ?? "Unknown",

    confidence:
      Number(data.confidence ?? 0),

    material:
      data.material ?? "Unknown",

    riskLevel:
      data.riskLevel ?? "Unknown",

    estimatedValue:
      Number(data.estimatedValue ?? 0),

    imageUrl:
      data.imageUrl ?? null,

    status:
      data.status ?? "Analysed",

    createdAt:
      data.createdAt ??
      new Date().toISOString(),
  };
}