export const PICKUP_STATUS = {
  ALL: "ALL",
  PENDING: "PENDING",
  SCHEDULED: "SCHEDULED",
  COMPLETED: "COMPLETED",
  CANCELLED: "CANCELLED",
};

export function createPickup(data = {}) {
  return {
    id: data.id || "",
    item: data.item || "",
    category: data.category || "",
    weight: data.weight || "",
    location: data.location || "",
    address: data.address || "",
    date: data.date || "",
    time: data.time || "",
    status: data.status || PICKUP_STATUS.PENDING,
    collector: data.collector || null,
    createdAt: data.createdAt || "",
  };
}