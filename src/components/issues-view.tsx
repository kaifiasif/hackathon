import { useState } from "react"
import { 
  PlusIcon, 
  CalendarIcon, 
  ClockIcon, 
  XIcon
} from "lucide-react"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ProjectMember {
  name: string
  avatar?: string
  fallback: string
}

interface ProjectCard {
  id: string
  title: string
  category: string
  date: string
  progress: number
  colorTheme: "orange" | "blue" | "pink" | "green" | "red"
  timeLeft: string
  members: ProjectMember[]
}

const MOCK_AVATARS = [
  { name: "Alice", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80", fallback: "AL" },
  { name: "Bob", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80", fallback: "BB" },
  { name: "Charlie", avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80", fallback: "CH" },
  { name: "Dan", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80", fallback: "DN" },
]

const INITIAL_PROJECTS: ProjectCard[] = [
  {
    id: "proj-1",
    title: "Mobile App",
    category: "Prototyping",
    date: "May 01, 2021",
    progress: 78,
    colorTheme: "orange",
    timeLeft: "1 week left",
    members: [
      { name: "Alice", avatar: MOCK_AVATARS[0].avatar, fallback: "AL" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" },
      { name: "Charlie", fallback: "CN" }
    ]
  },
  {
    id: "proj-2",
    title: "Design Learn Management System",
    category: "UI/UX Design",
    date: "June 04, 2021",
    progress: 32,
    colorTheme: "blue",
    timeLeft: "2 week left",
    members: [
      { name: "Charlie", fallback: "CN" },
      { name: "Dan", avatar: MOCK_AVATARS[3].avatar, fallback: "DN" }
    ]
  },
  {
    id: "proj-3",
    title: "Chat Mobile App",
    category: "Prototyping",
    date: "Oct 27, 2021",
    progress: 64,
    colorTheme: "pink",
    timeLeft: "6 week left",
    members: [
      { name: "Alice", avatar: MOCK_AVATARS[0].avatar, fallback: "AL" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" },
      { name: "Charlie", avatar: MOCK_AVATARS[2].avatar, fallback: "CH" },
      { name: "Dan", avatar: MOCK_AVATARS[3].avatar, fallback: "DN" }
    ]
  },
  {
    id: "proj-4",
    title: "Store Dashboard",
    category: "UI/UX Design",
    date: "Sep 16, 2021",
    progress: 45,
    colorTheme: "green",
    timeLeft: "3 week left",
    members: [
      { name: "Alice", avatar: MOCK_AVATARS[0].avatar, fallback: "AL" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" },
      { name: "Charlie", fallback: "CN" }
    ]
  },
  {
    id: "proj-5",
    title: "NFT Marketplace App",
    category: "Prototyping",
    date: "Jan 03, 2021",
    progress: 69,
    colorTheme: "red",
    timeLeft: "4 week left",
    members: [
      { name: "Dan", avatar: MOCK_AVATARS[3].avatar, fallback: "DN" }
    ]
  },
  {
    id: "proj-6",
    title: "Mobile App",
    category: "Prototyping",
    date: "May 09, 2021",
    progress: 56,
    colorTheme: "blue",
    timeLeft: "2 week left",
    members: [
      { name: "Alice", avatar: MOCK_AVATARS[0].avatar, fallback: "AL" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" },
      { name: "Charlie", fallback: "CN" }
    ]
  },
  {
    id: "proj-7",
    title: "LMS App Design",
    category: "UI/UX Design",
    date: "Jan 03, 2021",
    progress: 78,
    colorTheme: "orange",
    timeLeft: "2 week left",
    members: [
      { name: "Charlie", fallback: "CN" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" }
    ]
  },
  {
    id: "proj-8",
    title: "Design Learn Management System",
    category: "UI/UX Design",
    date: "June 04, 2021",
    progress: 25,
    colorTheme: "blue",
    timeLeft: "1 week left",
    members: [
      { name: "Alice", avatar: MOCK_AVATARS[0].avatar, fallback: "AL" },
      { name: "Bob", avatar: MOCK_AVATARS[1].avatar, fallback: "BB" },
      { name: "Charlie", fallback: "CN" }
    ]
  }
]

const THEME_CLASSES = {
  orange: {
    track: "bg-orange-500",
    badge: "bg-orange-500 text-white hover:bg-orange-600 border-transparent"
  },
  blue: {
    track: "bg-blue-500",
    badge: "bg-blue-500 text-white hover:bg-blue-600 border-transparent"
  },
  pink: {
    track: "bg-pink-500",
    badge: "bg-pink-500 text-white hover:bg-pink-600 border-transparent"
  },
  green: {
    track: "bg-emerald-500",
    badge: "bg-emerald-500 text-white hover:bg-emerald-600 border-transparent"
  },
  red: {
    track: "bg-red-500",
    badge: "bg-red-500 text-white hover:bg-red-600 border-transparent"
  }
}

export function IssuesView() {
  const [projects, setProjects] = useState<ProjectCard[]>(INITIAL_PROJECTS)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Form states
  const [newTitle, setNewTitle] = useState("")
  const [newCategory, setNewCategory] = useState("Prototyping")
  const [newProgress, setNewProgress] = useState(50)
  const [newTheme, setNewTheme] = useState<"orange" | "blue" | "pink" | "green" | "red">("blue")
  const [newWeeks, setNewWeeks] = useState(2)
  const [selectedMembers, setSelectedMembers] = useState<string[]>(["Alice"])

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) return

    const selectedMembList: ProjectMember[] = MOCK_AVATARS.filter(
      (m) => selectedMembers.includes(m.name)
    ).map((m) => ({
      name: m.name,
      avatar: m.avatar,
      fallback: m.fallback
    }))

    if (selectedMembList.length === 0) {
      selectedMembList.push({ name: "Charlie", fallback: "CN" })
    }

    const today = new Date()
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: '2-digit', year: 'numeric' }
    const formattedDate = today.toLocaleDateString('en-US', options)

    const newProj: ProjectCard = {
      id: `proj-${Date.now()}`,
      title: newTitle,
      category: newCategory,
      date: formattedDate,
      progress: newProgress,
      colorTheme: newTheme,
      timeLeft: `${newWeeks} ${newWeeks === 1 ? 'week' : 'weeks'} left`,
      members: selectedMembList
    }

    setProjects([newProj, ...projects])
    setIsModalOpen(false)

    // Reset Form
    setNewTitle("")
    setNewCategory("Prototyping")
    setNewProgress(50)
    setNewTheme("blue")
    setNewWeeks(2)
    setSelectedMembers(["Alice"])
  }

  const toggleMemberSelection = (memberName: string) => {
    setSelectedMembers((prev) =>
      prev.includes(memberName)
        ? prev.filter((name) => name !== memberName)
        : [...prev, memberName]
    )
  }

  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 overflow-y-auto bg-background relative min-h-full">
      
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2 relative z-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-sans">Projects</h1>
          <p className="text-xs text-muted-foreground mt-0.5">List of your ongoing projects</p>
        </div>
        <Button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-foreground text-background hover:bg-foreground/90 font-medium text-xs rounded-lg transition-all duration-200 shadow-xs hover:scale-[1.01] active:scale-95 cursor-pointer"
        >
          <PlusIcon className="h-3.5 w-3.5" />
          <span>New Project</span>
        </Button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {projects.map((proj) => {
          const theme = THEME_CLASSES[proj.colorTheme] || THEME_CLASSES.blue
          return (
            <Card 
              key={proj.id} 
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <CardHeader className="space-y-1 pb-3">
                <div className="space-y-0.5">
                  <CardTitle className="text-[15px] font-bold text-foreground line-clamp-1 leading-snug">
                    {proj.title}
                  </CardTitle>
                  <CardDescription className="text-xs font-semibold text-muted-foreground/80">
                    {proj.category}
                  </CardDescription>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground/70 font-semibold pt-1">
                  <CalendarIcon className="h-3 w-3" />
                  <span>{proj.date}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-1">
                {/* Progress bar info */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-muted-foreground/85">Progress</span>
                    <span className="text-foreground font-bold">{proj.progress}%</span>
                  </div>
                  {/* Progress bar track */}
                  <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800/80 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${theme.track}`} 
                      style={{ width: `${proj.progress}%` }}
                    />
                  </div>
                </div>

                {/* Footer stack */}
                <div className="flex items-center justify-between pt-2 border-t border-zinc-100/60 dark:border-zinc-800/40">
                  {/* Avatars stacked list */}
                  <div className="flex -space-x-1.5 overflow-hidden">
                    {proj.members.map((memb, idx) => (
                      <Avatar 
                        key={idx} 
                        className="h-6.5 w-6.5 border-2 border-background ring-1 ring-black/5"
                      >
                        {memb.avatar && <AvatarImage src={memb.avatar} alt={memb.name} />}
                        <AvatarFallback className="text-[9px] bg-zinc-100 dark:bg-zinc-800 font-bold text-foreground/80">
                          {memb.fallback}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>

                  {/* Weeks left badge */}
                  <Badge 
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full select-none capitalize ${theme.badge}`}
                  >
                    <ClockIcon className="h-2.5 w-2.5 mr-0.5 inline-block" />
                    <span>{proj.timeLeft}</span>
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Creation Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-fade-in">
          
          <Card className="w-full max-w-md bg-background border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-xl overflow-hidden relative animate-scale-up">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100 dark:border-zinc-800">
              <h2 className="text-base font-bold text-foreground">Create New Project</h2>
              <Button 
                variant="ghost" 
                size="icon-xs" 
                onClick={() => setIsModalOpen(false)}
                className="rounded-full text-muted-foreground hover:text-foreground"
              >
                <XIcon className="h-4 w-4" />
              </Button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleCreateProject} className="p-6 space-y-4">
              
              <div className="space-y-1.5">
                <Label htmlFor="title" className="text-xs font-semibold text-foreground/90">Project Title</Label>
                <Input
                  id="title"
                  type="text"
                  placeholder="e.g. Android App Upgrade"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="h-9 text-xs"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="category" className="text-xs font-semibold text-foreground/90">Category</Label>
                  <select
                    id="category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-background px-3 py-1.5 text-xs shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring text-foreground/80 font-medium"
                  >
                    <option value="Prototyping">Prototyping</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Development">Development</option>
                    <option value="Research">Research</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="weeks" className="text-xs font-semibold text-foreground/90">Time Left</Label>
                  <select
                    id="weeks"
                    value={newWeeks}
                    onChange={(e) => setNewWeeks(Number(e.target.value))}
                    className="flex h-9 w-full rounded-md border border-zinc-200 dark:border-zinc-700 bg-background px-3 py-1.5 text-xs shadow-xs transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-ring text-foreground/80 font-medium"
                  >
                    <option value={1}>1 week left</option>
                    <option value={2}>2 weeks left</option>
                    <option value={3}>3 weeks left</option>
                    <option value={4}>4 weeks left</option>
                    <option value={6}>6 weeks left</option>
                    <option value={8}>8 weeks left</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <Label className="text-foreground/90">Progress</Label>
                  <span className="text-foreground font-bold">{newProgress}%</span>
                </div>
                <Input
                  type="range"
                  min="0"
                  max="100"
                  value={newProgress}
                  onChange={(e) => setNewProgress(Number(e.target.value))}
                  className="w-full accent-blue-500 h-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg cursor-pointer"
                />
              </div>

              {/* Theme Selector */}
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold text-foreground/90">Color Theme</Label>
                <div className="flex items-center gap-2.5 pt-1">
                  {(["orange", "blue", "pink", "green", "red"] as const).map((theme) => {
                    const isActive = newTheme === theme
                    const colorClass = 
                      theme === "orange" ? "bg-orange-500" :
                      theme === "blue" ? "bg-blue-500" :
                      theme === "pink" ? "bg-pink-500" :
                      theme === "green" ? "bg-emerald-500" : "bg-red-500"
                    
                    return (
                      <Button
                        key={theme}
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => setNewTheme(theme)}
                        className={`h-6 w-6 p-0 rounded-full border cursor-pointer hover:scale-105 transition-all ${colorClass} ${
                          isActive ? "ring-2 ring-offset-2 ring-ring dark:ring-offset-background" : "opacity-80"
                        }`}
                        title={theme}
                      />
                    )
                  })}
                </div>
              </div>

              {/* Members Assigner */}
              <div className="space-y-1.5 pt-1">
                <Label className="text-xs font-semibold text-foreground/90">Assign Team Members</Label>
                <div className="flex items-center gap-3 pt-1">
                  {MOCK_AVATARS.map((m) => {
                    const isSelected = selectedMembers.includes(m.name)
                    return (
                      <div 
                        key={m.name} 
                        onClick={() => toggleMemberSelection(m.name)}
                        className={`group relative flex items-center justify-center h-8 w-8 rounded-full border-2 cursor-pointer transition-all ${
                          isSelected 
                            ? "border-blue-500 scale-105" 
                            : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                        title={m.name}
                      >
                        <Avatar className="h-full w-full">
                          <AvatarImage src={m.avatar} alt={m.name} />
                          <AvatarFallback className="text-[10px] font-bold">{m.fallback}</AvatarFallback>
                        </Avatar>
                        {isSelected && (
                          <span className="absolute -right-1.5 -bottom-1.5 h-4 w-4 bg-blue-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold shadow-xs">
                            ✓
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-2 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <Button 
                  type="button"
                  variant="outline" 
                  size="sm"
                  onClick={() => setIsModalOpen(false)}
                  className="text-xs font-semibold"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold rounded-lg"
                >
                  Create
                </Button>
              </div>

            </form>

          </Card>

        </div>
      )}

    </div>
  )
}
