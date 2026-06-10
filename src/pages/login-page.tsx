import { useState, useEffect } from "react"
import { 
  TrendingUpIcon, 
  CalendarIcon,
  LockIcon,
  MailIcon
} from "lucide-react"
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

type LoginPageProps = {
  onEnter: () => void
}

const BAR_DATA = [
  { name: "Jan", value: 34 },
  { name: "Feb", value: 55 },
  { name: "Mar", value: 41 },
  { name: "Apr", value: 78 },
  { name: "May", value: 56 },
  { name: "Jun", value: 89 },
]

const LINE_DATA = [
  { name: "Jan", value: 40 },
  { name: "Feb", value: 65 },
  { name: "Mar", value: 58 },
  { name: "Apr", value: 89 },
  { name: "May", value: 72 },
  { name: "Jun", value: 110 },
]

const PIE_DATA = [
  { name: "Acme Product", value: 50, color: "#6366f1" },
  { name: "Consulting", value: 30, color: "#ec4899" },
  { name: "Sponsorships", value: 20, color: "#10b981" },
]

export function LoginPage({ onEnter }: LoginPageProps) {
  const [activeSlide, setActiveSlide] = useState(0)

  // Auto-scroll the charts vertically every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="flex min-h-screen bg-background text-foreground overflow-hidden">
      
      {/* Left side: Login Form (5/12 width on large screens) */}
      <div className="flex-1 lg:flex-[5] flex flex-col justify-between p-6 sm:p-10 md:p-14 lg:p-16 xl:p-20 relative z-10">
        
        {/* Logo Header */}
        <div className="flex items-center gap-1.5 pb-8 lg:pb-0">
          <span className="text-xl font-bold tracking-tight font-sans">adon</span>
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 animate-pulse" />
        </div>

        {/* Form Main Area */}
        <div className="max-w-md w-full mx-auto space-y-8 my-auto">
          
          <div className="space-y-2.5">
            <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
            <p className="text-sm text-muted-foreground font-semibold">
              Please, enter your details to sign in
            </p>
          </div>

          {/* Form Credentials */}
          <form
            className="flex flex-col gap-5"
            onSubmit={(event) => {
              event.preventDefault()
              onEnter()
            }}
          >
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-bold text-foreground/80">
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <MailIcon className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground/60" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  className="h-10 text-xs pl-10"
                  defaultValue="m@example.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-xs font-bold text-foreground/80">
                Password <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <LockIcon className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground/60" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  className="h-10 text-xs pl-10"
                  defaultValue="password"
                  required
                />
              </div>
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-2">
                <Checkbox id="remember" className="rounded-[4px] border-border" />
                <Label htmlFor="remember" className="text-xs font-semibold text-foreground/80 cursor-pointer select-none">
                  Remember me
                </Label>
              </div>
              <a href="#" className="text-xs font-bold text-indigo-600 hover:text-indigo-755 transition-colors hover:underline">
                Forgot Password?
              </a>
            </div>

            <Button type="submit" className="w-full h-10 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs rounded-lg mt-3 shadow-xs active:scale-98 transition-all cursor-pointer">
              Login
            </Button>
          </form>

        </div>

        {/* Footer sign up */}
        <div className="text-center text-xs text-muted-foreground font-semibold pt-8 lg:pt-0">
          Don't have an account?{" "}
          <a href="#" className="font-bold text-indigo-600 hover:underline hover:text-indigo-700">
            Sign up
          </a>
        </div>

      </div>

      {/* Right side: Shadcn Styled Charts Carousel (7/12 width, visible on large screens) */}
      <div className="hidden lg:flex lg:flex-[7] p-4 items-center justify-center relative">
        
        {/* Premium Muted Slate framed box (Removes solid black background) */}
        <div className="w-full h-full rounded-[2.5rem] bg-zinc-50/50 dark:bg-zinc-950/20 border border-zinc-200 dark:border-zinc-800/80 flex flex-col items-center justify-center p-12 relative overflow-hidden shadow-2xl">
          
          {/* Ambient Glowing Orbs */}
          <div className="absolute top-1/4 left-1/4 h-80 w-80 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

          {/* Scrolling Slides Container (Styled vertically) */}
          <div className="relative w-full max-w-sm h-[280px] flex items-center justify-center overflow-hidden">
            
            {/* Slide 1: Bar Chart Card (+84.32%) - Styled like Shadcn Chart */}
            {activeSlide === 0 && (
              <Card className="absolute inset-0 bg-background border border-zinc-200 dark:border-zinc-800/80 shadow-md rounded-2xl p-5 flex flex-col justify-between animate-in fade-in slide-in-from-top-16 duration-700">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Performance</span>
                    <Badge variant="outline" className="text-[9px] gap-1 px-1.5 py-0.5 text-muted-foreground font-semibold border-zinc-200 dark:border-zinc-800">
                      <CalendarIcon className="h-2.5 w-2.5" />
                      Last 6 months
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <h2 className="text-2xl font-black text-foreground font-sans tracking-tight">+84.32%</h2>
                    <span className="flex items-center text-[9px] text-emerald-500 font-bold">
                      <TrendingUpIcon className="h-2.5 w-2.5 mr-0.5" />
                      +12.4%
                    </span>
                  </div>
                </div>

                <div className="flex-1 w-full h-36 pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BAR_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-zinc-200/50 dark:stroke-zinc-800/40" />
                      <XAxis 
                        dataKey="name" 
                        tickLine={false} 
                        axisLine={false} 
                        className="text-[10px] font-semibold text-muted-foreground"
                      />
                      <YAxis 
                        tickLine={false} 
                        axisLine={false} 
                        className="text-[10px] font-semibold text-muted-foreground"
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "rgba(24, 24, 27, 0.9)", borderColor: "#27272a" }}
                        labelClassName="text-white text-xs font-bold"
                        itemStyle={{ color: "#818cf8", fontSize: "11px" }}
                      />
                      <Bar 
                        dataKey="value" 
                        fill="#6366f1"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            )}

            {/* Slide 2: Line Chart Card (Revenue Growth) - Styled like Shadcn Chart */}
            {activeSlide === 1 && (
              <Card className="absolute inset-0 bg-background border border-zinc-200 dark:border-zinc-800/80 shadow-md rounded-2xl p-5 flex flex-col justify-between animate-in fade-in slide-in-from-top-16 duration-700">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider">Revenue</span>
                    <Badge variant="outline" className="text-[9px] gap-1 px-1.5 py-0.5 text-muted-foreground font-semibold border-zinc-200 dark:border-zinc-800">
                      <CalendarIcon className="h-2.5 w-2.5" />
                      Monthly view
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-1.5 mt-1">
                    <h2 className="text-2xl font-black text-foreground font-sans tracking-tight">$12,450</h2>
                    <span className="flex items-center text-[9px] text-emerald-500 font-bold">
                      <TrendingUpIcon className="h-2.5 w-2.5 mr-0.5" />
                      +8.2%
                    </span>
                  </div>
                </div>

                <div className="flex-1 w-full h-36 pt-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={LINE_DATA} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-zinc-200/50 dark:stroke-zinc-800/40" />
                      <XAxis 
                        dataKey="name" 
                        tickLine={false} 
                        axisLine={false} 
                        className="text-[10px] font-semibold text-muted-foreground"
                      />
                      <YAxis 
                        tickLine={false} 
                        axisLine={false} 
                        className="text-[10px] font-semibold text-muted-foreground"
                      />
                      <Tooltip 
                        contentStyle={{ backgroundColor: "rgba(24, 24, 27, 0.9)", borderColor: "#27272a" }}
                        labelClassName="text-white text-xs font-bold"
                        itemStyle={{ color: "#ec4899", fontSize: "11px" }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#ec4899" 
                        strokeWidth={2} 
                        dot={false}
                        activeDot={{ r: 4 }} 
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </Card>
            )}

            {/* Slide 3: Pie/Radial Allocation Card - Styled like Shadcn Chart */}
            {activeSlide === 2 && (
              <Card className="absolute inset-0 bg-background border border-zinc-200 dark:border-zinc-800/80 shadow-md rounded-2xl p-5 flex flex-col justify-between animate-in fade-in slide-in-from-top-16 duration-700">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-foreground">Project Revenue</h3>
                    <p className="text-[10px] text-muted-foreground font-medium">Breakdown by segment</p>
                  </div>
                  <Badge variant="outline" className="text-[9px] gap-1 px-1.5 py-0.5 text-muted-foreground font-semibold border-zinc-200 dark:border-zinc-800">
                    <CalendarIcon className="h-2.5 w-2.5" />
                    Q2 Distribution
                  </Badge>
                </div>

                <div className="flex-1 flex items-center justify-between pt-2">
                  <div className="w-[110px] h-[110px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PIE_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={30}
                          outerRadius={45}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {PIE_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  
                  {/* Legend list */}
                  <div className="space-y-1.5 flex-1 pl-6">
                    {PIE_DATA.map((entry, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs font-semibold">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                          <span className="text-muted-foreground/80">{entry.name}</span>
                        </div>
                        <span className="text-foreground">{entry.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            )}

          </div>

          {/* Carousel dots indicators */}
          <div className="flex items-center gap-2 mt-8 relative z-10">
            {[0, 1, 2].map((idx) => (
              <button
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === idx 
                    ? "w-6 bg-foreground shadow-xs" 
                    : "w-2.5 bg-foreground/30 hover:bg-foreground/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>

    </div>
  )
}
