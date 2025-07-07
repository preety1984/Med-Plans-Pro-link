
'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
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
  FileBadge,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/hooks/use-toast';

const sidebarNavItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/renewals', label: 'Renewals', icon: FileBadge },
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
  { href: '/logout', label: 'Logout', icon: LogOut },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const { toast } = useToast();

  useEffect(() => {
    if (!isLoading) {
      if (!user || user.role !== 'admin') {
        toast({
          title: 'Access Denied',
          description: 'You do not have permission to view the dashboard.',
          variant: 'destructive',
        });
        router.push('/');
      }
    }
  }, [user, isLoading, router, toast]);

  if (isLoading || !user || user.role !== 'admin') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-black text-white">
        <div className="flex flex-col items-center gap-2">
          <svg className="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-muted-foreground">Verifying access...</p>
        </div>
      </div>
    );
  }

  const getInitials = (name?: string) => {
    if (!name) return 'AD';
    const parts = name.trim().split(' ');
    if (parts.length > 1 && parts[0] && parts[parts.length - 1]) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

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
                   <SidebarMenuButton
                     isActive={pathname === item.href}
                     tooltip={{ children: item.label, side: 'right', className: 'bg-gray-800 text-gray-200 border-gray-700' }}
                     className="justify-start text-gray-300 hover:bg-gray-700 hover:text-white data-[active=true]:bg-primary data-[active=true]:text-primary-foreground"
                     onClick={item.href === '/logout' ? (e) => { e.preventDefault(); logout(); } : () => router.push(item.href)}
                   >
                     <item.icon className="h-5 w-5" />
                     <span>{item.label}</span>
                   </SidebarMenuButton>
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
              <span className="text-sm font-medium text-gray-200">{user.name || 'admin'}</span>
              <Avatar className="h-9 w-9">
                <AvatarImage src="https://placehold.co/40x40.png" alt="Admin avatar" data-ai-hint="male person" />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm" onClick={logout} className="bg-gray-800 text-gray-200 border-gray-700 hover:bg-gray-700 hover:text-white">
                Logout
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
