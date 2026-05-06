import { j as jsxRuntimeExports, d as cn } from "./index-DS7juaKh.js";
function Card({
  variant = "default",
  className,
  children,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn(
        "bg-card text-card-foreground rounded-lg border border-border",
        variant === "elevated" && "shadow-elevated",
        variant === "default" && "shadow-card",
        variant === "flat" && "shadow-none",
        className
      ),
      ...props,
      children
    }
  );
}
function CardHeader({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: cn("px-6 py-5 border-b border-border", className),
      ...props
    }
  );
}
function CardBody({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("px-6 py-5", className), ...props });
}
export {
  Card as C,
  CardBody as a,
  CardHeader as b
};
