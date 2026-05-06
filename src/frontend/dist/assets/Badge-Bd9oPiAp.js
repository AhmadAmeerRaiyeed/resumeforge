import { j as jsxRuntimeExports, d as cn } from "./index-DS7juaKh.js";
const variants = {
  default: "bg-primary/10 text-primary border-primary/20",
  accent: "bg-accent/15 text-accent border-accent/25",
  muted: "bg-muted text-muted-foreground border-border",
  destructive: "bg-destructive/10 text-destructive border-destructive/20",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800",
  outline: "bg-transparent text-foreground border-border"
};
function Badge({
  variant = "default",
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: cn(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium border font-display",
        variants[variant],
        className
      ),
      ...props
    }
  );
}
export {
  Badge as B
};
