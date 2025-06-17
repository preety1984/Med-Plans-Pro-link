
'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  BookOpenCheck,
  FileText,
  ShieldCheck,
  Users,
  Hospital,
  CreditCard,
  BarChart3,
  Settings,
  LogOut,
  Bell,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

const sidebarNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/cash-book', label: 'Cash Book', icon: BookOpenCheck },
  { href: '/dashboard/billing', label: 'Billing', icon: FileText },
  { href: '/dashboard/policies', label: 'Policies', icon: ShieldCheck },
  { href: '/dashboard/members', label: 'Members', icon: Users },
  { href: '/dashboard/providers', label: 'Providers', icon: Hospital },
  { href: '/dashboard/payments', label: 'Payments', icon: CreditCard },
  { href: '/dashboard/reports', label: 'Reports', icon: BarChart3 },
];

const bottomNavItems = [
  { href: '/dashboard/settings', label: 'Settings', icon: Settings },
  { href: '/logout', label: 'Logout', icon: LogOut }, // Assuming /logout handles logout logic
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen bg-black text-white">
        <Sidebar className="border-r flex flex-col bg-gray-900 text-gray-200 border-gray-700">
          <SidebarHeader className="p-4">
            <Link href="/dashboard" className="flex items-center gap-2">
              <span role="img" aria-label="Medical symbol" className="text-2xl">⚕️</span>
              <h1 className="text-lg font-semibold text-white">MediCare Admin</h1>
            </Link>
          </SidebarHeader>
          <SidebarContent className="flex-grow p-2">
            <SidebarMenu>
              {sidebarNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton
                      isActive={pathname === item.href}
                      tooltip={{ children: item.label, side: 'right', className: 'bg-gray-800 text-gray-200 border-gray-700' }}
                      className="justify-start text-gray-300 hover:bg-gray-700 hover:text-white data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                    >
                      <item.icon className="h-5 w-5" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-2 border-t border-gray-700">
            <SidebarMenu>
              {bottomNavItems.map((item) => (
                 <SidebarMenuItem key={item.href}>
                 <Link href={item.href} passHref legacyBehavior>
                   <SidebarMenuButton
                     isActive={pathname === item.href}
                     tooltip={{ children: item.label, side: 'right', className: 'bg-gray-800 text-gray-200 border-gray-700' }}
                     className="justify-start text-gray-300 hover:bg-gray-700 hover:text-white data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                   >
                     <item.icon className="h-5 w-5" />
                     <span>{item.label}</span>
                   </SidebarMenuButton>
                 </Link>
                  </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b border-gray-700 bg-black px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
            <SidebarTrigger className="sm:hidden text-gray-300 hover:text-white" />
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-white">Medical Insurance Database Management System</h2>
              <p className="text-sm text-gray-400">Manage medical insurance policies, claims, and member records</p>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <Button variant="ghost" size="icon" className="rounded-full text-gray-300 hover:bg-gray-700 hover:text-white">
                <Bell className="h-5 w-5" />
                <span className="sr-only">Toggle notifications</span>
              </Button>
              <span className="text-sm font-medium text-gray-200">admin</span>
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://picsum.photos/seed/admin/40/40" alt="Admin avatar" data-ai-hint="male person" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm" asChild className="bg-gray-800 text-gray-200 border-gray-700 hover:bg-gray-700 hover:text-white">
                <Link href="/logout">Logout</Link>
              </Button>
            </div>
          </header>
          <main className="flex-1 p-4 sm:px-6 sm:py-0 overflow-auto">
            {children}
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
