import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Sidebar, SidebarInset, SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/layout/app-sidebar';
import { AppHeader } from '@/components/layout/header';
import { ThemeProvider } from '@/components/theme-provider';
import { AppProvider } from '@/context/app-context';
import { FirebaseProvider } from '@/firebase/provider';

export const metadata: Metadata = {
  title: 'AgendeCar',
  description: 'Sistema de gestão para estética automotiva.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <FirebaseProvider>
          <AppProvider>
            <ThemeProvider storageKey="agendecar-theme">
              <SidebarProvider>
                <div className="flex min-h-screen w-full">
                  <Sidebar
                    collapsible="icon"
                    className="group-data-[variant=floating]:!m-0 group-data-[variant=floating]:!h-svh group-data-[variant=floating]:!rounded-none"
                  >
                    <AppSidebar />
                  </Sidebar>
                  <SidebarInset className="min-h-svh !p-0">
                    <AppHeader />
                    <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
                  </SidebarInset>
                </div>
              </SidebarProvider>
              <Toaster />
            </ThemeProvider>
          </AppProvider>
        </FirebaseProvider>
      </body>
    </html>
  );
}
