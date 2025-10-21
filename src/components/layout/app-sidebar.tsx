'use client';

import {
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  Briefcase,
  Calendar,
  Car,
  CheckCircle,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
  Wrench,
  CreditCard,
  CalendarPlus,
  TrendingUp,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import Image from 'next/image';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/contas-a-pagar', label: 'Despesas', icon: CreditCard },
  { href: '/agendamentos', label: 'Agendamentos', icon: Calendar },
  { href: '/orcamentos', label: 'Orçamentos', icon: FileText },
  { href: '/servicos', label: 'Serviços', icon: Wrench },
  { href: '/servicos-concluidos', label: 'Concluídos', icon: CheckCircle },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/curva-abc-clientes', label: 'Curva ABC de Clientes', icon: TrendingUp },
  { href: '/funcionarios', label: 'Funcionários', icon: Briefcase },
  { href: '/configuracoes', label: 'Configurações', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { companyName } = useAppContext();

  const isActive = (href: string) => {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-sidebar-accent">
            <Car className="h-12 w-12 text-sidebar-primary" />
          </div>
          {state === 'expanded' && (
            <div className="flex flex-col">
              <h1 className="text-xl font-bold text-sidebar-foreground">
                AgendeCar
              </h1>
              {companyName && (
                <p className="text-xs font-bold text-sidebar-foreground/80">
                  {companyName}
                </p>
              )}
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="flex-1">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon className="text-sidebar-primary" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );
}
