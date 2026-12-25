import { site } from "@/config/site";
import { Examples } from "@/features/examples/Examples";
import { usePageTitle } from "@/hooks/use-page-title";

export const HomePage = () => {
  usePageTitle();

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">{site.name}</h1>
        <p className="text-muted-foreground">
          Edit <code>src/pages/HomePage.tsx</code> to get started.
        </p>
      </header>
      <Examples />
    </div>
  );
};
