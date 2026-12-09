"use client"

import * as React from "react"
import Link from "next/link"
import {
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  ClipboardList,
  FolderKanban,
  Layers,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
} from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { AnimatedList } from "@/components/ui/animated-list"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { ThemeToggle } from "@/components/theme-toggle"

type NavSection = "overview" | "projects" | "approvals" | "analytics"
type TaskStatus = "全部" | "进行中" | "待验收" | "已完成"
type Priority = "高" | "中" | "低"

interface ProjectTask {
  id: string
  code: string
  title: string
  module: string
  owner: string
  status: Exclude<TaskStatus, "全部">
  priority: Priority
  progress: number
  due: string
}

interface ApprovalItem {
  id: string
  applicant: string
  role: string
  title: string
  detail: string
  time: string
  state: "待审批" | "已通过" | "已驳回"
}

const DELIVERY_CHART_DATA = [
  { month: "7月", completed: 24, planned: 28 },
  { month: "8月", completed: 31, planned: 32 },
  { month: "9月", completed: 28, planned: 30 },
  { month: "10月", completed: 38, planned: 36 },
  { month: "11月", completed: 42, planned: 40 },
  { month: "12月", completed: 47, planned: 45 },
]

const DELIVERY_CHART_CONFIG = {
  completed: {
    label: "实际交付",
    color: "#EA5B18",
  },
  planned: {
    label: "计划目标",
    color: "#A8A29E",
  },
} satisfies ChartConfig

const INITIAL_TASKS: ProjectTask[] = [
  {
    id: "t-1",
    code: "PRJ-104",
    title: "企业官网首页与品牌视觉升级",
    module: "品牌门户",
    owner: "林工",
    status: "进行中",
    priority: "高",
    progress: 78,
    due: "12月12日",
  },
  {
    id: "t-2",
    code: "PRJ-108",
    title: "客户 CRM 审批流与表单重构",
    module: "内部系统",
    owner: "张敏",
    status: "待验收",
    priority: "高",
    progress: 92,
    due: "12月10日",
  },
  {
    id: "t-3",
    code: "PRJ-112",
    title: "采购结算台账导出与对账模块",
    module: "财务中心",
    owner: "陈晨",
    status: "进行中",
    priority: "中",
    progress: 55,
    due: "12月18日",
  },
  {
    id: "t-4",
    code: "PRJ-115",
    title: "移动端消息提醒与抽屉交互规范",
    module: "移动应用",
    owner: "王磊",
    status: "已完成",
    priority: "中",
    progress: 100,
    due: "12月05日",
  },
  {
    id: "t-5",
    code: "PRJ-119",
    title: "白橙黑企业组件库 63 个组件验收",
    module: "设计系统",
    owner: "林工",
    status: "已完成",
    priority: "低",
    progress: 100,
    due: "12月07日",
  },
]

const OFFICIAL_NOTICES = [
  {
    id: "n-1",
    title: "YuanQee UI 企业组件库 v4.2 正式上线",
    summary: "已预置 63 个白橙黑标准组件，支持深浅色模式与业务侧 CSS 变量覆写。",
    time: "4天前",
  },
  {
    id: "n-2",
    title: "设计规范走查指南已更新",
    summary: "新增卡片微渐变描边、外大内小层叠圆角以及抽屉三层结构等核心规范。",
    time: "4天前",
  },
  {
    id: "n-3",
    title: "组件画廊交互预览全面升级",
    summary: "全部 62 个组件均支持弹窗实时交互预览与一键复制 import 引入语句。",
    time: "12天前",
  },
  {
    id: "n-4",
    title: "审批流与数据图表模块完成验收",
    summary: "任务趋势图与审批中心已接入统一色调规范，可直接用于生产项目。",
    time: "14天前",
  },
  {
    id: "n-5",
    title: "模板仓库轻量化交付说明",
    summary: "打包分发前清理 node_modules 与 .next 缓存，压缩体积仅约 765 KB。",
    time: "28天前",
  },
]

const INITIAL_APPROVALS: ApprovalItem[] = [
  {
    id: "ap-1",
    applicant: "张敏",
    role: "产品经理",
    title: "申请上线 CRM 审批流 v2.3",
    detail: "已完成白橙黑规范走查，等待负责人最终确认发布。",
    time: "10 分钟前",
    state: "待审批",
  },
  {
    id: "ap-2",
    applicant: "陈晨",
    role: "后端开发",
    title: "新增财务对账导出权限申请",
    detail: "涉及月度结算报表导出接口，仅限财务主管可见。",
    time: "35 分钟前",
    state: "待审批",
  },
]

export default function HomePage() {
  const [activeNav, setActiveNav] = React.useState<NavSection>("overview")
  const [tasks, setTasks] = React.useState<ProjectTask[]>(INITIAL_TASKS)
  const [approvals, setApprovals] =
    React.useState<ApprovalItem[]>(INITIAL_APPROVALS)

  const [statusFilter, setStatusFilter] = React.useState<TaskStatus>("全部")
  const [priorityFilter, setPriorityFilter] = React.useState<"全部" | Priority>(
    "全部"
  )
  const [searchQuery, setSearchQuery] = React.useState("")
  const [commandOpen, setCommandOpen] = React.useState(false)

  // 新建任务抽屉表单状态
  const [sheetOpen, setSheetOpen] = React.useState(false)
  const [newTitle, setNewTitle] = React.useState("")
  const [newModule, setNewModule] = React.useState("内部系统")
  const [newOwner, setNewOwner] = React.useState("林工")
  const [newPriority, setNewPriority] = React.useState<Priority>("高")
  const [newDesc, setNewDesc] = React.useState("")
  const [notifyTeam, setNotifyTeam] = React.useState(true)

  // 轻量 AI 助手对话状态
  const [chatInput, setChatInput] = React.useState("")
  const [chatMessages, setChatMessages] = React.useState<
    Array<{ id: string; sender: string; text: string }>
  >([
    {
      id: "m-1",
      sender: "工作台助手",
      text: "本周共有 2 项待验收/待审批事项，建议优先处理「客户 CRM 审批流与表单重构」。",
    },
  ])

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setCommandOpen((open) => !open)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  const filteredTasks = tasks.filter((item) => {
    const matchStatus =
      statusFilter === "全部" || item.status === statusFilter
    const matchPriority =
      priorityFilter === "全部" || item.priority === priorityFilter
    const q = searchQuery.trim().toLowerCase()
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.owner.toLowerCase().includes(q) ||
      item.module.toLowerCase().includes(q)
    return matchStatus && matchPriority && matchSearch
  })

  const pendingApprovalsCount = approvals.filter(
    (a) => a.state === "待审批"
  ).length
  const completedCount = tasks.filter((t) => t.status === "已完成").length
  const inProgressCount = tasks.filter((t) => t.status === "进行中").length

  function handleCreateTask(e: React.FormEvent) {
    e.preventDefault()
    if (!newTitle.trim()) return

    const created: ProjectTask = {
      id: `t-${Date.now()}`,
      code: `PRJ-${120 + tasks.length}`,
      title: newTitle.trim(),
      module: newModule,
      owner: newOwner,
      status: "进行中",
      priority: newPriority,
      progress: 15,
      due: "12月22日",
    }
    setTasks((prev) => [created, ...prev])
    setNewTitle("")
    setNewDesc("")
    setSheetOpen(false)
  }

  function handleMarkComplete(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, status: "已完成", progress: 100 } : t
      )
    )
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function handleApproval(id: string, nextState: "已通过" | "已驳回") {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, state: nextState } : a))
    )
  }

  function handleSendChat(e: React.FormEvent) {
    e.preventDefault()
    if (!chatInput.trim()) return
    const userText = chatInput.trim()
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: "林工", text: userText },
      {
        id: `a-${Date.now() + 1}`,
        sender: "工作台助手",
        text: `已收到「${userText}」—— 当前有 ${inProgressCount} 个进行中项目、${pendingApprovalsCount} 条待审批事项。`,
      },
    ])
    setChatInput("")
  }

  const navItems: Array<{
    id: NavSection
    label: string
    icon: React.ReactNode
    badge?: number
  }> = [
    {
      id: "overview",
      label: "工作台总览",
      icon: <LayoutDashboard className="size-4" />,
    },
    {
      id: "projects",
      label: "项目与任务",
      icon: <FolderKanban className="size-4" />,
      badge: tasks.length,
    },
    {
      id: "approvals",
      label: "审批中心",
      icon: <ClipboardList className="size-4" />,
      badge: pendingApprovalsCount,
    },
    {
      id: "analytics",
      label: "交付数据",
      icon: <BarChart3 className="size-4" />,
    },
  ]

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* 左侧固定导航栏（桌面端显示） */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border/80 bg-card lg:flex">
        <div className="flex items-center gap-3 border-b border-border/70 px-5 py-4">
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-(--shadow-primary)">
            <Sparkles className="size-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold tracking-tight">
              YuanQee 企业台
            </span>
            <span className="text-[11px] text-muted-foreground">
              白橙黑标准工作台
            </span>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1 p-3">
          <div className="px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground">
            业务功能
          </div>
          {navItems.map((item) => {
            const active = activeNav === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveNav(item.id)}
                className={`flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-(--duration-fast) ${
                  active
                    ? "bg-primary text-primary-foreground shadow-(--shadow-primary)"
                    : "text-foreground/80 hover:bg-accent hover:text-primary"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] leading-none font-semibold ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-accent text-primary"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            )
          })}

          <Separator className="my-3" />

          <div className="px-2.5 py-1.5 text-[11px] font-medium text-muted-foreground">
            研发资产
          </div>
          <Link
            href="/components"
            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-accent hover:text-primary"
          >
            <span className="flex items-center gap-2.5">
              <Layers className="size-4 text-primary" />
              <span>组件库画廊</span>
            </span>
            <Badge variant="secondary" className="text-[11px]">
              63
            </Badge>
          </Link>
        </nav>

        <div className="border-t border-border/70 p-4">
          <div className="flex items-start gap-3">
            <Avatar className="size-9">
              <AvatarFallback className="bg-accent font-semibold text-primary">
                林
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-medium">林工</span>
              <span className="truncate text-xs text-muted-foreground">
                前端架构负责人
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* 右侧主区域 */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* 顶部操作栏 */}
        <header className="sticky top-0 z-20 border-b border-border/80 bg-card/95">
          <div className="flex items-center justify-between gap-4 px-6 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground lg:hidden">
                <Sparkles className="size-4" />
              </div>
              <div>
                <h1 className="text-base font-semibold tracking-tight">
                  {navItems.find((n) => n.id === activeNav)?.label}
                </h1>
                <p className="hidden text-xs text-muted-foreground sm:block">
                  统一白橙黑设计系统 · 实时协作与任务交付中心
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setCommandOpen(true)}
                className="hidden w-56 justify-between text-xs text-muted-foreground md:flex"
              >
                <span className="flex items-center gap-2">
                  <Search className="size-3.5 text-primary" />
                  <span>快捷搜索项目...</span>
                </span>
                <span className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px]">
                  Ctrl K
                </span>
              </Button>

              {/* 消息中心侧边抽屉 */}
              <Sheet>
                <SheetTrigger
                  render={
                    <Button variant="secondary" size="icon-sm" className="relative">
                      <Bell className="size-4" />
                      {pendingApprovalsCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
                          {pendingApprovalsCount}
                        </span>
                      )}
                    </Button>
                  }
                />
                <SheetContent className="sm:max-w-[400px]">
                  <SheetHeader className="border-b-0 pb-3">
                    <SheetTitle>消息中心</SheetTitle>
                  </SheetHeader>

                  <Tabs
                    defaultValue="official"
                    className="flex min-h-0 flex-1 flex-col"
                  >
                    <div className="border-b border-border/70 px-6 pb-3">
                      <TabsList className="grid h-10 w-full grid-cols-2 rounded-xl bg-muted/70 p-1">
                        <TabsTrigger
                          value="interactive"
                          className="rounded-lg text-sm font-medium"
                        >
                          互动
                        </TabsTrigger>
                        <TabsTrigger
                          value="official"
                          className="rounded-lg text-sm font-medium"
                        >
                          官方消息
                        </TabsTrigger>
                      </TabsList>
                    </div>

                    <SheetBody className="px-4 py-3">
                      <TabsContent value="interactive" className="mt-0">
                        <AnimatedList
                          theme="light"
                          accentColor="#EA5B18"
                          radius={8}
                          gap={8}
                          width="100%"
                          maxHeight="calc(100vh - 160px)"
                          frame={false}
                          items={approvals.map((a) => ({
                            id: a.id,
                            icon: (
                              <span className="text-xs font-semibold">
                                {a.applicant.slice(0, 1)}
                              </span>
                            ),
                            title: a.title,
                            description: a.detail,
                            meta: a.time,
                          }))}
                        />
                      </TabsContent>

                      <TabsContent value="official" className="mt-0">
                        <AnimatedList
                          theme="light"
                          accentColor="#EA5B18"
                          radius={8}
                          gap={8}
                          width="100%"
                          maxHeight="calc(100vh - 160px)"
                          frame={false}
                          items={OFFICIAL_NOTICES.map((notice) => ({
                            id: notice.id,
                            icon: <Sparkles className="size-4" />,
                            title: notice.title,
                            description: notice.summary,
                            meta: notice.time,
                          }))}
                        />
                      </TabsContent>
                    </SheetBody>
                  </Tabs>
                </SheetContent>
              </Sheet>

              <ThemeToggle />

              <Link href="/components" className="lg:hidden">
                <Button variant="secondary" size="sm">
                  组件库 (63)
                </Button>
              </Link>

              {/* 新建任务抽屉 */}
              <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                <SheetTrigger
                  render={
                    <Button size="sm">
                      <Plus className="size-4" />
                      新建任务
                    </Button>
                  }
                />
                <SheetContent>
                  <form
                    onSubmit={handleCreateTask}
                    className="flex h-full flex-col"
                  >
                    <SheetHeader>
                      <SheetTitle>创建项目任务</SheetTitle>
                      <SheetDescription>
                        填写任务基本信息，提交后将自动同步至项目列表
                      </SheetDescription>
                    </SheetHeader>
                    <SheetBody className="flex flex-col gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="sheet-title">
                          <span className="text-primary">*</span> 任务名称
                        </Label>
                        <Input
                          id="sheet-title"
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="例如：优化结算页面按钮状态"
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex flex-col gap-1.5">
                          <Label>所属模块</Label>
                          <Select
                            value={newModule}
                            onValueChange={(v) => setNewModule(String(v))}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value="品牌门户">品牌门户</SelectItem>
                                <SelectItem value="内部系统">内部系统</SelectItem>
                                <SelectItem value="财务中心">财务中心</SelectItem>
                                <SelectItem value="设计系统">设计系统</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="flex flex-col gap-1.5">
                          <Label>负责人</Label>
                          <Select
                            value={newOwner}
                            onValueChange={(v) => setNewOwner(String(v))}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value="林工">林工</SelectItem>
                                <SelectItem value="张敏">张敏</SelectItem>
                                <SelectItem value="陈晨">陈晨</SelectItem>
                                <SelectItem value="王磊">王磊</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label>优先级</Label>
                        <Select
                          value={newPriority}
                          onValueChange={(v) => setNewPriority(v as Priority)}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="高">高优先级</SelectItem>
                              <SelectItem value="中">中优先级</SelectItem>
                              <SelectItem value="低">低优先级</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="sheet-desc">补充说明</Label>
                        <Textarea
                          id="sheet-desc"
                          value={newDesc}
                          onChange={(e) => setNewDesc(e.target.value)}
                          placeholder="输入验收标准或关联链接..."
                          className="min-h-20"
                        />
                      </div>

                      <div className="flex items-center justify-between rounded-xl border border-border/80 bg-white px-4 py-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="text-sm font-medium">
                            创建后通知团队成员
                          </span>
                          <span className="text-xs text-muted-foreground">
                            自动发送消息提醒给对应负责人
                          </span>
                        </div>
                        <Switch
                          checked={notifyTeam}
                          onCheckedChange={setNotifyTeam}
                        />
                      </div>
                    </SheetBody>
                    <SheetFooter>
                      <SheetClose
                        render={
                          <Button
                            type="button"
                            variant="secondary"
                            className="min-w-22"
                          >
                            取消
                          </Button>
                        }
                      />
                      <Button type="submit" className="min-w-24">
                        确认创建
                      </Button>
                    </SheetFooter>
                  </form>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </header>

        {/* 主内容区 */}
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-6">
          {/* 1. 核心数据概览（4张规范卡片） */}
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardDescription>进行中项目</CardDescription>
                  <Badge variant="secondary">本周</Badge>
                </div>
                <CardTitle className="text-2xl font-bold tabular-nums">
                  {inProgressCount}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                较上周新增 2 项重点需求
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardDescription>已完成交付</CardDescription>
                  <Badge>
                    <TrendingUp className="size-3" />
                    +18%
                  </Badge>
                </div>
                <CardTitle className="text-2xl font-bold tabular-nums">
                  {completedCount}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                本月累计按期交付率 96.4%
              </CardContent>
            </Card>

            <Card variant="tinted">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardDescription>待处理审批</CardDescription>
                  <Badge>需关注</Badge>
                </div>
                <CardTitle className="text-2xl font-bold tabular-nums">
                  {pendingApprovalsCount}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs">
                请及时在右侧审批区确认
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardDescription>Q4 里程碑进度</CardDescription>
                  <span className="text-xs font-semibold text-primary tabular-nums">
                    82%
                  </span>
                </div>
                <CardTitle className="text-2xl font-bold tabular-nums">
                  47 / 57
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Progress value={82} />
              </CardContent>
            </Card>
          </section>

          {/* 2. 中间核心双栏工作区 */}
          <section className="grid gap-6 xl:grid-cols-[1.65fr_1fr]">
            {/* 左侧：任务台账 + 交付趋势 */}
            <div className="flex flex-col gap-6">
              {/* 项目任务明细表 */}
              <Card>
                <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <CardTitle>项目与任务明细</CardTitle>
                    <CardDescription>
                      支持状态筛选、优先级过滤与快捷操作
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative w-44">
                      <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="搜索编号、名称..."
                        className="pl-8"
                      />
                    </div>
                    <Select
                      value={statusFilter}
                      onValueChange={(v) => setStatusFilter(v as TaskStatus)}
                    >
                      <SelectTrigger className="w-28">
                        <SelectValue placeholder="状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="全部">全部状态</SelectItem>
                          <SelectItem value="进行中">进行中</SelectItem>
                          <SelectItem value="待验收">待验收</SelectItem>
                          <SelectItem value="已完成">已完成</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    <Select
                      value={priorityFilter}
                      onValueChange={(v) =>
                        setPriorityFilter(v as "全部" | Priority)
                      }
                    >
                      <SelectTrigger className="w-24">
                        <SelectValue placeholder="优先级" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value="全部">全部</SelectItem>
                          <SelectItem value="高">高</SelectItem>
                          <SelectItem value="中">中</SelectItem>
                          <SelectItem value="低">低</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>

                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>任务名称</TableHead>
                        <TableHead>模块</TableHead>
                        <TableHead>负责人</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead className="w-28">进度</TableHead>
                        <TableHead className="w-16 text-right">操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTasks.length === 0 ? (
                        <TableRow>
                          <TableCell
                            colSpan={6}
                            className="py-10 text-center text-sm text-muted-foreground"
                          >
                            没有符合条件的项目任务
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredTasks.map((task) => (
                          <TableRow key={task.id}>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-medium">
                                  {task.title}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {task.code} · 截止 {task.due}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{task.module}</Badge>
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {task.owner}
                            </TableCell>
                            <TableCell>
                              <Badge
                                variant={
                                  task.status === "进行中"
                                    ? "default"
                                    : "secondary"
                                }
                              >
                                {task.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <Progress
                                  value={task.progress}
                                  className="w-16"
                                />
                                <span className="text-xs text-muted-foreground tabular-nums">
                                  {task.progress}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <DropdownMenu>
                                <DropdownMenuTrigger
                                  render={
                                    <Button variant="ghost" size="icon-xs">
                                      <MoreHorizontal className="size-4" />
                                    </Button>
                                  }
                                />
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>任务操作</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  {task.status !== "已完成" && (
                                    <DropdownMenuItem
                                      onClick={() => handleMarkComplete(task.id)}
                                    >
                                      <Check className="size-4" />
                                      标记为已完成
                                    </DropdownMenuItem>
                                  )}
                                  <DropdownMenuItem
                                    variant="destructive"
                                    onClick={() => handleDeleteTask(task.id)}
                                  >
                                    <Trash2 className="size-4" />
                                    删除该任务
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>

              {/* 交付趋势图表 */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>近半年任务交付趋势</CardTitle>
                      <CardDescription>
                        橙色柱为实际交付数量，灰色柱为月度计划目标
                      </CardDescription>
                    </div>
                    <Badge variant="secondary">实时统计</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={DELIVERY_CHART_CONFIG}
                    className="h-56 w-full"
                  >
                    <BarChart data={DELIVERY_CHART_DATA}>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" />
                      <XAxis
                        dataKey="month"
                        tickLine={false}
                        axisLine={false}
                      />
                      <YAxis tickLine={false} axisLine={false} width={28} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar
                        dataKey="completed"
                        fill="var(--color-completed)"
                        radius={[6, 6, 0, 0]}
                      />
                      <Bar
                        dataKey="planned"
                        fill="var(--color-planned)"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>

            {/* 右侧：待办审批 + 智能协作助手 */}
            <div className="flex flex-col gap-6">
              {/* 审批中心卡片 */}
              <Card>
                <CardHeader className="border-b border-border/70 pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle>待办审批</CardTitle>
                    <Badge>{pendingApprovalsCount} 待处理</Badge>
                  </div>
                  <CardDescription>
                    快速审核团队提交的上线与权限申请
                  </CardDescription>
                </CardHeader>
                <CardContent className="divide-y divide-border/70 px-6 py-0">
                  {approvals.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 py-4 first:pt-4 last:pb-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 flex-col gap-1">
                          <span className="text-sm font-semibold text-foreground">
                            {item.title}
                          </span>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            {item.detail}
                          </p>
                        </div>
                        {item.state === "待审批" ? (
                          <span className="shrink-0 text-[11px] text-muted-foreground">
                            {item.time}
                          </span>
                        ) : (
                          <Badge
                            variant={
                              item.state === "已通过" ? "default" : "secondary"
                            }
                            className="shrink-0"
                          >
                            {item.state}
                          </Badge>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-0.5">
                        <div className="flex items-center gap-2">
                          <Avatar className="size-6">
                            <AvatarFallback className="bg-accent text-[11px] font-semibold text-primary">
                              {item.applicant.slice(0, 1)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground">
                            {item.applicant} · {item.role}
                          </span>
                        </div>

                        {item.state === "待审批" && (
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="secondary"
                              onClick={() => handleApproval(item.id, "已驳回")}
                            >
                              驳回
                            </Button>
                            <Button
                              size="sm"
                              onClick={() => handleApproval(item.id, "已通过")}
                            >
                              同意通过
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* 协作助手对话卡片 */}
              <Card className="flex flex-1 flex-col justify-between">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>智能协作助手</CardTitle>
                    <Badge variant="secondary">在线</Badge>
                  </div>
                  <CardDescription>
                    快速查询项目进度或汇总今日待办
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex max-h-60 flex-col gap-2.5 overflow-y-auto">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {msg.sender}
                      </span>
                      <Bubble className="max-w-full">
                        <BubbleContent className="text-xs leading-relaxed">
                          {msg.text}
                        </BubbleContent>
                      </Bubble>
                    </div>
                  ))}
                </CardContent>
                <CardFooter className="border-t pt-3">
                  <form
                    onSubmit={handleSendChat}
                    className="flex w-full items-center gap-2"
                  >
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder="问问助手本周进度..."
                    />
                    <Button type="submit" size="icon">
                      <Send className="size-4" />
                    </Button>
                  </form>
                </CardFooter>
              </Card>
            </div>
          </section>
        </main>
      </div>

      {/* Ctrl+K 快捷命令面板 */}
      <CommandDialog open={commandOpen} onOpenChange={setCommandOpen}>
        <CommandInput placeholder="输入任务名称或操作指令..." />
        <CommandList>
          <CommandEmpty>未找到匹配结果</CommandEmpty>
          <CommandGroup heading="快捷导航">
            <CommandItem
              onSelect={() => {
                setSheetOpen(true)
                setCommandOpen(false)
              }}
            >
              <Plus className="size-4" />
              <span>新建项目任务</span>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                window.location.href = "/components"
              }}
            >
              <Layers className="size-4" />
              <span>前往组件库画廊 (63 个组件)</span>
            </CommandItem>
          </CommandGroup>
          <CommandGroup heading="当前任务">
            {tasks.map((task) => (
              <CommandItem
                key={task.id}
                onSelect={() => {
                  setSearchQuery(task.title)
                  setCommandOpen(false)
                }}
              >
                <CheckCircle2 className="size-4" />
                <span>
                  {task.code} · {task.title}
                </span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}
