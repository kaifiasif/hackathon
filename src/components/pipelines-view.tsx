import { useState, useRef, useEffect } from "react"
import { 
  ChevronDownIcon, 
  ChevronRightIcon, 
  FilterIcon, 
  ShareIcon, 
  DownloadIcon,
  MoreVerticalIcon,
  CheckIcon,
  PencilIcon,
  HistoryIcon,
  CopyIcon,
  LinkIcon,
  Trash2Icon,
  ZoomInIcon,
  ZoomOutIcon,
  CalendarIcon,
  ListIcon
} from "lucide-react"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

interface TaskItem {
  id: string
  title: string
  duration: number // in days
  progress: number // percentage
  gridStart: number // 1-indexed (1 to 19)
  gridEnd: number // 1-indexed (1 to 20)
  color: string // 'cyan' | 'green' | 'orange' | 'rose' | 'teal' | 'purple'
  avatar: string
  completed: boolean
  originalProgress?: number
}

interface TaskGroup {
  id: string
  title: string
  duration: number
  progress: number
  tasks: TaskItem[]
  expanded: boolean
}

const INITIAL_GROUPS: TaskGroup[] = [
  {
    id: "g-research",
    title: "Research",
    duration: 10,
    progress: 70,
    expanded: true,
    tasks: [
      {
        id: "t-mr",
        title: "Market Research",
        duration: 7,
        progress: 80,
        gridStart: 2,
        gridEnd: 9,
        color: "cyan",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 80
      },
      {
        id: "t-ca",
        title: "Competitor Analysis",
        duration: 7,
        progress: 30,
        gridStart: 1,
        gridEnd: 8,
        color: "green",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 30
      },
      {
        id: "t-gd",
        title: "Goal Definition",
        duration: 5,
        progress: 100,
        gridStart: 3,
        gridEnd: 8,
        color: "orange",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80",
        completed: true,
        originalProgress: 40
      }
    ]
  },
  {
    id: "g-design",
    title: "Design",
    duration: 14,
    progress: 50,
    expanded: true,
    tasks: [
      {
        id: "t-mb",
        title: "Moodboarding",
        duration: 5,
        progress: 100,
        gridStart: 5,
        gridEnd: 10,
        color: "green",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
        completed: true,
        originalProgress: 100
      },
      {
        id: "t-wf",
        title: "Wireframing",
        duration: 5,
        progress: 30,
        gridStart: 6,
        gridEnd: 11,
        color: "rose",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 30
      },
      {
        id: "t-ux",
        title: "UX Design",
        duration: 7,
        progress: 20,
        gridStart: 7,
        gridEnd: 14,
        color: "rose",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 20
      },
      {
        id: "t-ui",
        title: "UI Design",
        duration: 10,
        progress: 40,
        gridStart: 9,
        gridEnd: 19,
        color: "orange",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 40
      },
      {
        id: "t-pt",
        title: "Prototyping",
        duration: 5,
        progress: 80,
        gridStart: 11,
        gridEnd: 16,
        color: "orange",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 80
      }
    ]
  },
  {
    id: "g-dev",
    title: "Development",
    duration: 15,
    progress: 70,
    expanded: true,
    tasks: [
      {
        id: "t-hc",
        title: "HTML Coding",
        duration: 14,
        progress: 100,
        gridStart: 8,
        gridEnd: 20,
        color: "teal",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&h=100&q=80",
        completed: true,
        originalProgress: 100
      },
      {
        id: "t-cs",
        title: "CSS Styling",
        duration: 10,
        progress: 100,
        gridStart: 9,
        gridEnd: 19,
        color: "orange",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80",
        completed: true,
        originalProgress: 100
      },
      {
        id: "t-rd",
        title: "Responsive Design",
        duration: 14,
        progress: 50,
        gridStart: 11,
        gridEnd: 20,
        color: "purple",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 50
      },
      {
        id: "t-ss",
        title: "Server Setup",
        duration: 7,
        progress: 20,
        gridStart: 15,
        gridEnd: 20,
        color: "rose",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 20
      },
      {
        id: "t-st",
        title: "Security Testing",
        duration: 3,
        progress: 10,
        gridStart: 17,
        gridEnd: 20,
        color: "rose",
        avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80",
        completed: false,
        originalProgress: 10
      }
    ]
  }
]

// Day columns: March 25 - April 12
const timelineDays = [
  { label: "M 25", isCurrent: false },
  { label: "T 26", isCurrent: false },
  { label: "W 27", isCurrent: false },
  { label: "T 28", isCurrent: false },
  { label: "F 29", isCurrent: true }, // Today highlighted in blue
  { label: "S 30", isCurrent: false },
  { label: "S 31", isCurrent: false },
  { label: "M 01", isCurrent: false },
  { label: "T 02", isCurrent: false },
  { label: "W 03", isCurrent: false },
  { label: "T 04", isCurrent: false },
  { label: "F 05", isCurrent: false },
  { label: "S 06", isCurrent: false },
  { label: "S 07", isCurrent: false },
  { label: "M 08", isCurrent: false },
  { label: "T 09", isCurrent: false },
  { label: "W 10", isCurrent: false },
  { label: "T 11", isCurrent: false },
  { label: "F 12", isCurrent: false }
]

const colorOptions = [
  { name: "rose", class: "bg-rose-500 border-rose-600" },
  { name: "orange", class: "bg-amber-500 border-amber-600" },
  { name: "green", class: "bg-emerald-500 border-emerald-600" },
  { name: "cyan", class: "bg-cyan-500 border-cyan-600" },
  { name: "teal", class: "bg-teal-500 border-teal-600" },
  { name: "purple", class: "bg-purple-500 border-purple-600" },
  { name: "pink", class: "bg-pink-500 border-pink-600" }
]

export function PipelinesView() {
  const [activeTab, setActiveTab] = useState<"gantt" | "list">("gantt")
  const [groups, setGroups] = useState<TaskGroup[]>(INITIAL_GROUPS)
  const [colWidth, setColWidth] = useState(48) // Default column width in pixels for zooming
  const [contextMenu, setContextMenu] = useState<{
    taskId: string
    x: number
    y: number
  } | null>(null)
  
  const containerRef = useRef<HTMLDivElement>(null)

  // Close context menu on click outside
  useEffect(() => {
    const handleOutside = () => setContextMenu(null)
    window.addEventListener("click", handleOutside)
    return () => window.removeEventListener("click", handleOutside)
  }, [])

  // Toggle group expansion
  const toggleGroup = (groupId: string) => {
    setGroups(prev => prev.map(g => g.id === groupId ? { ...g, expanded: !g.expanded } : g))
  }

  // Toggle task completion checkmark
  const toggleTaskCompleted = (groupId: string, taskId: string) => {
    setGroups(prev => prev.map(group => {
      if (group.id !== groupId) return group
      const updatedTasks = group.tasks.map(task => {
        if (task.id !== taskId) return task
        const nextCompleted = !task.completed
        return {
          ...task,
          completed: nextCompleted,
          progress: nextCompleted ? 100 : (task.originalProgress || 40)
        }
      })
      
      // Update group overall average progress
      const totalProgress = updatedTasks.reduce((sum, t) => sum + t.progress, 0)
      const avgProgress = Math.round(totalProgress / updatedTasks.length)

      return {
        ...group,
        tasks: updatedTasks,
        progress: avgProgress
      }
    }))
  }

  // Zoom controls
  const zoomIn = () => setColWidth(w => Math.min(w + 6, 72))
  const zoomOut = () => setColWidth(w => Math.max(w - 6, 32))

  // Open context menu on task bar click
  const handleBarClick = (e: React.MouseEvent, taskId: string) => {
    e.preventDefault()
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const parentRect = containerRef.current?.getBoundingClientRect()
    if (parentRect) {
      setContextMenu({
        taskId,
        x: rect.left - parentRect.left + 20,
        y: rect.top - parentRect.top + 32
      })
    }
  }

  // Change task bar color
  const changeTaskColor = (taskId: string, color: string) => {
    setGroups(prev => prev.map(g => ({
      ...g,
      tasks: g.tasks.map(t => t.id === taskId ? { ...t, color } : t)
    })))
    setContextMenu(null)
  }

  // Duplicate task
  const duplicateTask = (taskId: string) => {
    setGroups(prev => prev.map(g => {
      const taskIndex = g.tasks.findIndex(t => t.id === taskId)
      if (taskIndex === -1) return g
      const taskToCopy = g.tasks[taskIndex]
      const duplicated: TaskItem = {
        ...taskToCopy,
        id: `t-${Date.now()}`,
        title: `${taskToCopy.title} (Copy)`,
        completed: false,
        progress: taskToCopy.originalProgress || 30
      }
      const updatedTasks = [...g.tasks]
      updatedTasks.splice(taskIndex + 1, 0, duplicated)
      return { ...g, tasks: updatedTasks }
    }))
    setContextMenu(null)
  }

  // Delete task
  const deleteTask = (taskId: string) => {
    setGroups(prev => prev.map(g => {
      const updatedTasks = g.tasks.filter(t => t.id !== taskId)
      if (updatedTasks.length === g.tasks.length) return g
      const totalProgress = updatedTasks.reduce((sum, t) => sum + t.progress, 0)
      const avgProgress = updatedTasks.length > 0 ? Math.round(totalProgress / updatedTasks.length) : 0
      return {
        ...g,
        tasks: updatedTasks,
        progress: avgProgress
      }
    }))
    setContextMenu(null)
  }

  // Helper colors mapping
  const getColorClasses = (colorName: string) => {
    switch (colorName) {
      case "cyan":
        return {
          bar: "bg-cyan-400 dark:bg-cyan-500 text-white border-cyan-500",
          progress: "bg-cyan-400"
        }
      case "green":
        return {
          bar: "bg-emerald-400 dark:bg-emerald-500 text-white border-emerald-500",
          progress: "bg-emerald-400"
        }
      case "orange":
        return {
          bar: "bg-amber-400 dark:bg-amber-500 text-white border-amber-500",
          progress: "bg-amber-400"
        }
      case "rose":
        return {
          bar: "bg-rose-400 dark:bg-rose-500 text-white border-rose-500",
          progress: "bg-rose-400"
        }
      case "teal":
        return {
          bar: "bg-teal-400 dark:bg-teal-500 text-white border-teal-500",
          progress: "bg-teal-400"
        }
      case "purple":
        return {
          bar: "bg-purple-400 dark:bg-purple-500 text-white border-purple-500",
          progress: "bg-purple-400"
        }
      case "pink":
        return {
          bar: "bg-pink-400 dark:bg-pink-500 text-white border-pink-500",
          progress: "bg-pink-400"
        }
      default:
        return {
          bar: "bg-zinc-400 dark:bg-zinc-500 text-white border-zinc-500",
          progress: "bg-zinc-400"
        }
    }
  }

  return (
    <div className="flex flex-1 overflow-hidden h-[calc(100vh-var(--header-height))] bg-background p-4 md:p-6 flex-col">
      
      {/* Outer Card Wrapper */}
      <div className="flex flex-1 overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-card shadow-xs w-full h-full flex-col">

        {/* Upper toolbar Header (Integrated Single Row) */}
        <div className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-zinc-200 dark:border-zinc-800 bg-card shrink-0">
          
          {/* Left tabs selector */}
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab("gantt")}
              className={`flex items-center gap-1.5 h-full rounded-none px-1 text-xs font-bold border-b-2 transition-all cursor-pointer hover:bg-transparent ${
                activeTab === "gantt"
                  ? "border-primary text-foreground hover:text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Gantt</span>
            </Button>
            <Button 
              variant="ghost"
              size="sm"
              onClick={() => setActiveTab("list")}
              className={`flex items-center gap-1.5 h-full rounded-none px-1 text-xs font-bold border-b-2 transition-all cursor-pointer hover:bg-transparent ${
                activeTab === "list"
                  ? "border-primary text-foreground hover:text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              <ListIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span>List</span>
            </Button>
          </div>

          {/* Right side options: Stacked users, filter, zoom buttons, Share, Export */}
          <div className="flex items-center gap-2">
            {/* Mock Avatars Stack */}
            <div className="flex -space-x-1.5 mr-2">
              <Avatar className="h-6 w-6 border-2 border-background">
                <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80" />
                <AvatarFallback className="text-[9px] bg-red-100 text-red-600 font-bold">1</AvatarFallback>
              </Avatar>
              <Avatar className="h-6 w-6 border-2 border-background">
                <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80" />
                <AvatarFallback className="text-[9px] bg-emerald-100 text-emerald-600 font-bold">2</AvatarFallback>
              </Avatar>
              <Avatar className="h-6 w-6 border-2 border-background">
                <AvatarImage src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80" />
                <AvatarFallback className="text-[9px] bg-blue-100 text-blue-600 font-bold">3</AvatarFallback>
              </Avatar>
              <div className="h-6 w-6 rounded-full border border-background bg-muted flex items-center justify-center text-[9px] font-bold text-muted-foreground">
                +5
              </div>
            </div>

            <Button 
              variant="outline"
              size="sm"
              className="text-xs font-semibold text-foreground/80 cursor-pointer shadow-xs"
            >
              <FilterIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Filter</span>
            </Button>

            {/* Zoom Actions */}
            <div className="flex items-center border border-border rounded-lg bg-background shadow-xs overflow-hidden h-8">
              <Button 
                variant="ghost"
                size="xs"
                onClick={zoomOut}
                className="h-full rounded-none border-r border-border px-2 text-muted-foreground cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOutIcon className="h-3.5 w-3.5" />
              </Button>
              <Button 
                variant="ghost"
                size="xs"
                onClick={zoomIn}
                className="h-full rounded-none px-2 text-muted-foreground cursor-pointer"
                title="Zoom In"
              >
                <ZoomInIcon className="h-3.5 w-3.5" />
              </Button>
            </div>

            <Button 
              variant="outline"
              size="sm"
              className="text-xs font-semibold text-foreground/80 cursor-pointer shadow-xs"
            >
              <DownloadIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Export</span>
            </Button>

            <Button 
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold rounded-lg shadow-xs hover:scale-[1.01] transition-all cursor-pointer animate-none"
            >
              <ShareIcon className="h-3.5 w-3.5" />
              <span>Share</span>
            </Button>
            
            <Button 
              variant="outline"
              size="icon-sm"
              className="text-muted-foreground cursor-pointer"
            >
              <MoreVerticalIcon className="h-3.5 w-3.5" />
            </Button>
          </div>

        </div>

        {/* Content View */}
        <div className="flex-1 overflow-hidden w-full h-full relative">
          {activeTab === "list" ? (
            /* List View */
            <div className="p-6 overflow-y-auto h-full space-y-4">
              <h2 className="text-base font-bold text-foreground">Pipeline Milestones</h2>
              <div className="space-y-3">
                {groups.map(group => (
                  <div key={group.id} className="border border-border rounded-xl p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-sm text-foreground">{group.title}</h3>
                      <span className="text-xs bg-muted px-2 py-0.5 rounded-full font-semibold">{group.progress}% Done</span>
                    </div>
                    <div className="space-y-2">
                      {group.tasks.map(task => (
                        <div key={task.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border border-border/50 text-xs">
                          <div className="flex items-center gap-2">
                            <input 
                              type="checkbox" 
                              checked={task.completed}
                              onChange={() => toggleTaskCompleted(group.id, task.id)}
                              className="h-3.5 w-3.5 rounded border-border"
                            />
                            <span className={`${task.completed ? "line-through text-muted-foreground" : "font-medium text-foreground"}`}>
                              {task.title}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-muted-foreground font-semibold">{task.duration} days</span>
                            <span className={`px-2 py-0.5 rounded font-bold text-[9px] uppercase ${getColorClasses(task.color).progress} text-white`}>
                              {task.progress}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* Gantt Chart Double-Pane Split View */
            <div className="flex w-full h-full overflow-hidden">
              
              {/* LEFT COLUMN: Checkbox List (width: 420px) */}
              <div className="w-[360px] md:w-[420px] border-r border-zinc-200 dark:border-zinc-800 flex flex-col h-full bg-background shrink-0 select-none">
                
                {/* Left Column Headers (Aligned Divs instead of Inline Spans) */}
                <div className="h-11 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/10 flex items-center px-4 justify-between text-[11px] font-bold text-muted-foreground shrink-0 uppercase tracking-wider">
                  <div className="w-1/2 text-left">Title</div>
                  <div className="w-1/4 text-center">Duration</div>
                  <div className="w-1/4 text-right">Status</div>
                </div>

                {/* Expandable tasks list */}
                <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/80">
                  {groups.map((group) => (
                    <div key={group.id} className="flex flex-col">
                      
                      {/* Group Header Row */}
                      <div 
                        onClick={() => toggleGroup(group.id)}
                        className="h-11 flex items-center px-4 justify-between bg-zinc-50/30 dark:bg-zinc-900/5 hover:bg-zinc-100/30 dark:hover:bg-zinc-800/5 cursor-pointer text-xs font-bold text-foreground border-b border-zinc-100 dark:border-zinc-800/30"
                      >
                        <div className="w-1/2 flex items-center gap-2">
                          {group.expanded ? (
                            <ChevronDownIcon className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
                          )}
                          <span>{group.title}</span>
                        </div>
                        <div className="w-1/4 text-center text-muted-foreground">{group.duration} days</div>
                        
                        {/* Group overall progress bar */}
                        <div className="w-1/4 flex items-center gap-2 justify-end">
                          <div className="h-1.5 w-12 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-500" style={{ width: `${group.progress}%` }} />
                          </div>
                          <span className="text-[10px] text-muted-foreground w-6 text-right">{group.progress}%</span>
                        </div>
                      </div>

                      {/* Group tasks list */}
                      {group.expanded && (
                        <div className="flex flex-col">
                          {group.tasks.map((task) => (
                            <div 
                              key={task.id}
                              className="h-12 flex items-center px-4 justify-between hover:bg-muted/20 border-b border-zinc-100/60 dark:border-zinc-800/20 text-xs text-foreground/90 font-medium"
                            >
                              <div className="w-1/2 flex items-center gap-2.5 pl-6">
                                {/* Custom checkmark circle - Standard w-5 h-5 size */}
                                <Button 
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => toggleTaskCompleted(group.id, task.id)}
                                  className={`h-5 w-5 rounded-full flex items-center justify-center border p-0 hover:bg-muted shrink-0 ${
                                    task.completed
                                      ? "bg-blue-600 border-blue-600 text-white hover:bg-blue-700 hover:text-white"
                                      : "border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 bg-background"
                                  }`}
                                >
                                  {task.completed && <CheckIcon className="h-3.5 w-3.5" />}
                                </Button>
                                <span className={`truncate ${task.completed ? "line-through text-muted-foreground" : "text-foreground/80 font-semibold"}`}>
                                  {task.title}
                                </span>
                              </div>
                              <div className="w-1/4 text-center text-muted-foreground/80 font-semibold">{task.duration} days</div>
                              
                              {/* Task progress percentage */}
                              <div className="w-1/4 flex items-center gap-2 justify-end">
                                <div className="h-1.5 w-12 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden shrink-0">
                                  <div className={`h-full ${getColorClasses(task.color).progress}`} style={{ width: `${task.progress}%` }} />
                                </div>
                                <span className="text-[10px] text-muted-foreground w-6 text-right font-semibold">{task.progress}%</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                    </div>
                  ))}
                </div>

              </div>

              {/* RIGHT COLUMN: Gantt Timeline Grid */}
              <div className="flex-1 overflow-x-auto flex flex-col h-full bg-background select-none">
                
                {/* Date Spans Timeline Header */}
                <div className="flex flex-col shrink-0 border-b border-zinc-200 dark:border-zinc-800">
                  
                  {/* Month Group Header */}
                  <div 
                    className="h-5 flex bg-zinc-50/50 dark:bg-zinc-900/10 text-[9px] font-bold text-muted-foreground/80"
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(19, ${colWidth}px)`
                    }}
                  >
                    {/* March Header (spans 7 days) */}
                    <div className="border-r border-border/80 flex items-center px-2 font-bold uppercase tracking-wider" style={{ gridColumn: "span 7" }}>
                      March 2024
                    </div>
                    {/* April Header (spans 12 days) */}
                    <div className="flex items-center px-2 font-bold uppercase tracking-wider" style={{ gridColumn: "span 12" }}>
                      April 2024
                    </div>
                  </div>

                  {/* Day labels header row (Set to h-10 to prevent overlapping) */}
                  <div 
                    className="h-10 flex text-[9px] font-bold text-muted-foreground border-t border-border/50"
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(19, ${colWidth}px)`
                    }}
                  >
                    {timelineDays.map((day, idx) => (
                      <div 
                        key={idx} 
                        className={`flex flex-col items-center justify-center border-r border-border/50 h-full py-1 ${
                          day.isCurrent ? "bg-blue-500/10" : ""
                        }`}
                      >
                        <span className={`${day.isCurrent ? "text-blue-600 dark:text-blue-400 font-extrabold" : "text-muted-foreground/90 font-medium"}`}>
                          {day.label.split(" ")[0]}
                        </span>
                        <span className={`px-1.5 rounded-sm mt-0.5 text-[8px] leading-tight ${
                          day.isCurrent 
                            ? "bg-blue-600 text-white font-bold" 
                            : "text-foreground/80 font-semibold"
                        }`}>
                          {day.label.split(" ")[1]}
                        </span>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Timeline Grid Content */}
                <div 
                  className="flex-1 overflow-y-auto relative bg-grid-timeline"
                  style={{
                    minWidth: `${19 * colWidth}px`
                  }}
                >
                  {/* Vertical helper grid lines using absolute backgrounds */}
                  <div 
                    className="absolute inset-y-0 pointer-events-none"
                    style={{
                      display: "grid",
                      gridTemplateColumns: `repeat(19, ${colWidth}px)`,
                      width: `${19 * colWidth}px`
                    }}
                  >
                    {timelineDays.map((_, idx) => (
                      <div key={idx} className="border-r border-zinc-100/50 dark:border-zinc-800/40 h-full" />
                    ))}
                  </div>

                  {/* Vertical active day line */}
                  <div 
                    className="absolute inset-y-0 w-0.5 bg-blue-500 pointer-events-none z-10 opacity-70"
                    style={{
                      left: `${4.5 * colWidth}px` // positioned between column index 4 and 5 (Friday 29)
                    }}
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-600 -ml-0.5" />
                  </div>

                  {/* Timeline Grid Content rows */}
                  <div className="relative z-0">
                    {groups.map((group) => (
                      <div key={group.id} className="flex flex-col">
                        
                        {/* Group Row Spacer (Height: 44px matching Left Pane) */}
                        <div className="h-11 border-b border-zinc-100 dark:border-zinc-800/30 flex items-center relative bg-zinc-50/10 dark:bg-zinc-900/5">
                          {/* Shaded background label for visual guidance */}
                          <div className="absolute left-4 bg-muted/80 dark:bg-muted/30 px-2 py-0.5 rounded-md text-[9px] font-bold text-muted-foreground/90 border border-border/40">
                            {group.title} Phase
                          </div>
                        </div>

                        {/* Group tasks timelines */}
                        {group.expanded && (
                          <div className="flex flex-col">
                            {group.tasks.map((task) => (
                              <div 
                                key={task.id}
                                className="h-12 border-b border-zinc-100/60 dark:border-zinc-800/20 flex items-center relative py-1.5"
                              >
                                {/* Horizontal Timeline Bar (Solid Rich Colors with White Bold Text) */}
                                <div
                                  onClick={(e) => handleBarClick(e, task.id)}
                                  className={`absolute h-8.5 rounded-lg border transition-all hover:brightness-95 hover:scale-[1.005] cursor-pointer flex items-center px-2.5 shadow-sm overflow-hidden select-none ${
                                    getColorClasses(task.color).bar
                                  }`}
                                  style={{
                                    left: `${(task.gridStart - 1) * colWidth + 4}px`,
                                    width: `${(task.gridEnd - task.gridStart) * colWidth - 8}px`,
                                    zIndex: 5
                                  }}
                                >
                                  <div className="flex items-center gap-2.5 w-full">
                                    {/* Avatar inside bar */}
                                    <Avatar className="h-5.5 w-5.5 border border-white/40 shrink-0">
                                      <AvatarImage src={task.avatar} />
                                      <AvatarFallback className="text-[8px] font-extrabold bg-white/20 text-white">AV</AvatarFallback>
                                    </Avatar>
                                    
                                    {/* Title text */}
                                    <span className="text-[10px] font-bold truncate tracking-tight text-white select-none">
                                      {task.title}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>
          )}
        </div>

        {/* Dynamic Context Menu Popover */}
        {contextMenu && (
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="absolute z-50 w-52 bg-background border border-border shadow-md rounded-xl p-2.5 text-xs flex flex-col gap-2 font-sans select-none animate-in fade-in zoom-in-95 duration-100"
            style={{
              left: `${contextMenu.x}px`,
              top: `${contextMenu.y}px`
            }}
          >
            {/* Color picker row */}
            <div className="flex items-center justify-between gap-1 border-b border-border/50 pb-2">
              {colorOptions.map((c) => (
                <Button
                  key={c.name}
                  variant="ghost"
                  size="icon"
                  onClick={() => changeTaskColor(contextMenu.taskId, c.name)}
                  className={`h-5 w-5 p-0 rounded-full border cursor-pointer hover:scale-110 active:scale-90 transition-all hover:opacity-90 ${c.class}`}
                  title={c.name}
                />
              ))}
            </div>

            {/* Dropdown Options */}
            <div className="space-y-0.5 font-medium text-foreground/80 flex flex-col">
              <Button 
                variant="ghost" 
                size="xs" 
                className="w-full justify-start gap-2 px-2 py-1 text-left cursor-pointer transition-colors font-medium text-foreground/80 hover:bg-muted"
              >
                <PencilIcon className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Edit task</span>
              </Button>
              
              <Button 
                variant="ghost" 
                size="xs" 
                className="w-full justify-between items-center px-2 py-1 hover:bg-muted cursor-pointer transition-colors font-medium text-foreground/80"
              >
                <div className="flex items-center gap-2">
                  <HistoryIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Reschedule</span>
                </div>
                <ChevronRightIcon className="h-3 w-3 text-muted-foreground" />
              </Button>
              
              <Button 
                variant="ghost" 
                size="xs" 
                onClick={() => duplicateTask(contextMenu.taskId)}
                className="w-full justify-between items-center px-2 py-1 hover:bg-muted cursor-pointer transition-colors font-medium text-foreground/80"
              >
                <div className="flex items-center gap-2">
                  <CopyIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Duplicate</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">⌘D</span>
              </Button>
              
              <Button 
                variant="ghost" 
                size="xs" 
                className="w-full justify-between items-center px-2 py-1 hover:bg-muted cursor-pointer transition-colors font-medium text-foreground/80"
              >
                <div className="flex items-center gap-2">
                  <LinkIcon className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>Copy Link</span>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">⌘C</span>
              </Button>
              
              <div className="border-t border-border/40 my-1" />

              <Button 
                variant="ghost" 
                size="xs" 
                onClick={() => deleteTask(contextMenu.taskId)}
                className="w-full justify-between items-center px-2 py-1 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 hover:text-red-650 cursor-pointer transition-colors font-semibold"
              >
                <div className="flex items-center gap-2">
                  <Trash2Icon className="h-3.5 w-3.5 text-red-500" />
                  <span>Delete</span>
                </div>
                <span className="text-[10px] text-red-400 font-mono">⌫</span>
              </Button>
            </div>
          </div>
        )}

      </div>

    </div>
  )
}
