import { useTheme } from "@/contexts/ThemeContext";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { Link, useLocation } from "@tanstack/react-router";
import {
  ChevronDown,
  FileText,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Moon,
  Settings,
  Sparkles,
  Sun,
} from "lucide-react";
import type { ReactNode } from "react";

const NAV_ITEMS = [
  {
    to: "/",
    label: "Dashboard",
    icon: LayoutDashboard,
    ocid: "nav.dashboard_link",
  },
  {
    to: "/resumes",
    label: "My Resumes",
    icon: FileText,
    ocid: "nav.resumes_link",
  },
  {
    to: "/templates",
    label: "Templates",
    icon: LayoutTemplate,
    ocid: "nav.templates_link",
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
    ocid: "nav.settings_link",
  },
];

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const { isAuthenticated, identity, clear } = useInternetIdentity();
  const { resolvedTheme, toggleTheme } = useTheme();
  const principalStr = identity?.getPrincipal().toText();
  const shortPrincipal = principalStr
    ? `${principalStr.slice(0, 5)}...${principalStr.slice(-3)}`
    : "";

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="w-56 flex-shrink-0 flex flex-col bg-sidebar border-r border-sidebar-border">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-sidebar-border">
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-base text-sidebar-foreground tracking-tight">
              ResumeForge
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav
          className="flex-1 px-3 py-4 flex flex-col gap-0.5"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map(({ to, label, icon: Icon, ocid }) => {
            const isActive =
              to === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to}
                data-ocid={ocid}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-smooth-fast ${
                  isActive
                    ? "bg-sidebar-accent text-sidebar-primary font-semibold"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User + Controls */}
        <div className="px-3 pb-5 pt-2 border-t border-sidebar-border flex flex-col gap-2">
          <button
            type="button"
            data-ocid="nav.theme_toggle"
            onClick={toggleTheme}
            className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-smooth-fast w-full"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
            {resolvedTheme === "dark" ? "Light mode" : "Dark mode"}
          </button>

          {isAuthenticated && (
            <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-sidebar-accent/40">
              <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-xs font-bold text-primary">
                  {shortPrincipal.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-sidebar-foreground truncate">
                  {shortPrincipal}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Internet Identity
                </p>
              </div>
              <button
                type="button"
                data-ocid="nav.logout_button"
                onClick={() => clear()}
                title="Sign out"
                className="p-1 rounded hover:bg-destructive/10 hover:text-destructive transition-smooth-fast text-muted-foreground"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <main className="flex-1 overflow-auto">{children}</main>
        <footer className="bg-card border-t border-border px-6 py-3">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()}.{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              className="hover:text-foreground transition-smooth-fast"
              target="_blank"
              rel="noopener noreferrer"
            >
              Built with love using caffeine.ai
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
