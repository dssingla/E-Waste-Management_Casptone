import {
  PICKUP_STATUS,
} from "../models/pickup.model";


export function getPickupStats(pickups = []) {
  return {
    total: pickups.length,

    pending: pickups.filter(
      (pickup) =>
        pickup.status === PICKUP_STATUS.PENDING
    ).length,

    scheduled: pickups.filter(
      (pickup) =>
        pickup.status === PICKUP_STATUS.SCHEDULED
    ).length,

    completed: pickups.filter(
      (pickup) =>
        pickup.status === PICKUP_STATUS.COMPLETED
    ).length,
  };
}


export function filterPickups(
  pickups = [],
  search = "",
  status = PICKUP_STATUS.ALL
) {
  const query = search
    .trim()
    .toLowerCase();

  return pickups.filter((pickup) => {
    const matchesSearch =
      !query ||
      pickup.id
        .toLowerCase()
        .includes(query) ||
      pickup.item
        .toLowerCase()
        .includes(query) ||
      pickup.category
        .toLowerCase()
        .includes(query) ||
      pickup.location
        .toLowerCase()
        .includes(query);

    const matchesStatus =
      status === PICKUP_STATUS.ALL ||
      pickup.status === status;

    return (
      matchesSearch &&
      matchesStatus
    );
  });
}


export function getStatusLabel(status) {
  const labels = {
    [PICKUP_STATUS.PENDING]:
      "Pending Pickup",

    [PICKUP_STATUS.SCHEDULED]:
      "Scheduled",

    [PICKUP_STATUS.COMPLETED]:
      "Completed",

    [PICKUP_STATUS.CANCELLED]:
      "Cancelled",
  };

  return (
    labels[status] ||
    "Unknown"
  );
}


export function getStatusClasses(status) {
  const classes = {
    [PICKUP_STATUS.PENDING]:
      "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/40 dark:bg-amber-950/20 dark:text-amber-400",

    [PICKUP_STATUS.SCHEDULED]:
      "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-900/40 dark:bg-blue-950/20 dark:text-blue-400",

    [PICKUP_STATUS.COMPLETED]:
      "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/40 dark:bg-emerald-950/20 dark:text-emerald-400",

    [PICKUP_STATUS.CANCELLED]:
      "border-red-200 bg-red-50 text-red-700 dark:border-red-900/40 dark:bg-red-950/20 dark:text-red-400",
  };

  return (
    classes[status] ||
    classes[PICKUP_STATUS.PENDING]
  );
}


export function getInitials(name) {
  if (!name) {
    return "U";
  }

  const parts = name
    .trim()
    .split(/\s+/);

  if (parts.length === 1) {
    return parts[0]
      .slice(0, 2)
      .toUpperCase();
  }

  return (
    parts[0][0] +
    parts[parts.length - 1][0]
  ).toUpperCase();
}


export function getTimelineSteps(status) {
  return [
    {
      label: "Requested",
      complete: true,
    },

    {
      label: "Collector Assigned",
      complete:
        status === PICKUP_STATUS.SCHEDULED ||
        status === PICKUP_STATUS.COMPLETED,
    },

    {
      label: "Picked Up",
      complete:
        status === PICKUP_STATUS.COMPLETED,
    },

    {
      label: "Recycled",
      complete:
        status === PICKUP_STATUS.COMPLETED,
    },
  ];
}