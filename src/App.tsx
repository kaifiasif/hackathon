import { useState } from "react"

import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { DashboardPage } from "@/pages/dashboard-page"
import { LoginPage } from "@/pages/login-page"

export function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <TooltipProvider>
      {isAuthenticated ? (
        <DashboardPage />
      ) : (
        <LoginPage onEnter={() => setIsAuthenticated(true)} />
      )}
      <Toaster />
    </TooltipProvider>
  )
}

export default App
