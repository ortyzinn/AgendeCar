'use client';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import Link from 'next/link';
import { useAppContext } from '@/context/app-context';
import Image from 'next/image';
import { Settings } from 'lucide-react';

export function AppHeader() {
  const { logoUrl } = useAppContext();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 bg-background px-4 lg:h-[60px] lg:px-6">
      <SidebarTrigger className="shrink-0 md:hidden" />
      <div className="relative w-full flex-1">
        {logoUrl && (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <Image
              src={logoUrl}
              alt="Logotipo da Empresa"
              width={100}
              height={40}
              className="h-10 w-auto object-contain"
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="icon" asChild>
          <Link href="/configuracoes">
            <Settings className="h-5 w-5" />
            <span className="sr-only">Configurações</span>
          </Link>
        </Button>
      </div>
    </header>
  );
}
