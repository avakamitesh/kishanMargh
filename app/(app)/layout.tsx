import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Header } from "@/components/header";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <h1 className="font-headline text-2xl font-bold text-primary px-2 group-data-[state=collapsed]:hidden">KishanMarg</h1>
          <h1 className="font-headline text-2xl font-bold text-primary text-center w-full group-data-[state=expanded]:hidden">KM</h1>
        </SidebarHeader>
        <SidebarContent>
            <AppSidebar />
        </SidebarContent>
      </Sidebar>
      <div className="flex-1 flex flex-col h-screen">
        <Header />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </SidebarProvider>
  );
}
