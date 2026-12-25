import { AlertCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

type ErrorScreenProps = {
  title?: string;
  message?: string;
  /** Technical detail, shown in development only. */
  error?: unknown;
};

/**
 * Shared error UI. It also renders when the router itself has failed, so it
 * must not use router hooks or <Link>.
 */
export const ErrorScreen = ({
  title = "Something broke",
  message = "This part of the app hit an unexpected error.",
  error,
}: ErrorScreenProps) => (
  <div
    role="alert"
    className="flex min-h-[60dvh] flex-col items-center justify-center gap-3 px-4 py-12 text-center"
  >
    <AlertCircle className="size-8 text-destructive" aria-hidden />
    <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
    <p className="max-w-md text-sm text-muted-foreground">{message}</p>
    {import.meta.env.DEV && error instanceof Error ? (
      <pre className="max-w-full overflow-auto rounded-md bg-muted p-3 text-left text-xs">
        {error.message}
      </pre>
    ) : null}
    <div className="mt-3 flex gap-3">
      <a href="/" className={buttonVariants()}>
        Back to home
      </a>
      <Button variant="outline" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </div>
  </div>
);
