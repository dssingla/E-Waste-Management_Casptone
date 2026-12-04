export function presentDashboardStats(stats) {
  return stats.map((stat) => ({
    ...stat,
    displayValue: `${stat.value}${stat.unit || ""}`,
  }));
}

export function presentRecentActivities(
  activities
) {
  return activities.map((activity) => ({
    ...activity,
    displayId: activity.id,
  }));
}