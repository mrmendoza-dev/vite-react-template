import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export const Navbar = ({ className }: { className?: string }) => {
  return (
    <nav className={cn("", className)}>
      <div className="flex justify-between h-full items-center gap-4">
        <div className="flex items-center gap-2">
          <SidebarTrigger className="text-foreground p-4" />
          <Link to="/" className="flex items-center justify-between gap-2">
            <img src="/images/logo.png" className="h-8" alt="" />
            <span className="self-center text-base sm:text-lg font-semibold whitespace-nowrap dark:text-white text-black">
              {site.name}
            </span>
          </Link>
        </div>
        <div className="flex items-center">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};
