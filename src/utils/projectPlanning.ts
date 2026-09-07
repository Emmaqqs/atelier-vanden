export const interventions = [
  {
    id: "estilismo",
    label: "Renovar el ambiente",
    description:
      "Mobiliario, textiles, arte e iluminación. Conservamos la distribución.",
    factor: 0.04,
    min: 12000,
    max: 18000,
  },
  {
    id: "integral",
    label: "Rediseñar los interiores",
    description:
      "Acabados, carpintería a medida, iluminación y mobiliario como un solo proyecto.",
    factor: 0.06,
    min: 22000,
    max: 35000,
  },
  {
    id: "transformacion",
    label: "Transformar por completo",
    description:
      "Nueva distribución, instalaciones, áreas de servicio y acabados integrales.",
    factor: 0.08,
    min: 38000,
    max: 55000,
  },
] as const;
export function estimateProject(area: number, interventionId: string) {
  const safeArea = Math.min(
    1000,
    Math.max(40, Number.isFinite(area) ? area : 40),
  );
  const intervention =
    interventions.find((item) => item.id === interventionId) ||
    interventions[1];
  const weeks = Math.max(6, Math.round(safeArea * intervention.factor + 4));
  return {
    area: safeArea,
    intervention,
    weeks,
    maxWeeks: weeks + 4,
    minCost: safeArea * intervention.min,
    maxCost: safeArea * intervention.max,
  };
}
export function nextWorkingDates(from: Date, count = 5) {
  const cursor = new Date(
    from.getFullYear(),
    from.getMonth(),
    from.getDate(),
    12,
  );
  const dates: { value: string; label: string }[] = [];
  while (dates.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() === 0 || cursor.getDay() === 6) continue;
    dates.push({
      value: `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`,
      label: cursor.toLocaleDateString("es-MX", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
    });
  }
  return dates;
}
export function downloadText(filename: string, content: string) {
  const url = URL.createObjectURL(
    new Blob([content], { type: "text/plain;charset=utf-8" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
