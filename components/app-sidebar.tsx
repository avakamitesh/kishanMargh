'use client';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Truck,
  Map,
  Warehouse,
  ShoppingBasket,
  Bot,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/transport', icon: Truck, label: 'Transport' },
  { href: '/routes', icon: Map, label: 'Routes' },
  { href: '/storage', icon: Warehouse, label: 'Cold Storage' },
  { href: '/marketplace', icon: ShoppingBasket, label: 'Marketplace' },
  { href: '/assistant', icon: Bot, label: 'AI Assistant' },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <SidebarMenu>
      {navItems.map(item => (
        <SidebarMenuItem key={item.href}>
          <SidebarMenuButton
            asChild
            isActive={
              item.href === '/dashboard'
                ? pathname === item.href
                : pathname.startsWith(item.href)
            }
            tooltip={item.label}
          >
            <Link href={item.href}>
              <item.icon /> <span>{item.label}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      ))}
    </SidebarMenu>
  );
}
