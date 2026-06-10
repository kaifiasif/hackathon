import { 
  UploadIcon, 
  FileTextIcon, 
  ImageIcon, 
  VideoIcon, 
  FileIcon, 
  MoreVerticalIcon, 
  ChevronRightIcon, 
  CalendarIcon, 
  StarIcon, 
  FolderIcon, 
  ArrowRightIcon, 
  MoreHorizontalIcon, 
  FileSpreadsheetIcon
} from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

const categoryCards = [
  {
    title: "Documents",
    icon: <FileTextIcon className="h-5 w-5 text-blue-500" />,
    value: "1390",
    used: "2.1 GB used",
    percent: 35,
    barColor: "bg-blue-500"
  },
  {
    title: "Images",
    icon: <ImageIcon className="h-5 w-5 text-emerald-500" />,
    value: "5678",
    used: "3.8 GB used",
    percent: 62,
    barColor: "bg-emerald-500"
  },
  {
    title: "Videos",
    icon: <VideoIcon className="h-5 w-5 text-red-500" />,
    value: "901",
    used: "7.5 GB used",
    percent: 89,
    barColor: "bg-red-500"
  },
  {
    title: "Others",
    icon: <FileIcon className="h-5 w-5 text-amber-500" />,
    value: "234",
    used: "1.2 GB used",
    percent: 28,
    barColor: "bg-amber-500"
  }
]

const folderCards = [
  {
    title: "Documents",
    items: "120 items",
    updated: "Last update: 10 days ago",
    starred: true
  },
  {
    title: "Images",
    items: "250 items",
    updated: "Last update: 2 days ago",
    starred: false
  },
  {
    title: "Downloads",
    items: "80 items",
    updated: "Last update: Yesterday",
    starred: false
  }
]

const recentFiles = [
  {
    name: "project-proposal.docx",
    icon: <FileTextIcon className="h-4 w-4 text-blue-500 shrink-0" />,
    size: "2.38 MB",
    date: "Apr 15, 2025"
  },
  {
    name: "company-logo.png",
    icon: <ImageIcon className="h-4 w-4 text-emerald-500 shrink-0" />,
    size: "1.14 MB",
    date: "Apr 14, 2025"
  },
  {
    name: "presentation.pptx",
    icon: <FileTextIcon className="h-4 w-4 text-orange-500 shrink-0" />,
    size: "5.34 MB",
    date: "Apr 13, 2025"
  },
  {
    name: "budget.xlsx",
    icon: <FileSpreadsheetIcon className="h-4 w-4 text-emerald-500 shrink-0" />,
    size: "957.03 KB",
    date: "Mar 12, 2025"
  },
  {
    name: "product-video.mp4",
    icon: <VideoIcon className="h-4 w-4 text-red-500 shrink-0" />,
    size: "150.68 MB",
    date: "Apr 11, 2025"
  }
]

const chartData = [
  { month: "Jan", desktop: 60, mobile: 40 },
  { month: "Feb", desktop: 120, mobile: 80 },
  { month: "Mar", desktop: 90, mobile: 50 },
  { month: "Apr", desktop: 40, mobile: 30 },
  { month: "May", desktop: 80, mobile: 60 },
  { month: "Jun", desktop: 90, mobile: 45 },
  { month: "Jul", desktop: 30, mobile: 20 },
  { month: "Aug", desktop: 110, mobile: 70 },
  { month: "Sep", desktop: 70, mobile: 50 },
  { month: "Oct", desktop: 130, mobile: 80 },
  { month: "Nov", desktop: 90, mobile: 60 },
  { month: "Dec", desktop: 120, mobile: 75 }
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--foreground)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--muted-foreground)",
  },
} satisfies ChartConfig

export function FileManagerView() {
  return (
    <div className="flex-1 p-4 md:p-6 lg:p-8 space-y-6 overflow-y-auto bg-background">
      
      {/* Page Header */}
      <div className="flex items-center justify-between pb-2">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground font-sans">File Manager</h1>
        </div>
        <Button size="sm" className="gap-2 bg-foreground text-background hover:bg-foreground/90 font-medium rounded-lg shadow-xs hover:scale-[1.01] active:scale-95 transition-all">
          <UploadIcon className="h-3.5 w-3.5" />
          <span>Upload</span>
        </Button>
      </div>

      {/* Row 1: 4 Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categoryCards.map((card) => (
          <Card key={card.title} className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <span className="text-sm font-semibold text-foreground/80">{card.title}</span>
              {card.icon}
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-3xl font-bold tracking-tight text-foreground">
                {card.value}
              </div>
              <div className="space-y-2">
                {/* Progress bar track */}
                <div className="h-1.5 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${card.barColor}`} 
                    style={{ width: `${card.percent}%` }}
                  />
                </div>
                {/* Label text */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{card.used}</span>
                  <span>{card.percent}%</span>
                </div>
              </div>
              
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex items-center justify-end">
                <Button variant="link" size="xs" className="h-auto p-0 font-semibold text-foreground/80 hover:text-foreground hover:no-underline">
                  <span>View more</span>
                  <ArrowRightIcon className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Row 2: Folder Cards & Storage Space */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Column 1-3: Folder grid */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {folderCards.map((folder) => (
            <Card key={folder.title} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col justify-between">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-2">
                  <FolderIcon className="h-5 w-5 text-amber-500 fill-amber-500/10 shrink-0" />
                  <span className="text-sm font-semibold text-foreground/90">{folder.title}</span>
                </div>
                <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:text-foreground">
                  <MoreVerticalIcon className="h-4 w-4" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4 pt-2">
                {/* Folder details block */}
                <div className="bg-zinc-100/50 dark:bg-zinc-800/20 py-2.5 px-4 rounded-xl text-center text-sm font-bold text-foreground/85 border border-zinc-200/20">
                  {folder.items}
                </div>
                {/* Footer and Stars */}
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{folder.updated}</span>
                  {folder.starred ? (
                    <StarIcon className="h-4 w-4 text-amber-500 fill-amber-500" />
                  ) : (
                    <StarIcon className="h-4 w-4 text-muted-foreground/40" />
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Column 4: Storage Space Used */}
        <Card className="rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-1">
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-bold text-foreground">Storage Space Used</CardTitle>
              <CardDescription className="text-[11px] text-muted-foreground">See your remaining file storage</CardDescription>
            </div>
            <Button variant="outline" size="icon-sm" className="rounded-full text-muted-foreground hover:text-foreground">
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 pt-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-foreground">{`1.8 GB used`}</span>
              <span className="text-muted-foreground">{`3 GB total`}</span>
            </div>
            {/* Progress track */}
            <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-foreground dark:bg-zinc-100 rounded-full" 
                style={{ width: "60%" }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Row 3: Stacked Bar Chart & Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Monthly File Transfer Chart (colspan 5) */}
        <Card className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <div className="space-y-0.5">
              <CardTitle className="text-base font-bold text-foreground">Monthly File Transfer</CardTitle>
              <CardDescription className="text-xs text-muted-foreground">Last 28 days</CardDescription>
            </div>
            {/* Calendar pill */}
            <Button variant="outline" size="sm" className="text-[11px] font-semibold text-foreground/80">
              <CalendarIcon className="h-3.5 w-3.5 text-muted-foreground" />
              <span>14 May 2026 - 10 Jun 2026</span>
            </Button>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col justify-between pt-2">
            <ChartContainer config={chartConfig} className="aspect-auto h-[220px] w-full">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-zinc-100 dark:stroke-zinc-800/80" />
                <XAxis 
                  dataKey="month" 
                  tickLine={false} 
                  axisLine={false} 
                  tickMargin={6} 
                  className="text-[10px] font-medium text-muted-foreground"
                />
                <ChartTooltip content={<ChartTooltipContent indicator="dashed" />} />
                <Bar 
                  dataKey="desktop" 
                  stackId="a" 
                  fill="var(--color-desktop)" 
                  radius={[0, 0, 0, 0]} 
                />
                <Bar 
                  dataKey="mobile" 
                  stackId="a" 
                  fill="var(--color-mobile)" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ChartContainer>

            {/* Custom chart legend */}
            <div className="flex justify-center items-center gap-6 text-[11px] font-semibold pt-4">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-foreground" />
                <span className="text-muted-foreground">Desktop</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded bg-muted-foreground" />
                <span className="text-muted-foreground">Mobile</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recently Uploaded Files Table (colspan 7) */}
        <Card className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xs">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
            <CardTitle className="text-base font-bold text-foreground">Recently Uploaded Files</CardTitle>
            <Button variant="link" size="sm" className="h-auto p-0 font-semibold text-foreground/80 hover:text-foreground hover:no-underline">
              <span>View All</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="pt-2">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent border-zinc-100 dark:border-zinc-800">
                  <TableHead className="text-[11px] font-bold text-muted-foreground">Name</TableHead>
                  <TableHead className="text-[11px] font-bold text-muted-foreground">Size</TableHead>
                  <TableHead className="text-[11px] font-bold text-muted-foreground">Upload Date</TableHead>
                  <TableHead className="text-right text-[11px] font-bold text-muted-foreground">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentFiles.map((file) => (
                  <TableRow key={file.name} className="hover:bg-muted/30 border-zinc-100 dark:border-zinc-800">
                    <TableCell className="py-2.5 font-medium text-xs">
                      <div className="flex items-center gap-2.5 truncate max-w-[200px] sm:max-w-none">
                        {file.icon}
                        <span className="truncate text-foreground/90">{file.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-2.5 text-xs text-muted-foreground font-medium">{file.size}</TableCell>
                    <TableCell className="py-2.5 text-xs text-muted-foreground font-medium">{file.date}</TableCell>
                    <TableCell className="py-2.5 text-right">
                      <Button variant="ghost" size="icon-sm" className="rounded-full text-muted-foreground hover:text-foreground">
                        <MoreHorizontalIcon className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>

    </div>
  )
}
