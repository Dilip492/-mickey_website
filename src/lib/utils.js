export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value, currency = "CAD") {
  const num = typeof value === "number" ? value : 0;
  return new Intl.NumberFormat("en-CA", { style: "currency", currency }).format(num);
}

// export function formatDate(input) {
//   const d = typeof input === "string" ? new Date(input) : input;
//   return d.toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" });
// }
export function formatDate(input) {
  // Return a fallback if input is missing
  if (!input) return "";

  const d = typeof input === "string" ? new Date(input) : input;

  // Check if d is a valid Date object before calling methods
  if (!(d instanceof Date) || isNaN(d.getTime())) return "";

  return d.toLocaleDateString("en-CA", { month: "long", day: "numeric", year: "numeric" });
}
export function greetingForHour(hour = new Date().getHours()) {
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}


export function formatTime(time) {
  if (!time) return "";

  const [hours, minutes] = time.split(":");

  const date = new Date();
  date.setHours(Number(hours), Number(minutes), 0, 0);

  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}