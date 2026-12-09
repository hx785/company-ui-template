"use client"

import * as React from "react"
import {
  AlertCircle,
  Bold,
  Bot,
  Calendar as CalendarIcon,
  Check,
  ChevronRight,
  Copy,
  FileText,
  FolderOpen,
  Home,
  Italic,
  LayoutDashboard,
  Mail,
  MoreHorizontal,
  Music,
  Plus,
  Search,
  Settings,
  Sparkles,
  Terminal,
  Trash2,
  Underline,
  User,
} from "lucide-react"
import { Bar, BarChart, XAxis } from "recharts"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AnimatedList } from "@/components/ui/animated-list"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment"
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { ButtonGroup } from "@/components/ui/button-group"
import { Calendar } from "@/components/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { CardNav } from "@/components/ui/card-nav"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Checkbox } from "@/components/ui/checkbox"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/components/ui/context-menu"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Dock } from "@/components/ui/dock"
import { Step, Stepper } from "@/components/ui/stepper"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Input } from "@/components/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"
import { Kbd } from "@/components/ui/kbd"
import { Label } from "@/components/ui/label"
import { PillNav } from "@/components/ui/pill-nav"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
} from "@/components/ui/menubar"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { ScrollArea } from "@/components/ui/scroll-area"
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
import { Skeleton } from "@/components/ui/skeleton"
import { ConnectedFilmstrip } from "@/components/ui/connected-filmstrip"
import { BorderBeamDemo } from "@/components/ui/border-beam"
import { MotionCarousel } from "@/components/ui/motion-carousel"
import {
  ParticleLoading,
  type ParticleLoadingHandle,
} from "@/components/ui/particle-loading"
import { PriceTicker } from "@/components/ui/price-ticker"
import { ThoughtLine } from "@/components/ui/thought-line"
import {
  ThinkingOrb,
  ThinkingOrbPill,
  type OrbState,
} from "@/components/ui/thinking-orb"
import { PulseHeart } from "@/components/ui/pulse-heart"
import { WakeSlider } from "@/components/ui/wake-slider"
import { Spinner } from "@/components/ui/spinner"
import { SquishSwitch } from "@/components/ui/squish-switch"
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
import { Toggle } from "@/components/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  Trace,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"

const CHART_DATA = [
  { month: "1月", value: 186 },
  { month: "2月", value: 245 },
  { month: "3月", value: 210 },
  { month: "4月", value: 298 },
]

const CHART_CONFIG = {
  value: {
    label: "活跃度",
    color: "#EA5B18",
  },
} satisfies ChartConfig

function ParticleLoadingPreview() {
  const ref = React.useRef<ParticleLoadingHandle>(null)
  const [progress, setProgress] = React.useState(38)
  const [active, setActive] = React.useState(true)

  React.useEffect(() => {
    if (!active) return
    const id = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 12 : Math.min(100, prev + 4)))
    }, 900)
    return () => clearInterval(id)
  }, [active])

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="h-[320px] w-full overflow-hidden rounded-2xl">
        <ParticleLoading
          ref={ref}
          progress={progress}
          active={active}
          label="空间模型重建中"
          tips={[
            "正在提取公司品牌 Logo 粒子轮廓",
            "构建 WebGL 三维深度场与呼吸波纹",
            "移动鼠标可与粒子表面交互扰动",
          ]}
          tipInterval={3600}
        />
      </div>
      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setProgress(12)
            setActive(true)
            ref.current?.reassemble()
          }}
        >
          重新聚合
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setActive((v) => !v)}
        >
          {active ? "暂停动效" : "继续播放"}
        </Button>
      </div>
    </div>
  )
}

export function ComponentPreview({ file }: { file: string }) {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [collapsibleOpen, setCollapsibleOpen] = React.useState(false)
  const [toastMsg, setToastMsg] = React.useState<string | null>(null)
  const [volume, setVolume] = React.useState(68)
  const [thinking, setThinking] = React.useState(true)
  const [orbState, setOrbState] = React.useState<OrbState>("working")

  switch (file) {
    case "button":
      return (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button>主按钮 (橙)</Button>
            <Button variant="secondary">次要按钮 (白)</Button>
            <Button variant="outline">线框按钮</Button>
            <Button variant="ghost">幽灵按钮</Button>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Button loading size="sm">
              加载中 (Loading)
            </Button>
            <Button disabled size="sm">
              禁用 (Disabled)
            </Button>
            <Button variant="destructive" size="sm">
              危险操作
            </Button>
          </div>
        </div>
      )

    case "pulse-heart":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PulseHeart
            count={1204}
            defaultLiked={false}
            showCount
            icon="heart"
            idleOutline
            size={36}
            corner={32}
            likedColor="#EA5B18"
            idleColor="#737370"
            pillColor="#FFFFFF"
            textColor="#141414"
            duration={560}
            dotSize={0.3}
            overshoot={1.7}
            beat={3}
            rollDuration={350}
          />
          <PulseHeart
            count={328}
            defaultLiked
            showCount
            icon="star"
            idleOutline
            size={36}
            corner={32}
            likedColor="#EA5B18"
            idleColor="#737370"
            pillColor="#FFFFFF"
            textColor="#141414"
          />
          <PulseHeart
            count={86}
            defaultLiked={false}
            showCount
            icon="thumb"
            idleOutline
            size={36}
            corner={32}
            likedColor="#EA5B18"
            idleColor="#737370"
            pillColor="#FFFFFF"
            textColor="#141414"
          />
        </div>
      )

    case "button-group":
    case "pill-nav":
      return (
        <div className="flex w-full justify-center py-2">
          <PillNav
            logo="/brand-logo.png"
            logoAlt="YuanQee"
            items={[
              { label: "首页" },
              { label: "项目" },
              { label: "组件" },
              { label: "关于" },
            ]}
            itemStyle="plain"
            hoverEffect="fill"
            indicator="dot"
            layout="split"
            surface="glass"
            size="md"
            bounce={0.3}
            stretch={0.5}
            collapse="never"
            intro={false}
            theme="light"
          />
        </div>
      )

    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge>橙色主标签</Badge>
          <Badge variant="secondary">白色次标签</Badge>
          <Badge variant="outline">线框标签</Badge>
          <Badge variant="destructive">异常告警</Badge>
        </div>
      )

    case "card":
      return (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Card variant="default" size="sm">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>白色微渐变 + 白色描边卡片</CardTitle>
                <Badge variant="secondary">默认</Badge>
              </div>
              <CardDescription>外圆角 16px，内元素圆角 8px</CardDescription>
            </CardHeader>
            <CardFooter className="justify-end gap-2.5">
              <Button variant="secondary" size="sm" className="min-w-20">
                取消
              </Button>
              <Button size="sm" className="min-w-20">
                确认
              </Button>
            </CardFooter>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Card variant="tinted" size="sm">
              <CardHeader>
                <CardTitle className="text-sm">彩色底无阴影</CardTitle>
                <CardDescription className="text-xs">
                  同色系深橙褐文字
                </CardDescription>
              </CardHeader>
            </Card>
            <Card variant="notched" size="sm">
              <CardHeader>
                <CardTitle className="text-sm">异形切角卡片</CardTitle>
                <CardDescription className="text-xs">
                  瓷片区个性视觉 →
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      )

    case "separator":
      return (
        <div className="w-full max-w-xs space-y-2 text-xs">
          <div className="font-medium">企业视觉规范</div>
          <Separator />
          <div className="flex h-4 items-center gap-3 text-muted-foreground">
            <span>底色 #F1F2EE</span>
            <Separator orientation="vertical" />
            <span>主色 #EA5B18</span>
            <Separator orientation="vertical" />
            <span>次色 #FFFFFF</span>
          </div>
        </div>
      )

    case "aspect-ratio":
      return (
        <div className="w-full max-w-xs">
          <AspectRatio
            ratio={16 / 9}
            className="flex items-center justify-center rounded-lg border bg-card text-xs font-medium text-muted-foreground"
          >
            16 : 9 固定宽高比媒体容器
          </AspectRatio>
        </div>
      )

    case "resizable":
      return (
        <ResizablePanelGroup
          orientation="horizontal"
          className="h-28 w-full max-w-sm rounded-lg border bg-card"
        >
          <ResizablePanel defaultSize={40} className="flex items-center justify-center text-xs">
            左侧栏
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={60} className="flex items-center justify-center text-xs text-muted-foreground">
            拖动中间手柄调整宽度
          </ResizablePanel>
        </ResizablePanelGroup>
      )

    case "scroll-area":
      return (
        <AnimatedList
          animation="pop"
          theme="light"
          accentColor="#EA5B18"
          width={360}
          maxHeight={240}
          radius={8}
          gap={8}
          stagger={0.05}
          fadeSize={44}
          frame
          showGradients
          displayScrollbar
          selectOnHover
          enableArrowNavigation
        />
      )

    case "sidebar":
      return (
        <div className="flex w-full max-w-sm overflow-hidden rounded-lg border bg-card">
          <div className="flex w-36 flex-col gap-1 border-r bg-muted/30 p-2 text-xs">
            <div className="px-2 py-1 font-semibold text-foreground">工作台</div>
            <div className="flex items-center gap-2 rounded-md bg-primary px-2 py-1.5 text-primary-foreground">
              <LayoutDashboard className="size-3.5" />
              <span>总览</span>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted">
              <FolderOpen className="size-3.5" />
              <span>资产库</span>
            </div>
            <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-muted-foreground hover:bg-muted">
              <Settings className="size-3.5" />
              <span>系统设置</span>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center p-4 text-xs text-muted-foreground">
            右侧主内容区
          </div>
        </div>
      )

    case "direction":
      return (
        <div className="flex w-full max-w-xs flex-col gap-2 text-xs">
          <div className="rounded-lg border bg-card px-3 py-2 text-left">
            LTR 左对齐文本方向（默认中文/英文）
          </div>
          <div dir="rtl" className="rounded-lg border bg-card px-3 py-2 text-right">
            RTL 右对齐方向示例
          </div>
        </div>
      )

    case "toggle":
      return (
        <div className="flex items-center gap-2">
          <Toggle aria-label="加粗" defaultPressed>
            <Bold className="size-4" />
          </Toggle>
          <Toggle aria-label="斜体" variant="outline">
            <Italic className="size-4" />
          </Toggle>
          <Toggle aria-label="下划线" variant="outline">
            <Underline className="size-4" />
          </Toggle>
        </div>
      )

    case "input":
      return (
        <div className="flex w-full max-w-xs flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="p-input">企业邮箱（默认 / 聚焦）</Label>
            <Input id="p-input" placeholder="name@company.com" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="p-input-err">错误状态 (Error)</Label>
            <Input
              id="p-input-err"
              aria-invalid="true"
              defaultValue="invalid-email"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="p-input-dis">禁用状态 (Disabled)</Label>
            <Input
              id="p-input-dis"
              disabled
              defaultValue="只读禁用内容"
            />
          </div>
        </div>
      )

    case "input-group":
      return (
        <InputGroup className="w-full max-w-xs bg-card">
          <InputGroupAddon>
            <InputGroupText>
              <Search className="size-4" />
            </InputGroupText>
          </InputGroupAddon>
          <InputGroupInput placeholder="搜索组件或关键词..." />
          <InputGroupAddon align="inline-end">
            <InputGroupText>⌘K</InputGroupText>
          </InputGroupAddon>
        </InputGroup>
      )

    case "input-otp":
      return (
        <InputOTP maxLength={6} defaultValue="202688">
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      )

    case "textarea":
      return (
        <div className="flex w-full max-w-xs flex-col gap-2">
          <Label htmlFor="p-textarea">项目备注</Label>
          <Textarea id="p-textarea" placeholder="请输入详细描述..." />
        </div>
      )

    case "select":
      return (
        <Select defaultValue="opt1">
          <SelectTrigger className="w-48 bg-card">
            <SelectValue placeholder="请选择状态" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="opt1">默认推荐</SelectItem>
              <SelectItem value="opt2">按时间排序</SelectItem>
              <SelectItem value="opt3">按优先级排序</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      )

    case "native-select":
      return (
        <NativeSelect className="w-48" defaultValue="cn">
          <NativeSelectOption value="cn">中国大陆 (+86)</NativeSelectOption>
          <NativeSelectOption value="hk">中国香港 (+852)</NativeSelectOption>
          <NativeSelectOption value="us">美国 (+1)</NativeSelectOption>
        </NativeSelect>
      )

    case "combobox":
      return (
        <Command className="w-full max-w-xs rounded-lg border bg-card">
          <CommandInput placeholder="输入关键字检索..." />
          <CommandList>
            <CommandEmpty>无匹配项</CommandEmpty>
            <CommandGroup heading="可选框架">
              <CommandItem>Next.js 16</CommandItem>
              <CommandItem>React 19</CommandItem>
              <CommandItem>Tailwind CSS v4</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )

    case "checkbox":
      return (
        <div className="flex items-center gap-2">
          <Checkbox id="p-cb" defaultChecked />
          <Label htmlFor="p-cb">已阅读并同意企业服务条款</Label>
        </div>
      )

    case "radio-group":
      return (
        <RadioGroup defaultValue="r1" className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <RadioGroupItem value="r1" id="r1" />
            <Label htmlFor="r1">标准版部署</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="r2" id="r2" />
            <Label htmlFor="r2">企业私有化部署</Label>
          </div>
        </RadioGroup>
      )

    case "switch":
      return (
        <div className="flex items-center justify-center">
          <SquishSwitch
            defaultChecked
            label="启用实时消息提醒"
            trackColor="rgba(20, 20, 20, 0.16)"
            trackOnColor="#EA5B18"
            thumbColor="#FFFFFF"
            thumbOnColor="#FFFFFF"
            width={76}
            height={38}
            radius={19}
            speed={50}
            stretch={36}
            hoverScale={1.035}
            colorDuration={320}
          />
        </div>
      )

    case "slider":
      return (
        <div className="w-full max-w-xs space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>音量调节</span>
            <span className="tabular-nums">{volume}%</span>
          </div>
          <WakeSlider
            value={volume}
            onChange={setVolume}
            min={0}
            max={100}
            step={1}
            bars={32}
            height={56}
            restHeight={12}
            gap={4}
            fillColor="#EA5B18"
            trackColor="#FFFFFF"
            sensitivity={1}
            reach={6}
            skew={0.6}
            glide={0.3}
            smoothing={100}
            ariaLabel="音量调节"
          />
        </div>
      )

    case "calendar":
      return (
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-lg border bg-card"
        />
      )

    case "field":
      return (
        <FieldGroup className="w-full max-w-xs">
          <Field>
            <FieldLabel htmlFor="p-field">管理员账号</FieldLabel>
            <Input id="p-field" placeholder="admin@company.com" />
            <FieldDescription>用于登录企业后台管理面板</FieldDescription>
          </Field>
        </FieldGroup>
      )

    case "label":
      return (
        <div className="flex items-center gap-2">
          <Checkbox id="p-label-cb" />
          <Label htmlFor="p-label-cb">点击标签文字也能选中复选框</Label>
        </div>
      )

    case "tabs":
      return (
        <Tabs defaultValue="t1" className="w-full max-w-xs">
          <TabsList>
            <TabsTrigger value="t1">概览</TabsTrigger>
            <TabsTrigger value="t2">配置</TabsTrigger>
            <TabsTrigger value="t3">日志</TabsTrigger>
          </TabsList>
          <TabsContent value="t1" className="rounded-lg border bg-card p-3 text-xs">
            「概览」面板内容
          </TabsContent>
          <TabsContent value="t2" className="rounded-lg border bg-card p-3 text-xs">
            「配置」面板内容
          </TabsContent>
          <TabsContent value="t3" className="rounded-lg border bg-card p-3 text-xs">
            「日志」面板内容
          </TabsContent>
        </Tabs>
      )

    case "breadcrumb":
      return (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">
                <Home className="size-3.5" />
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">组件库</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      )

    case "card-nav":
      return (
        <div className="w-full pb-28">
          <CardNav
            logo={
              <span className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
                <span className="inline-flex size-5 items-center justify-center rounded-md bg-primary text-[11px] text-white">
                  Y
                </span>
                YuanQee
              </span>
            }
            cta={{ label: "立即开始", href: "#" }}
            theme="light"
            surface="glass"
            cardEffect="rise"
            cardHeight={128}
            maxWidth={400}
            intro={false}
          />
        </div>
      )

    case "dock":
      return (
        <div className="relative h-52 w-full rounded-xl bg-white">
          <Dock
            items={[
              {
                icon: <Home className="size-5" />,
                label: "主页",
                active: true,
                menu: [
                  { label: "新建窗口" },
                  { separator: true },
                  {
                    label: "选项",
                    items: [
                      { label: "开机自启", checked: true },
                      { label: "在目录中显示" },
                    ],
                  },
                  { separator: true },
                  { label: "退出" },
                ],
              },
              {
                icon: <Search className="size-5" />,
                label: "搜索",
              },
              {
                icon: <Mail className="size-5" />,
                label: "邮件",
                badge: 3,
              },
              {
                icon: <Music className="size-5" />,
                label: "音乐",
                active: true,
              },
              {
                icon: <Settings className="size-5" />,
                label: "设置",
              },
              { separator: true },
              {
                icon: <Trash2 className="size-5" />,
                label: "回收站",
              },
            ]}
            baseItemSize={44}
            magnification={64}
            panelHeight={60}
            accentColor="#EA5B18"
            badgeColor="#ef4444"
            position="bottom"
            distance={72}
            gap={12}
            roundness={0.45}
            bounce
            autoHide={false}
            tiles
            showLabels
            showIndicators
            showBadges
            theme="light"
          />
        </div>
      )

    case "stepper":
      return (
        <div className="flex w-full justify-center py-2">
          <Stepper
            initialStep={1}
            indicator="numbers"
            orientation="horizontal"
            transition="slide"
            width={390}
            radius={16}
            frame
            linear={false}
            disableStepIndicators={false}
            showFooter
            backButtonText="上一步"
            nextButtonText="下一步"
            completeButtonText="完成"
            theme="light"
            accentColor="#EA5B18"
            completedContent={
              <div className="space-y-1 py-2 text-center">
                <h3 className="text-sm font-semibold text-foreground">初始化完成</h3>
                <p className="text-xs text-muted-foreground">工作区已就绪，点击下方按钮可随时重置引导。</p>
              </div>
            }
          >
            <Step title="欢迎">
              <h3>欢迎加入</h3>
              <p>只需几个简单步骤，即可完成您的工作区初始化设置。</p>
            </Step>
            <Step title="方案">
              <h3>选择服务方案</h3>
              <p>您可以随时在控制台切换或升级当前版本。</p>
            </Step>
            <Step title="资料">
              <h3>我们该如何称呼您？</h3>
              <div className="mt-2">
                <Input placeholder="请输入您的姓名" />
              </div>
            </Step>
            <Step title="确认">
              <h3>一切准备就绪</h3>
              <p>点击完成即可正式开启您的企业级工作台。</p>
            </Step>
          </Stepper>
        </div>
      )

    case "navigation-menu":
      return (
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>产品中心</NavigationMenuTrigger>
              <NavigationMenuContent className="w-48 p-3 text-xs">
                <NavigationMenuLink href="#">企业工作台</NavigationMenuLink>
                <NavigationMenuLink href="#">智能体平台</NavigationMenuLink>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink className="px-3 py-1.5 text-sm font-medium" href="#">
                文档
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      )

    case "menubar":
      return (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>文件</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>新建页面</MenubarItem>
              <MenubarItem>导出模板</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>编辑</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>撤销</MenubarItem>
              <MenubarItem>重做</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      )

    case "dropdown-menu":
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="secondary" size="sm">
                更多操作
                <MoreHorizontal className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent className="w-40">
            <DropdownMenuLabel>账号操作</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>个人资料</DropdownMenuItem>
            <DropdownMenuItem>权限设置</DropdownMenuItem>
            <DropdownMenuItem>退出登录</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )

    case "context-menu":
      return (
        <ContextMenu>
          <ContextMenuTrigger className="flex h-24 w-full max-w-xs items-center justify-center rounded-lg border border-dashed bg-card text-xs text-muted-foreground">
            在此区域点击鼠标右键试试
          </ContextMenuTrigger>
          <ContextMenuContent className="w-36">
            <ContextMenuItem>复制组件</ContextMenuItem>
            <ContextMenuItem>查看源码</ContextMenuItem>
            <ContextMenuItem>重命名</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      )

    case "pagination":
      return (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>
                2
              </PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )

    case "command":
      return (
        <Command className="w-full max-w-xs rounded-lg border bg-card">
          <CommandInput placeholder="输入命令或搜索..." />
          <CommandList>
            <CommandEmpty>未找到命令</CommandEmpty>
            <CommandGroup heading="快捷指令">
              <CommandItem>
                <CalendarIcon className="size-4" />
                <span>打开日程表</span>
              </CommandItem>
              <CommandItem>
                <Settings className="size-4" />
                <span>系统配置</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      )

    case "dialog":
      return (
        <Dialog>
          <DialogTrigger render={<Button size="sm">打开示例弹窗</Button>} />
          <DialogContent className="max-w-xs sm:max-w-xs">
            <DialogHeader className="items-center text-center">
              <div className="mb-1 flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <Sparkles className="size-6" />
              </div>
              <DialogTitle>预约成功</DialogTitle>
              <DialogDescription>
                开播前 30 分钟将向您发送提醒，请按时查看哦～
              </DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-white/90 px-3 py-2 text-xs">
                <Check className="size-3.5 shrink-0 text-primary" />
                <span>专属顾问 1 对 1 方案讲解</span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-border/70 bg-white/90 px-3 py-2 text-xs">
                <Check className="size-3.5 shrink-0 text-primary" />
                <span>免费获取完整组件规范手册</span>
              </div>
            </div>
            <DialogFooter className="grid grid-cols-2 gap-2.5 sm:grid-cols-2">
              <DialogClose
                render={
                  <Button variant="secondary" className="w-full">
                    取消
                  </Button>
                }
              />
              <DialogClose
                render={<Button className="w-full">我知道了</Button>}
              />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )

    case "alert-dialog":
      return (
        <AlertDialog>
          <AlertDialogTrigger
            render={
              <Button variant="secondary" size="sm">
                删除测试数据
              </Button>
            }
          />
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>确认删除该记录？</AlertDialogTitle>
              <AlertDialogDescription>
                此操作不可撤销，删除后数据将无法恢复。
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <AlertDialogAction>确认删除</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )

    case "sheet":
      return (
        <Sheet>
          <SheetTrigger render={<Button variant="secondary">打开侧边抽屉</Button>} />
          <SheetContent>
            <SheetHeader>
              <SheetTitle>创建新任务</SheetTitle>
              <SheetDescription>
                填写任务相关信息，设置任务执行计划
              </SheetDescription>
            </SheetHeader>
            <SheetBody className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label htmlFor="sheet-task-title">
                  <span className="text-primary">*</span> 任务标题
                </Label>
                <Input id="sheet-task-title" placeholder="请填写任务标题" />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label htmlFor="sheet-task-desc">任务描述</Label>
                <Textarea
                  id="sheet-task-desc"
                  placeholder="请输入任务详细描述"
                  className="min-h-20"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>
                  <span className="text-primary">*</span> 优先级
                </Label>
                <Select defaultValue="high">
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="请选择优先级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="high">高优先级 · 紧急处理</SelectItem>
                      <SelectItem value="medium">中优先级 · 常规排期</SelectItem>
                      <SelectItem value="low">低优先级 · 后续优化</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-2 pt-1">
                <div className="flex items-center justify-between rounded-xl border border-border/80 bg-white px-4 py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">自动保存草稿</span>
                    <span className="text-xs text-muted-foreground">
                      每 30 秒同步至本地缓存
                    </span>
                  </div>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-border/80 bg-white px-4 py-3">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">仅对本部门可见</span>
                    <span className="text-xs text-muted-foreground">
                      开启后仅部门成员可查阅
                    </span>
                  </div>
                  <Switch />
                </div>
              </div>
            </SheetBody>
            <SheetFooter>
              <SheetClose
                render={
                  <Button variant="secondary" className="min-w-22">
                    取消
                  </Button>
                }
              />
              <SheetClose
                render={<Button className="min-w-24">创建任务</Button>}
              />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      )

    case "drawer":
      return (
        <Drawer>
          <DrawerTrigger render={<Button variant="secondary">打开底部抽屉</Button>} />
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>快捷操作面板</DrawerTitle>
              <DrawerDescription>
                支持手势下滑关闭，桌面端自动居中保持舒适阅读宽度。
              </DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-col gap-2.5 px-6 py-4">
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-white px-4 py-3 text-sm">
                <span>导出当前组件规范</span>
                <Badge variant="secondary">PDF / JSON</Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/80 bg-white px-4 py-3 text-sm">
                <span>同步最新主题配色</span>
                <Badge>已就绪</Badge>
              </div>
            </div>
            <DrawerFooter>
              <DrawerClose
                render={
                  <Button variant="secondary" className="min-w-22">
                    取消
                  </Button>
                }
              />
              <DrawerClose
                render={<Button className="min-w-24">确认完成</Button>}
              />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      )

    case "popover":
      return (
        <Popover>
          <PopoverTrigger render={<Button variant="secondary" size="sm">点击弹出气泡</Button>} />
          <PopoverContent className="w-60">
            <PopoverHeader>
              <PopoverTitle>快捷参数</PopoverTitle>
              <PopoverDescription>可在气泡内放置轻量配置项</PopoverDescription>
            </PopoverHeader>
          </PopoverContent>
        </Popover>
      )

    case "tooltip":
      return (
        <Tooltip>
          <TooltipTrigger render={<Button variant="secondary" size="sm">鼠标悬停查看提示</Button>} />
          <TooltipContent>这是 Tooltip 悬停提示内容</TooltipContent>
        </Tooltip>
      )

    case "hover-card":
      return (
        <HoverCard>
          <HoverCardTrigger render={<Button variant="link">@CompanyUI</Button>} />
          <HoverCardContent className="w-64">
            <div className="flex items-start gap-3">
              <Avatar>
                <AvatarFallback>UI</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-0.5 text-xs">
                <div className="font-semibold">企业设计系统</div>
                <div className="text-muted-foreground">
                  顶部对齐便于多行信息延展 · 白橙黑配色
                </div>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      )

    case "alert":
      return (
        <Alert className="w-full max-w-sm">
          <AlertCircle className="size-4" />
          <AlertTitle>系统提示</AlertTitle>
          <AlertDescription>
            白橙黑配色主题已应用到所有组件。
          </AlertDescription>
        </Alert>
      )

    case "toast":
      return (
        <div className="flex flex-col items-center gap-3">
          <Button
            size="sm"
            onClick={() => setToastMsg("操作成功：配置已保存！")}
          >
            触发消息通知
          </Button>
          {toastMsg && (
            <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs shadow-sm">
              <Check className="size-3.5 text-primary" />
              <span>{toastMsg}</span>
            </div>
          )}
        </div>
      )

    case "progress":
      return (
        <div className="w-full max-w-xs space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>当前进度</span>
            <span>72%</span>
          </div>
          <Progress value={72} />
        </div>
      )

    case "spinner":
      return (
        <div className="flex items-center gap-2 text-sm">
          <Spinner />
          <span>正在加载数据...</span>
        </div>
      )

    case "particle-loading":
      return <ParticleLoadingPreview />

    case "skeleton":
      return (
        <div className="flex w-full max-w-xs items-center gap-3">
          <Skeleton className="size-10 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      )

    case "empty":
      return (
        <Empty className="w-full max-w-xs py-6">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <FileText className="size-5" />
            </EmptyMedia>
            <EmptyTitle>暂无数据</EmptyTitle>
            <EmptyDescription>当前列表还没有任何记录</EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">
              <Plus className="size-4" />
              立即创建
            </Button>
          </EmptyContent>
        </Empty>
      )

    case "table":
      return (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>项目名称</TableHead>
              <TableHead>状态</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>企业官网重构</TableCell>
              <TableCell>
                <Badge>进行中</Badge>
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>后台管理系统</TableCell>
              <TableCell>
                <Badge variant="secondary">已完成</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      )

    case "accordion":
      return (
        <Accordion className="w-full max-w-xs">
          <AccordionItem value="a1">
            <AccordionTrigger>点击展开第 1 项</AccordionTrigger>
            <AccordionContent>支持多条内容平滑折叠与展开。</AccordionContent>
          </AccordionItem>
          <AccordionItem value="a2">
            <AccordionTrigger>点击展开第 2 项</AccordionTrigger>
            <AccordionContent>白橙黑主题会自动应用到边框与文字。</AccordionContent>
          </AccordionItem>
        </Accordion>
      )

    case "collapsible":
      return (
        <Collapsible
          open={collapsibleOpen}
          onOpenChange={setCollapsibleOpen}
          className="w-full max-w-xs space-y-2"
        >
          <div className="flex items-center justify-between rounded-lg border bg-card px-3 py-2 text-xs">
            <span className="font-medium">高级筛选条件</span>
            <CollapsibleTrigger
              render={
                <Button variant="ghost" size="xs">
                  {collapsibleOpen ? "收起" : "展开"}
                  <ChevronRight className="size-3.5" />
                </Button>
              }
            />
          </div>
          <CollapsibleContent className="rounded-lg border bg-card p-3 text-xs text-muted-foreground">
            这里是折叠面板展开后的隐藏内容区。
          </CollapsibleContent>
        </Collapsible>
      )

    case "carousel":
      return (
        <div className="w-full max-w-[260px] px-8">
          <Carousel>
            <CarouselContent>
              {["第 1 页", "第 2 页", "第 3 页"].map((label) => (
                <CarouselItem key={label}>
                  <Card>
                    <CardContent className="flex h-24 items-center justify-center text-sm font-medium">
                      {label}
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      )

    case "motion-carousel":
      return (
        <div className="flex w-full justify-center py-2">
          <MotionCarousel
            items={[
              {
                title: "午后暖阳",
                description: "被窝里打盹的虎斑猫，柔和的胶片颗粒质感。",
                image: "/filmstrip/cat-quilt.jpg",
              },
              {
                title: "百叶窗影",
                description: "斜射进来的下午阳光与墙面几何光影。",
                image: "/filmstrip/window-blinds.jpg",
              },
              {
                title: "极简画框",
                description: "安静的肌理墙面与原木框海景摄影。",
                image: "/filmstrip/wall-photo.jpg",
              },
            ]}
            baseWidth={290}
            aspectRatio={1.25}
            effect="tilt"
            indicator="dots"
            frame
            arrows={false}
            loop={false}
            autoplay={false}
            theme="light"
            peek={0}
            gap={16}
            radius={12}
            draggable
            round={false}
          />
        </div>
      )

    case "connected-filmstrip":
      return (
        <div className="h-[340px] w-full">
          <ConnectedFilmstrip
            allowFullscreen
            sources={[
              { src: "/filmstrip/cat-quilt.jpg", alt: "被子里的猫" },
              { src: "/filmstrip/window-blinds.jpg", alt: "窗边百叶帘" },
              { src: "/filmstrip/wall-photo.jpg", alt: "墙面照片" },
            ]}
          />
        </div>
      )

    case "price-ticker":
      return (
        <div className="flex w-full justify-center py-2">
          <PriceTicker />
        </div>
      )

    case "chart":
      return (
        <ChartContainer config={CHART_CONFIG} className="h-36 w-full max-w-xs">
          <BarChart data={CHART_DATA}>
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
          </BarChart>
        </ChartContainer>
      )

    case "avatar":
      return (
        <AvatarGroup>
          <Avatar>
            <AvatarFallback>张</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>李</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>王</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+5</AvatarGroupCount>
        </AvatarGroup>
      )

    case "item":
      return (
        <Item variant="outline" className="w-full max-w-sm">
          <ItemMedia variant="icon">
            <Mail className="size-4" />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>新消息通知</ItemTitle>
            <ItemDescription>
              您有 2 条待处理的审批请求，请及时查看确认。
            </ItemDescription>
          </ItemContent>
          <ItemActions className="self-center">
            <Button size="sm" variant="secondary">
              查看
            </Button>
          </ItemActions>
        </Item>
      )

    case "kbd":
      return (
        <div className="flex items-center gap-1.5 text-sm">
          <span>快捷搜索：</span>
          <Kbd>Ctrl</Kbd>
          <span>+</span>
          <Kbd>K</Kbd>
        </div>
      )

    case "code-block":
      return (
        <CodeBlock className="w-full max-w-sm">
          <CodeBlockHeader>
            <CodeBlockTitle>
              <Terminal className="size-3.5" />
              terminal
            </CodeBlockTitle>
            <CodeBlockActions>
              <CodeBlockCopyButton value="npm run dev" />
            </CodeBlockActions>
          </CodeBlockHeader>
          <CodeBlockContent>npm run dev</CodeBlockContent>
        </CodeBlock>
      )

    case "bubble":
      return (
        <Bubble className="w-full max-w-xs">
          <BubbleContent>
            你好！我是白橙黑主题的 AI 对话气泡组件。
          </BubbleContent>
        </Bubble>
      )

    case "message":
      return (
        <Message className="w-full max-w-sm">
          <MessageAvatar>
            <Avatar className="size-8">
              <AvatarFallback className="bg-accent text-primary">
                <User className="size-4" />
              </AvatarFallback>
            </Avatar>
          </MessageAvatar>
          <MessageContent>
            <MessageHeader>
              <span className="font-medium text-foreground">产品经理</span>
              <span>刚刚</span>
            </MessageHeader>
            <Bubble className="max-w-full">
              <BubbleContent>请把主按钮统一改为 #EA5B18 橙色。</BubbleContent>
            </Bubble>
          </MessageContent>
        </Message>
      )

    case "message-scroller":
      return (
        <div className="flex h-28 w-full max-w-xs flex-col gap-2 overflow-y-auto rounded-lg border bg-card p-3">
          <Bubble>
            <BubbleContent>消息 1：正在分析需求...</BubbleContent>
          </Bubble>
          <Bubble>
            <BubbleContent>消息 2：已自动滚动到最新一条</BubbleContent>
          </Bubble>
        </div>
      )

    case "attachment":
      return (
        <Attachment className="w-full max-w-xs bg-card">
          <AttachmentMedia>
            <FileText className="size-5 text-primary" />
          </AttachmentMedia>
          <AttachmentContent>
            <AttachmentTitle>企业设计规范_v2.pdf</AttachmentTitle>
            <AttachmentDescription>1.4 MB · 已就绪</AttachmentDescription>
          </AttachmentContent>
        </Attachment>
      )

    case "questionnaire":
      return (
        <Card className="w-full max-w-xs">
          <CardHeader className="pb-2">
            <Badge className="w-fit">步骤 1 / 2</Badge>
            <CardTitle className="pt-1 text-sm">请选择部署环境</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Button variant="secondary" size="sm" className="justify-start">
              A. 阿里云私有集群
            </Button>
            <Button variant="secondary" size="sm" className="justify-start">
              B. 本地内网服务器
            </Button>
          </CardContent>
        </Card>
      )

    case "trace": {
      const orbStates: { state: OrbState; label: string; text: string }[] = [
        { state: "working", label: "Thinking", text: "Thinking…" },
        { state: "searching", label: "Searching", text: "Searching…" },
        { state: "listening", label: "Listening", text: "Listening…" },
        { state: "solving", label: "Solving", text: "Solving…" },
        { state: "connecting", label: "Connecting", text: "Connecting…" },
        { state: "weaving", label: "Planning", text: "Planning…" },
      ]
      const currentOrb =
        orbStates.find((item) => item.state === orbState) ?? orbStates[0]

      return (
        <div className="flex w-full max-w-sm flex-col items-start gap-4">
          <ThoughtLine
            working={thinking}
            steps={[
              "读取当前上下文与设计规范",
              "检索白橙黑主题色令牌 (#EA5B18)",
              "生成推理结论与组件校验方案",
            ]}
            label={currentOrb.text}
            doneLabel="Thought for"
            glyph={
              <ThinkingOrb
                state={orbState}
                size={20}
                color="#EA5B18"
                paused={!thinking}
                aria-hidden="true"
              />
            }
            fontSize={15}
            breathPeriod={1.6}
            breathDepth={0.45}
            settleDuration={350}
            settleBlur={2}
            collapsible
            collapseOnSettle
            showTimer
          />

          <div className="flex w-full flex-wrap gap-1.5 rounded-xl bg-[#0a0a0a] p-2.5">
            {orbStates.map((item) => (
              <ThinkingOrbPill
                key={item.state}
                state={item.state}
                label={item.label}
                size={20}
                theme="dark"
                active={orbState === item.state}
                onClick={() => {
                  setOrbState(item.state)
                  setThinking(true)
                }}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setThinking((v) => !v)}
          >
            {thinking ? "完成推理" : "重新推理"}
          </Button>
        </div>
      )
    }

    case "border-beam":
      return (
        <div className="flex w-full justify-center rounded-2xl bg-[#0b0b0c] py-6">
          <BorderBeamDemo />
        </div>
      )

    case "marker":
      return (
        <div className="flex flex-wrap items-center gap-2">
          <Marker>
            <MarkerIcon>1</MarkerIcon>
            <MarkerContent>引用来源：设计规范文档</MarkerContent>
          </Marker>
          <Marker>
            <MarkerIcon>
              <Sparkles className="size-3" />
            </MarkerIcon>
            <MarkerContent>AI 已核验</MarkerContent>
          </Marker>
        </div>
      )

    default:
      return (
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Copy className="size-3.5" />
          <span>组件已就绪：components/ui/{file}.tsx</span>
        </div>
      )
  }
}
