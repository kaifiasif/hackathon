import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { useTheme } from "@/components/theme-provider"
import { SearchIcon, BellIcon, MoonIcon, SunIcon, PaletteIcon } from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height) bg-background/95 backdrop-blur-md sticky top-0 z-50">
      <div className="flex w-full items-center justify-between px-4 lg:px-6">
        {/* Left Section: Sidebar Trigger, Separator, and Search */}
        <div className="flex items-center gap-2">
          <SidebarTrigger className="-ml-1 text-muted-foreground hover:text-foreground" />
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          {/* Search bar */}
          <div className="relative hidden items-center md:flex w-64 max-w-sm">
            <SearchIcon className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="h-8 w-full rounded-lg border border-border/80 bg-muted/40 pl-8 pr-12 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring"
            />
            <kbd className="pointer-events-none absolute right-2 top-2 hidden h-4 select-none items-center gap-1 rounded-sm border bg-muted px-1.5 font-mono text-[9px] font-medium text-muted-foreground md:flex">
              <span className="text-xs">⌘</span>k
            </kbd>
          </div>
        </div>

        {/* Right Section: Actions and Profile */}
        <div className="flex items-center gap-2 md:gap-3">
          <span className="text-sm font-semibold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-pointer mr-1">
            Get Pro
          </span>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80"
          >
            <BellIcon className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-red-500" />
          </Button>
          
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")} 
            className="rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
          </Button>
          
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/80"
          >
            <PaletteIcon className="h-4 w-4" />
          </Button>
          
          <Avatar className="h-7 w-7 ml-1 border border-border cursor-pointer">
            <AvatarImage src="/avatars/shadcn.jpg" alt="Kaifi Asif" />
            <AvatarFallback className="text-xs font-semibold">KA</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  )
}

