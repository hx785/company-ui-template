"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react"

import "./connected-filmstrip.css"

const NAV_MS = 700
const NAV_EASE = "cubic-bezier(0.5, 0, 0, 1)"
const RETARGET_MS = 500
const RETARGET_EASE = "cubic-bezier(0.05, 0.7, 0.1, 1)"
const OPEN_MS = 220
const OPEN_EASE = "cubic-bezier(0.16, 1, 0.3, 1)"
const CLOSE_MS = 160
const FADE_MS = 150
const FALLBACK_W = 1200
const FALLBACK_H = 900

export interface FilmstripSource {
  src: string
  alt?: string
  width?: number
  height?: number
}

export interface FittedRect {
  x: number
  y: number
  w: number
  h: number
  off: number
}

export interface StripBounds {
  top: number
  bottom: number
}

export function computeFits(
  items: { w: number; h: number }[],
  W: number,
  H: number,
  gutter: number
): FittedRect[] {
  const maxW = Math.max(1, W - gutter * 2)
  let off = 0
  return items.map(({ w, h }) => {
    const safeW = w || FALLBACK_W
    const safeH = h || FALLBACK_H
    const s = Math.min(H / safeH, maxW / safeW)
    const fw = Math.max(1, Math.round(safeW * s))
    const fh = Math.max(1, Math.round(safeH * s))
    const fit: FittedRect = {
      x: Math.round((W - fw) / 2),
      y: Math.round((H - fh) / 2),
      w: fw,
      h: fh,
      off,
    }
    off += fw
    return fit
  })
}

export function stripBounds(fits: FittedRect[], H: number): StripBounds {
  if (!fits.length) return { top: 0, bottom: 0 }
  const top = Math.min(...fits.map((f) => f.y))
  const bottom = Math.min(...fits.map((f) => H - f.y - f.h))
  return { top, bottom }
}

export function clipOf(fit: FittedRect, W: number, bounds: StripBounds): string {
  return `inset(${bounds.top}px ${W - fit.x - fit.w}px ${bounds.bottom}px ${fit.x}px)`
}

export function stripXOf(fit: FittedRect): number {
  return fit.x - fit.off
}

export interface ConnectedFilmstripProps {
  sources: (string | FilmstripSource)[]
  mode?: "inline" | "lightbox"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  index?: number
  defaultIndex?: number
  onIndexChange?: (index: number) => void
  gutter?: number
  showCounter?: boolean
  showClose?: boolean
  allowFullscreen?: boolean
  className?: string
  style?: React.CSSProperties
}

function normalizeSources(
  sources: (string | FilmstripSource)[]
): FilmstripSource[] {
  return sources.map((s) =>
    typeof s === "string" ? { src: s, alt: "" } : { alt: "", ...s }
  )
}

function isReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  )
}

interface StageCoreProps {
  items: FilmstripSource[]
  mode: "inline" | "lightbox"
  index: number
  onIndexChange: (next: number) => void
  onClose?: () => void
  onExpand?: () => void
  gutter?: number
  showCounter: boolean
  showClose: boolean
  className?: string
  style?: React.CSSProperties
}

function FilmstripStage({
  items,
  mode,
  index,
  onIndexChange,
  onClose,
  onExpand,
  gutter,
  showCounter,
  showClose,
  className = "",
  style,
}: StageCoreProps) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const frameRef = React.useRef<HTMLDivElement>(null)
  const stripRef = React.useRef<HTMLDivElement>(null)
  const slideRefs = React.useRef<(HTMLImageElement | null)[]>([])
  const prevBtnRef = React.useRef<HTMLButtonElement>(null)
  const nextBtnRef = React.useRef<HTMLButtonElement>(null)

  const dimsRef = React.useRef<{ w: number; h: number }[]>(
    items.map((it) => ({
      w: it.width || FALLBACK_W,
      h: it.height || FALLBACK_H,
    }))
  )
  const fitsRef = React.useRef<FittedRect[]>([])
  const boundsRef = React.useRef<StripBounds>({ top: 0, bottom: 0 })
  const stageSizeRef = React.useRef<{ W: number; H: number }>({ W: 0, H: 0 })
  const animsRef = React.useRef<Animation[]>([])
  const pressRef = React.useRef<{ x: number; y: number } | null>(null)
  const indexRef = React.useRef(index)
  const closingRef = React.useRef(false)
  const hasMountedRef = React.useRef(false)
  const onIndexChangeRef = React.useRef(onIndexChange)
  onIndexChangeRef.current = onIndexChange
  const onCloseRef = React.useRef(onClose)
  onCloseRef.current = onClose

  const syncDimsFromDom = React.useCallback(() => {
    dimsRef.current = items.map((it, idx) => {
      const img = slideRefs.current[idx]
      if (img?.naturalWidth && img?.naturalHeight) {
        return { w: img.naturalWidth, h: img.naturalHeight }
      }
      return { w: it.width || FALLBACK_W, h: it.height || FALLBACK_H }
    })
  }, [items])

  const cancelAnims = React.useCallback(() => {
    for (const a of animsRef.current) a.cancel()
    animsRef.current = []
  }, [])

  const applySlideBoxes = React.useCallback((fits: FittedRect[]) => {
    fits.forEach((f, i) => {
      const img = slideRefs.current[i]
      if (!img) return
      img.style.left = `${f.off}px`
      img.style.top = `${f.y}px`
      img.style.width = `${f.w}px`
      img.style.height = `${f.h}px`
    })
  }, [])

  const settle = React.useCallback(
    (i: number) => {
      const frame = frameRef.current
      const strip = stripRef.current
      const fit = fitsRef.current[i]
      const { W } = stageSizeRef.current
      if (!frame || !strip || !fit || !W) return
      cancelAnims()
      frame.style.clipPath = clipOf(fit, W, boundsRef.current)
      strip.style.transform = `translateX(${stripXOf(fit)}px)`
    },
    [cancelAnims]
  )

  const layout = React.useCallback(() => {
    const stage = stageRef.current
    if (!stage) return
    const W = stage.clientWidth
    const H = stage.clientHeight
    if (!W || !H) return
    const resolvedGutter =
      gutter ??
      (mode === "lightbox" ? 92 : Math.min(92, Math.max(52, Math.round(W * 0.13))))
    const fits = computeFits(dimsRef.current, W, H, resolvedGutter)
    const bounds = stripBounds(fits, H)
    stageSizeRef.current = { W, H }
    fitsRef.current = fits
    boundsRef.current = bounds
    applySlideBoxes(fits)
  }, [applySlideBoxes, gutter, mode])

  const fadeThrough = React.useCallback(
    (targetIdx: number) => {
      const frame = frameRef.current
      if (!frame) return
      const out = frame.animate(
        { opacity: [1, 0] },
        { duration: FADE_MS / 2, easing: "ease-in", fill: "forwards" }
      )
      animsRef.current = [out]
      out.finished.then(
        () => {
          if (indexRef.current !== targetIdx || !animsRef.current.includes(out))
            return
          settle(targetIdx)
          const fadeIn = frame.animate(
            { opacity: [0, 1] },
            { duration: FADE_MS / 2, easing: "ease-out" }
          )
          animsRef.current = [fadeIn]
          fadeIn.finished.then(
            () => {
              if (animsRef.current.includes(fadeIn)) animsRef.current = []
            },
            () => {}
          )
        },
        () => {}
      )
    },
    [settle]
  )

  const animateTo = React.useCallback(
    (targetIdx: number) => {
      const frame = frameRef.current
      const strip = stripRef.current
      const fit = fitsRef.current[targetIdx]
      const { W } = stageSizeRef.current
      if (!frame || !strip || !fit || !W) return

      if (isReducedMotion()) {
        fadeThrough(targetIdx)
        return
      }

      const active = animsRef.current.length > 0
      const timeProg = active
        ? (animsRef.current[0].effect?.getComputedTiming().progress ?? 1)
        : 1
      const midFlight = active && timeProg < 0.5

      const fromClip = active
        ? getComputedStyle(frame).clipPath
        : frame.style.clipPath
      const fromX = active
        ? getComputedStyle(strip).transform
        : strip.style.transform

      cancelAnims()
      const timing: KeyframeAnimationOptions = midFlight
        ? { duration: RETARGET_MS, easing: RETARGET_EASE, fill: "forwards" }
        : { duration: NAV_MS, easing: NAV_EASE, fill: "forwards" }

      animsRef.current = [
        frame.animate(
          { clipPath: [fromClip, clipOf(fit, W, boundsRef.current)] },
          timing
        ),
        strip.animate(
          { transform: [fromX, `translateX(${stripXOf(fit)}px)`] },
          timing
        ),
      ]

      Promise.all(animsRef.current.map((a) => a.finished))
        .then(() => settle(indexRef.current))
        .catch(() => {})
    },
    [cancelAnims, fadeThrough, settle]
  )

  const requestClose = React.useCallback(() => {
    const closeCb = onCloseRef.current
    if (!closeCb) return
    if (mode !== "lightbox") {
      closeCb()
      return
    }
    const stage = stageRef.current
    const frame = frameRef.current
    const strip = stripRef.current
    if (!stage || closingRef.current) return
    closingRef.current = true
    if (animsRef.current.length && frame && strip) {
      frame.style.clipPath = getComputedStyle(frame).clipPath
      strip.style.transform = getComputedStyle(strip).transform
    }
    cancelAnims()
    const from = Number.parseFloat(getComputedStyle(stage).opacity) || 1
    const anim = stage.animate(
      { opacity: [from, 0] },
      { duration: CLOSE_MS, easing: "ease-out" }
    )
    anim.finished
      .then(() => {
        closingRef.current = false
        onCloseRef.current?.()
      })
      .catch(() => {
        closingRef.current = false
      })
  }, [cancelAnims, mode])

  const goTo = React.useCallback(
    (next: number) => {
      if (next < 0 || next >= items.length) return
      if (next === indexRef.current) return
      // Hand focus back to stage if disabled button was focused
      if (next === 0 && document.activeElement === prevBtnRef.current) {
        stageRef.current?.focus({ preventScroll: true })
      }
      if (
        next === items.length - 1 &&
        document.activeElement === nextBtnRef.current
      ) {
        stageRef.current?.focus({ preventScroll: true })
      }
      indexRef.current = next
      onIndexChangeRef.current(next)
    },
    [items.length]
  )

  const goToRef = React.useRef(goTo)
  goToRef.current = goTo
  const requestCloseRef = React.useRef(requestClose)
  requestCloseRef.current = requestClose

  // Initial layout, ResizeObserver & lightbox entrance before first paint
  React.useLayoutEffect(() => {
    syncDimsFromDom()
    layout()
    settle(indexRef.current)
    hasMountedRef.current = true

    const stage = stageRef.current
    const frame = frameRef.current
    if (mode === "lightbox" && stage) {
      const timing = { duration: OPEN_MS, easing: OPEN_EASE }
      stage.animate({ opacity: [0, 1] }, timing)
      if (frame && !isReducedMotion()) {
        frame.animate({ transform: ["scale(0.97)", "scale(1)"] }, timing)
      }
    }

    if (!stage || typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(() => {
      layout()
      if (!animsRef.current.length) {
        settle(indexRef.current)
      }
    })
    ro.observe(stage)
    return () => {
      ro.disconnect()
      cancelAnims()
    }
  }, [cancelAnims, layout, mode, settle, syncDimsFromDom])

  // Re-layout only when items actually change after mount
  React.useEffect(() => {
    if (!hasMountedRef.current) return
    syncDimsFromDom()
    layout()
    if (!animsRef.current.length) {
      settle(indexRef.current)
    }
  }, [items, layout, settle, syncDimsFromDom])

  // Animate when index prop changes
  React.useEffect(() => {
    indexRef.current = index
    if (!hasMountedRef.current) return
    animateTo(index)
  }, [animateTo, index])

  // Lightbox body lock + inert isolation + global Escape/Arrow keys (mount-only)
  React.useEffect(() => {
    if (mode !== "lightbox") return
    const stage = stageRef.current
    const opener = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const inerted: Element[] = []
    for (const el of document.body.children) {
      if (
        el === stage ||
        el.contains(stage) ||
        /^(SCRIPT|STYLE|LINK)$/.test(el.tagName)
      )
        continue
      if (!el.hasAttribute("inert")) {
        el.setAttribute("inert", "")
        inerted.push(el)
      }
    }

    stage?.focus({ preventScroll: true })

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestCloseRef.current()
      else if (e.key === "ArrowRight") goToRef.current(indexRef.current + 1)
      else if (e.key === "ArrowLeft") goToRef.current(indexRef.current - 1)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = prevOverflow
      for (const el of inerted) el.removeAttribute("inert")
      opener?.focus?.()
    }
  }, [mode])

  const handleImageLoad = (
    idx: number,
    e: React.SyntheticEvent<HTMLImageElement>
  ) => {
    const img = e.currentTarget
    if (!img.naturalWidth || !img.naturalHeight) return
    const prev = dimsRef.current[idx]
    if (
      prev &&
      prev.w === img.naturalWidth &&
      prev.h === img.naturalHeight
    ) {
      return
    }
    dimsRef.current[idx] = { w: img.naturalWidth, h: img.naturalHeight }
    layout()
    if (!animsRef.current.length) {
      settle(indexRef.current)
    }
  }

  const isBg = (target: EventTarget | null) =>
    target === stageRef.current ||
    target === frameRef.current ||
    target === stripRef.current

  return (
    <div
      ref={stageRef}
      role={mode === "lightbox" ? "dialog" : "region"}
      aria-modal={mode === "lightbox" ? "true" : undefined}
      aria-roledescription="carousel"
      aria-label={`连贯胶片预览，第 ${index + 1} 张，共 ${items.length} 张`}
      tabIndex={0}
      className={`cf-stage cf-stage--${mode}${className ? ` ${className}` : ""}`}
      style={style}
      onKeyDown={(e) => {
        if (mode === "lightbox") return
        if (e.key === "ArrowRight") {
          e.preventDefault()
          goTo(indexRef.current + 1)
        } else if (e.key === "ArrowLeft") {
          e.preventDefault()
          goTo(indexRef.current - 1)
        }
      }}
      onPointerDown={(e) => {
        if (mode !== "lightbox" || !onClose) return
        pressRef.current =
          e.isPrimary && e.button === 0 && isBg(e.target)
            ? { x: e.clientX, y: e.clientY }
            : null
      }}
      onPointerUp={(e) => {
        if (
          mode === "lightbox" &&
          pressRef.current &&
          isBg(e.target) &&
          Math.hypot(
            e.clientX - pressRef.current.x,
            e.clientY - pressRef.current.y
          ) < 12
        ) {
          requestClose()
        }
        pressRef.current = null
      }}
      onPointerCancel={() => {
        pressRef.current = null
      }}
    >
      <div ref={frameRef} className="cf-frame">
        <div ref={stripRef} className="cf-strip">
          {items.map((it, i) => (
            <img
              key={`${it.src}-${i}`}
              ref={(el) => {
                slideRefs.current[i] = el
              }}
              src={it.src}
              alt={it.alt ?? ""}
              className="cf-slide"
              draggable={false}
              aria-hidden={i !== index}
              onLoad={(e) => handleImageLoad(i, e)}
            />
          ))}
        </div>
      </div>

      {showClose && onClose ? (
        <button
          type="button"
          className="cf-close"
          aria-label="关闭预览"
          onClick={requestClose}
        >
          <X className="size-4" />
        </button>
      ) : null}

      {mode === "inline" && onExpand ? (
        <button
          type="button"
          className="cf-expand"
          aria-label="全屏查看"
          onClick={onExpand}
        >
          <Maximize2 className="size-4" />
        </button>
      ) : null}

      <button
        ref={prevBtnRef}
        type="button"
        className="cf-prev"
        aria-label="上一张"
        disabled={index === 0}
        onClick={() => goTo(index - 1)}
      >
        <ChevronLeft className="size-5" />
      </button>

      <button
        ref={nextBtnRef}
        type="button"
        className="cf-next"
        aria-label="下一张"
        disabled={index >= items.length - 1}
        onClick={() => goTo(index + 1)}
      >
        <ChevronRight className="size-5" />
      </button>

      {showCounter ? (
        <p className="cf-counter" role="status">
          {index + 1} / {items.length}
        </p>
      ) : null}
    </div>
  )
}

export function ConnectedFilmstrip({
  sources,
  mode = "inline",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  index: indexProp,
  defaultIndex = 0,
  onIndexChange,
  gutter,
  showCounter = true,
  showClose,
  allowFullscreen = false,
  className = "",
  style,
}: ConnectedFilmstripProps) {
  const sourcesKey = sources
    .map((s) =>
      typeof s === "string"
        ? s
        : `${s.src}|${s.alt ?? ""}|${s.width ?? ""}|${s.height ?? ""}`
    )
    .join("\n")
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const items = React.useMemo(() => normalizeSources(sources), [sourcesKey])
  const [innerIndex, setInnerIndex] = React.useState(defaultIndex)
  const [innerOpen, setInnerOpen] = React.useState(defaultOpen)
  const [fullscreen, setFullscreen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const currentIndex = Math.max(
    0,
    Math.min(items.length - 1, indexProp ?? innerIndex)
  )
  const isOpen = openProp ?? innerOpen

  const handleIndexChange = React.useCallback(
    (next: number) => {
      if (indexProp === undefined) setInnerIndex(next)
      onIndexChange?.(next)
    },
    [indexProp, onIndexChange]
  )

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (openProp === undefined) setInnerOpen(next)
      onOpenChange?.(next)
    },
    [onOpenChange, openProp]
  )

  if (!items.length) return null

  if (mode === "lightbox") {
    if (!mounted || !isOpen) return null
    return createPortal(
      <FilmstripStage
        items={items}
        mode="lightbox"
        index={currentIndex}
        onIndexChange={handleIndexChange}
        onClose={() => handleOpenChange(false)}
        gutter={gutter}
        showCounter={showCounter}
        showClose={showClose ?? true}
        className={className}
        style={style}
      />,
      document.body
    )
  }

  return (
    <>
      <FilmstripStage
        items={items}
        mode="inline"
        index={currentIndex}
        onIndexChange={handleIndexChange}
        onExpand={allowFullscreen ? () => setFullscreen(true) : undefined}
        gutter={gutter}
        showCounter={showCounter}
        showClose={showClose ?? false}
        className={className}
        style={style}
      />
      {allowFullscreen && mounted && fullscreen
        ? createPortal(
            <FilmstripStage
              items={items}
              mode="lightbox"
              index={currentIndex}
              onIndexChange={handleIndexChange}
              onClose={() => setFullscreen(false)}
              gutter={gutter}
              showCounter={showCounter}
              showClose
            />,
            document.body
          )
        : null}
    </>
  )
}

export default ConnectedFilmstrip
