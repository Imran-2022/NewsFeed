type Theme = "light" | "dark";
type ApiStatus = "idle" | "loading" | "success" | "error";

function setTheme(theme: Theme) {
  return theme;
}

export function runUnionsDemo(): void {
  const status: ApiStatus = "idle";
  console.log("status:", status);
  console.log("theme:", setTheme("dark"));
}