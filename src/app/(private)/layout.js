"use client";
import RequireAuth from "@/components/RequireAuth";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

import {
  BookOpen,
  Bot,
  Command,
  Frame,
  LifeBuoy,
  Map,
  PieChart,
  Send,
  Settings2,
  SquareTerminal,
} from "lucide-react";

const data = {
  user: {
    name: "Tausif Mahmud",
    user_id: "dfsfsdfsdfwfsdf",
    email: "platform@core.com",
    avatar:
      "https://scontent.fdac99-1.fna.fbcdn.net/v/t39.30808-1/500090426_4125958634328189_5899945245459217163_n.jpg?stp=c0.0.1536.1536a_dst-jpg_s320x320_tt6&_nc_cat=111&ccb=1-7&_nc_sid=e99d92&_nc_ohc=jyPudxGauYkQ7kNvwHirrIo&_nc_oc=AdmAvpA4mFei5WWt6YSvvQW6kFM8oPXCVZ0NtmrWsZXxBDCfFQWy6VsTtvMaGx7MOHY&_nc_zt=24&_nc_ht=scontent.fdac99-1.fna&_nc_gid=M6mtL0on0fqiunI_oNOFng&oh=00_AfVHOiEL9ks5PwKdCN8o4bRr3X9ycHwD6r_labDT5ocYNg&oe=68A2BA92",
    scope: "PLATFORM",
    platform_name: "360 AI",
    url: "/profile",
  },
  navMain: [
    {
      title: "Tenants",
      url: "/tenants",
      icon: SquareTerminal,
    },
    {
      title: "Sub Tenants",
      url: "/subtenants",
      icon: SquareTerminal,
    },
    {
      title: "Zones",
      url: "/zones",
      icon: SquareTerminal,
    },
    {
      title: "Roles",
      url: "/roles",
      icon: Settings2,
    },
    {
      title: "Permissions",
      url: "/permissions",
      icon: BookOpen,
    },
    {
      title: "Users",
      url: "/users",
      icon: Bot,
    },
  ],
  navSecondary: [
    {
      title: "Support",
      url: "#",
      icon: LifeBuoy,
    },
    {
      title: "Feedback",
      url: "#",
      icon: Send,
    },
  ],
  projects: [
    {
      name: "Devices",
      url: "#",
      icon: Frame,
    },
    {
      name: "Analytics",
      url: "#",
      icon: PieChart,
    },
    {
      name: "Reports",
      url: "#",
      icon: Map,
    },
  ],
};

export default function PrivateLayout({ children, breadcrumbs = [] }) {
  return (
    <RequireAuth>
      <div className="[--header-height:calc(--spacing(14))]">
        <SidebarProvider className="flex flex-col">
          <SiteHeader breadcrumbs={breadcrumbs} />
          <div className="flex flex-1">
            <AppSidebar data={data} />
            <SidebarInset>
              <div className="flex flex-1 flex-col gap-4 p-4">{children}</div>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
    </RequireAuth>
  );
}
