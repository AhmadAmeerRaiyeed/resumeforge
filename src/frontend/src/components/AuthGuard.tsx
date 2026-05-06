import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { FileText, LogIn, Sparkles } from "lucide-react";
import type { ReactNode } from "react";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const {
    isAuthenticated,
    isLoggingIn,
    isInitializing,
    isLoginError,
    loginError,
    login,
  } = useInternetIdentity();

  if (isAuthenticated) {
    return <>{children}</>;
  }

  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-md w-full">
          <div className="bg-card border border-border rounded-lg p-10 shadow-elevated text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center animate-pulse">
                <FileText className="w-7 h-7 text-primary" />
              </div>
            </div>
            <h1 className="font-display text-2xl font-bold text-foreground mb-2">
              ResumeForge
            </h1>
            <p className="text-muted-foreground text-sm">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="bg-card border border-border rounded-lg p-10 shadow-elevated text-center">
          <div className="flex items-center justify-center mb-6">
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
              <FileText className="w-7 h-7 text-primary" />
            </div>
          </div>
          <h1 className="font-display text-2xl font-bold text-foreground mb-2">
            Welcome to ResumeForge
          </h1>
          <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
            Sign in with Internet Identity to create, manage, and tailor your
            professional resumes.
          </p>
          {isLoginError && loginError && (
            <div className="mb-4 px-4 py-3 rounded-md bg-destructive/10 border border-destructive/20 text-destructive text-xs text-left">
              <p className="font-medium mb-1">Connection issue</p>
              <p className="text-muted-foreground">
                Could not connect to backend. The app may be loading or
                deploying.
              </p>
            </div>
          )}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              data-ocid="auth.login_button"
              onClick={() => {
                if (isLoginError) {
                  window.location.reload();
                } else {
                  login();
                }
              }}
              disabled={isLoggingIn}
              className="w-full flex items-center justify-center gap-2.5 px-5 py-3 bg-primary text-primary-foreground font-display font-semibold text-sm rounded-md transition-smooth hover:opacity-90 disabled:opacity-60 shadow-sm"
            >
              <LogIn className="w-4 h-4" />
              {isLoggingIn
                ? "Connecting..."
                : isLoginError
                  ? "Retry"
                  : "Sign in with Internet Identity"}
            </button>
            <div className="flex items-center gap-2 justify-center text-xs text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5 text-accent" />
              Secure · Private · Decentralized
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
