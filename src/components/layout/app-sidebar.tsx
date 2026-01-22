"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Home,
  ClipboardList,
  BookOpen,
  FlaskConical,
  Users,
  Briefcase,
  TrendingUp,
  FileBarChart,
  Settings,
  LogOut,
  ChevronUp,
  GraduationCap,
  Shield,
} from "lucide-react";

const menuItems = [
  {
    title: "หน้าหลัก",
    items: [
      { title: "แดชบอร์ด", href: "/dashboard", icon: Home },
    ],
  },
  {
    title: "การประเมิน",
    items: [
      { title: "ภาระงานสอน", href: "/evaluation/teaching", icon: BookOpen },
      { title: "งานวิจัย", href: "/evaluation/research", icon: FlaskConical },
      { title: "บริการวิชาการ", href: "/evaluation/academic-service", icon: Users },
      { title: "งานบริหาร", href: "/evaluation/administration", icon: Briefcase },
      { title: "การพัฒนาตนเอง", href: "/evaluation/development", icon: TrendingUp },
    ],
  },
  {
    title: "ภาระงาน",
    items: [
      { title: "รายวิชาที่สอน", href: "/workload/courses", icon: ClipboardList },
      { title: "งานที่ปรึกษา", href: "/workload/advisors", icon: GraduationCap },
    ],
  },
  {
    title: "รายงาน",
    items: [
      { title: "สรุปผลการประเมิน", href: "/reports", icon: FileBarChart },
    ],
  },
];

const adminMenuItems = [
  {
    title: "ผู้ดูแลระบบ",
    items: [
      { title: "จัดการผู้ใช้", href: "/admin/users", icon: Users },
      { title: "ตั้งค่าระบบ", href: "/admin/settings", icon: Settings },
      { title: "น้ำหนักการประเมิน", href: "/admin/weights", icon: Shield },
    ],
  },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  const isAdmin = session?.user?.role === "ADMIN";

  const getInitials = (name: string) => {
    const parts = name.split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold text-sm">ระบบประเมินผล</h1>
            <p className="text-xs text-muted-foreground">Evaluation System</p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {menuItems.map((group) => (
          <SidebarGroup key={group.title}>
            <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={pathname === item.href}>
                      <Link href={item.href}>
                        <item.icon className="w-4 h-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

        {isAdmin &&
          adminMenuItems.map((group) => (
            <SidebarGroup key={group.title}>
              <SidebarGroupLabel>{group.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)}>
                        <Link href={item.href}>
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-auto py-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                      {session?.user?.name ? getInitials(session.user.name) : "??"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-sm">
                    <span className="font-medium">{session?.user?.name || "ผู้ใช้งาน"}</span>
                    <span className="text-xs text-muted-foreground">
                      {session?.user?.role === "ADMIN" ? "ผู้ดูแลระบบ" : "บุคลากร"}
                    </span>
                  </div>
                  <ChevronUp className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent side="top" align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <Settings className="mr-2 h-4 w-4" />
                    ข้อมูลส่วนตัว
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={() => signOut({ callbackUrl: "/login" })}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  ออกจากระบบ
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
