export function presentAnalysisResult(
  result
) {
  if (!result) {
    return null;
  }

  return {
    category:
      result.category ||
      result.name ||
      "Unknown",

    confidence:
      Number(
        result.confidence || 0
      ),

    material:
      result.material ||
      "Not available",

    riskLevel:
      result.riskLevel ||
      "Unknown",

    estimatedValue:
      Number(
        result.estimatedValue || 0
      ),

    imageName:
      result.imageName || "",

    status:
      result.status ||
      "Analysed",
  };
}

export function getRiskStyle(
  riskLevel
) {
  switch (
    riskLevel?.toLowerCase()
  ) {
    case "low":
      return {
        label: "Low Risk",
        className:
          "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400",
      };

    case "medium":
      return {
        label: "Medium Risk",
        className:
          "bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400",
      };

    case "high":
      return {
        label: "High Risk",
        className:
          "bg-orange-50 text-orange-700 dark:bg-orange-950/30 dark:text-orange-400",
      };

    case "critical":
      return {
        label: "Critical Risk",
        className:
          "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400",
      };

    default:
      return {
        label: "Unknown",
        className:
          "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300",
      };
  }
}