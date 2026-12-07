import { Outlet } from "react-router-dom"

import { DashboardSidebar } from "@/features/dashboard/components/dashboard-sidebar"
import { DashboardTopbar } from "@/features/dashboard/components/dashboard-topbar"
import { AnalysisOutdatedBanner } from "@/features/evaluations/components/analysis-outdated-banner"
import { SidebarInset, SidebarProvider } from "@/shared/ui/base/sidebar"

/**
 * Coquille commune a tous les ecrans authentifies : barre laterale shadcn
 * (navigation projetee par persona), en-tete (espace courant), bandeau d'analyse
 * depassee et zone de contenu.
 */
export function DashboardLayout() {
  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <DashboardTopbar />
        {/* Corpus ou paramètres modifiés depuis la dernière analyse : sur
            tous les écrans de l'espace, hors des pages. */}
        <AnalysisOutdatedBanner />
        <main className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
