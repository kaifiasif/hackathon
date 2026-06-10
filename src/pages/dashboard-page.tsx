import { useState } from "react"
import type { CSSProperties } from "react"

import { AppSidebar } from "@/components/app-sidebar"
import { SiteHeader } from "@/components/site-header"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar"
import { AIChatView } from "@/components/ai-chat-view"
import { FileManagerView } from "@/components/file-manager-view"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { PipelinesView } from "@/components/pipelines-view"
import { IssuesView } from "@/components/issues-view"

import data from "@/app/dashboard/data.json"

export function DashboardPage() {
  const [activeView, setActiveView] = useState("dashboard")

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as CSSProperties
      }
    >
      <AppSidebar variant="inset" activeView={activeView} onViewChange={setActiveView} />
      <SidebarInset>
        <SiteHeader />
        <div className="flex flex-1 flex-col">
          {activeView === "chat" ? (
            <AIChatView />
          ) : activeView === "file-manager" ? (
            <FileManagerView />
          ) : activeView === "pipelines" ? (
            <PipelinesView />
          ) : activeView === "issues" ? (
            <IssuesView />
          ) : (
            <div className="@container/main flex flex-1 flex-col gap-2">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards />
                <div className="px-4 lg:px-6">
                  <ChartAreaInteractive />
                </div>
                <DataTable data={data} />
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}



