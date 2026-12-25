import type { CSSProperties } from "react";
import { Outlet } from "react-router-dom";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Toaster } from "@/components/ui/sonner";

const ShellLayout = () => {
  return (
    <div className="flex h-dvh w-full flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar className="flex-shrink-0 bg-background border-b backdrop-blur-sm z-50 px-4 py-2" />

      <div className="flex-1 flex flex-row min-h-0">
        <AppSidebar className="flex-shrink-0" />

        <main
          id="main-content"
          tabIndex={-1}
          className="relative h-full w-full flex-1 overflow-auto bg-background p-4 outline-none"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// The sidebar component saves its open state in this cookie.
const isSidebarOpen = () => document.cookie.includes("sidebar_state=true");

export const AppShell = () => (
  <div className="h-full w-full overflow-hidden">
    <SidebarProvider
      defaultOpen={isSidebarOpen()}
      style={{ "--sidebar-width": "10rem" } as CSSProperties}
    >
      <ShellLayout />
    </SidebarProvider>
    <Toaster position="top-right" offset={{ top: 64, right: 20 }} />
  </div>
);
