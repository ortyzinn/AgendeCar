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
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppContext } from '@/context/app-context';
import Image from 'next/image';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/agendamentos', label: 'Agendamentos', icon: Calendar },
  { href: '/orcamentos', label: 'Orçamentos', icon: FileText },
  { href: '/servicos', label: 'Serviços', icon: Wrench },
  { href: '/servicos-concluidos', label: 'Concluídos', icon: CheckCircle },
  { href: '/clientes', label: 'Clientes', icon: Users },
  { href: '/funcionarios', label: 'Funcionários', icon: Briefcase },
  { href: '/assistente', label: 'Assistente AI', icon: Sparkles },
];

const bottomMenuItems = [
  { href: '/configuracoes', label: 'Configurações', icon: Settings },
];

export function AppSidebar() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { companyName, logoUrl } = useAppContext();

  const isActive = (href: string) => {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  };

  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-2">
            {logoUrl ? (
               <Image
                  src={logoUrl}
                  alt="Logotipo da Empresa"
                  width={32}
                  height={32}
                  className="size-8 rounded-lg object-contain"
                />
            ) : (
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary-foreground">
                <Car className="size-5 text-primary" />
              </div>
            )}
            {state === 'expanded' && (
              <h1 className="text-xl font-bold text-sidebar-foreground">
                AgendeCar
              </h1>
            )}
          </div>
          {state === 'expanded' && companyName && (
            <p className="pl-1 text-xs font-medium text-sidebar-foreground/80">{companyName}</p>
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
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>

      <SidebarContent>
        <SidebarMenu>
          {bottomMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={isActive(item.href)}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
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
