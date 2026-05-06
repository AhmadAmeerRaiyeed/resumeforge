import { r as reactExports, j as jsxRuntimeExports, d as cn } from "./index-DS7juaKh.js";
const variants = {
  primary: "bg-primary text-primary-foreground hover:opacity-90 shadow-sm",
  secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
  ghost: "bg-transparent text-foreground hover:bg-muted",
  destructive: "bg-destructive text-destructive-foreground hover:opacity-90",
  outline: "border border-border bg-transparent text-foreground hover:bg-muted",
  accent: "bg-accent text-accent-foreground hover:opacity-90 shadow-sm"
};
const sizes = {
  sm: "h-8 px-3 text-xs rounded-md",
  md: "h-9 px-4 text-sm rounded-md",
  lg: "h-11 px-6 text-base rounded-md",
  icon: "h-9 w-9 rounded-md"
};
const Button = reactExports.forwardRef(
  ({
    variant = "primary",
    size = "md",
    loading,
    className,
    children,
    disabled,
    ...props
  }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      ref,
      type: "button",
      disabled: disabled || loading,
      className: cn(
        "inline-flex items-center justify-center gap-2 font-display font-medium transition-smooth-fast focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none select-none",
        variants[variant],
        sizes[size],
        className
      ),
      ...props,
      children: [
        loading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "animate-spin w-4 h-4",
            viewBox: "0 0 24 24",
            fill: "none",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "Loading" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "circle",
                {
                  className: "opacity-25",
                  cx: "12",
                  cy: "12",
                  r: "10",
                  stroke: "currentColor",
                  strokeWidth: "4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  className: "opacity-75",
                  fill: "currentColor",
                  d: "M4 12a8 8 0 018-8v8H4z"
                }
              )
            ]
          }
        ),
        children
      ]
    }
  )
);
Button.displayName = "Button";
export {
  Button as B
};
