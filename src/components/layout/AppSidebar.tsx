import {
  Home,
  type LucideIcon,
  MessageCircle,
  Settings,
  User,
} from "lucide-react";
import { NavLink, useMatch } from "react-router-dom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

type NavItemProps = { title: string; url: string; icon: LucideIcon };

// Add your pages here, and their routes in src/Router.tsx.
const menuGroups: { label: string; items: NavItemProps[] }[] = [
  {
    label: "Core",
    items: [
      {
        title: "Home",
        url: "/",
        icon: Home,
      },
      {
        title: "Chat",
        url: "/chat",
        icon: MessageCircle,
      },
    ],
  },
  {
    label: "Account",
    items: [
      {
        title: "Profile",
        url: "/profile",
        icon: User,
      },
    ],
  },
];

const NavItem = ({ title, url, icon: Icon }: NavItemProps) => {
  const { setOpenMobile } = useSidebar();
  const isActive = useMatch({ path: url, end: url === "/" }) !== null;

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={isActive}
        tooltip={title}
        // NavLink adds aria-current="page" when it matches.
        render={
          <NavLink
            to={url}
            end={url === "/"}
            onClick={() => setOpenMobile(false)}
          />
        }
      >
        <Icon />
        <span>{title}</span>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
};

export const AppSidebar = ({ className }: { className?: string }) => {
  const { isMobile } = useSidebar();

  return (
    <Sidebar
      className={cn("h-full relative", className)}
      variant={isMobile ? "floating" : "sidebar"}
      collapsible={isMobile ? "offcanvas" : "icon"}
    >
      <SidebarContent className="w-full overflow-x-hidden">
        <nav aria-label="Main">
          {menuGroups.map((group) => (
            <SidebarGroup key={group.label} className="py-1">
              <SidebarGroupLabel className="px-2 py-1 text-xs font-medium text-muted-foreground">
                {group.label}
              </SidebarGroupLabel>

              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <NavItem key={item.url} {...item} />
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </nav>

        <SidebarFooter className="mt-auto pb-4">
          <Dialog>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  render={<DialogTrigger render={<button type="button" />} />}
                >
                  <Settings />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
            <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Settings</DialogTitle>
                <DialogDescription>
                  App preferences and account options.
                </DialogDescription>
              </DialogHeader>
              {/* Demo content for testing */}
              <div className="p-2">
                <div className="text-sm text-muted-foreground">
                  This is a demo Settings dialog opened from the sidebar. Add
                  your settings form here.
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </SidebarFooter>
      </SidebarContent>
    </Sidebar>
  );
};
