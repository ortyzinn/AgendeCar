'use client';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from '@/components/theme-toggle';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAppContext } from '@/context/app-context';
import Image from 'next/image';
import { Settings } from 'lucide-react';

export function AppHeader() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar');
  const { logoUrl } = useAppContext();

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
      <div className="flex flex-1 items-center">
        <SidebarTrigger className="shrink-0 md:hidden" />
      </div>
      
      <div className="flex flex-1 justify-center">
        {logoUrl && (
          <Image
            src={logoUrl}
            alt="Company Logo"
            width={100}
            height={40}
            className="h-10 w-auto object-contain"
          />
        )}
      </div>

      <div className="flex flex-1 items-center justify-end gap-2">
        <ThemeToggle />
        <Button variant="ghost" size="icon" asChild>
          <Link href="/configuracoes">
            <Settings className="h-5 w-5" />
            <span className="sr-only">Configurações</span>
          </Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="overflow-hidden rounded-full"
            >
              <Avatar>
                {userAvatar && (
                  <AvatarImage
                    src={userAvatar.imageUrl}
                    alt="Avatar"
                    data-ai-hint={userAvatar.imageHint}
                  />
                )}
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/configuracoes">Configurações</Link>
            </DropdownMenuItem>
            <DropdownMenuItem>Suporte</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Sair</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
