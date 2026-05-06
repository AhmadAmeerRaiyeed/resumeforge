import { Badge } from "@/components/shared/Badge";
import { Button } from "@/components/shared/Button";
import { Card, CardBody, CardHeader } from "@/components/shared/Card";
import { useTheme } from "@/contexts/ThemeContext";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { LogOut, Monitor, Moon, Palette, Sun, User } from "lucide-react";

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { identity, clear, isAuthenticated } = useInternetIdentity();
  const principal = identity?.getPrincipal().toText();

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Manage your account and preferences
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {/* Account */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-primary" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Account
              </h2>
            </div>
          </CardHeader>
          <CardBody>
            {isAuthenticated ? (
              <div className="flex flex-col gap-3">
                <div>
                  <p className="text-xs text-muted-foreground font-display mb-0.5">
                    Principal ID
                  </p>
                  <p className="text-sm font-mono text-foreground break-all bg-muted/40 rounded p-2">
                    {principal}
                  </p>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => clear()}
                  className="w-fit"
                  data-ocid="settings.logout_button"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Not signed in</p>
            )}
          </CardBody>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-accent" />
              <h2 className="font-display font-semibold text-sm text-foreground">
                Appearance
              </h2>
            </div>
          </CardHeader>
          <CardBody>
            <p className="text-xs text-muted-foreground mb-3">
              Choose your preferred color theme
            </p>
            <div className="flex gap-2">
              {(["light", "dark", "system"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  data-ocid={`settings.theme_${t}`}
                  onClick={() => setTheme(t)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-display border transition-smooth-fast ${
                    theme === t
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:bg-muted"
                  }`}
                >
                  {t === "light" && <Sun className="w-3.5 h-3.5" />}
                  {t === "dark" && <Moon className="w-3.5 h-3.5" />}
                  {t === "system" && <Monitor className="w-3.5 h-3.5" />}
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Version */}
        <Card variant="flat" className="border">
          <CardBody className="py-3 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">ResumeForge</p>
            <Badge variant="muted">v1.0.0</Badge>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
