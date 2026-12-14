import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isNight = resolvedTheme === "night" || resolvedTheme === "dark";

  return (
    <div className="rv-seg theme-switch" role="group" aria-label="Theme">
      <button type="button" aria-pressed={!isNight} onClick={() => setTheme("day")}>Day</button>
      <button type="button" aria-pressed={isNight} onClick={() => setTheme("night")}>Night</button>
    </div>
  );
}
