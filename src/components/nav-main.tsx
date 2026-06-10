import { Button } from "@/components/ui/button"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { CirclePlusIcon, MailIcon } from "lucide-react"

export function NavMain({
  items,
  activeView,
  onViewChange,
}: {
  items: {
    title: string
    url: string
    icon?: React.ReactNode
  }[]
  activeView?: string
  onViewChange?: (view: string) => void
}) {
  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          <SidebarMenuItem className="flex items-center gap-2">

          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarMenu>
          {items.map((item) => {
            const isChat = item.url === "#chat"
            const isFileManager = item.url === "#file-manager"
            const isPipelines = item.url === "#pipelines"
            const isIssues = item.url === "#issues"
            const isDashboard = item.url === "#dashboard" || item.url === "#"

            let isActive = false
            if (isChat && activeView === "chat") {
              isActive = true
            } else if (isFileManager && activeView === "file-manager") {
              isActive = true
            } else if (isPipelines && activeView === "pipelines") {
              isActive = true
            } else if (isIssues && activeView === "issues") {
              isActive = true
            } else if (isDashboard && activeView === "dashboard") {
              isActive = true
            }

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  tooltip={item.title}
                  isActive={isActive}
                  onClick={(e) => {
                    if (onViewChange) {
                      e.preventDefault()
                      if (isChat) {
                        onViewChange("chat")
                      } else if (isFileManager) {
                        onViewChange("file-manager")
                      } else if (isPipelines) {
                        onViewChange("pipelines")
                      } else if (isIssues) {
                        onViewChange("issues")
                      } else {
                        onViewChange("dashboard")
                      }
                    }
                  }}
                >
                  {item.icon}
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

