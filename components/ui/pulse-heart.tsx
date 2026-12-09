"use client"

import * as React from "react"

import "./pulse-heart.css"

const OUT = 0.4

const ICONS: Record<"heart" | "star" | "thumb", string[]> = {
  heart: [
    "M19.4626 3.99415C16.7809 2.34923 14.4404 3.01211 13.0344 4.06801C12.4578 4.50096 12.1696 4.71743 12 4.71743C11.8304 4.71743 11.5422 4.50096 10.9656 4.06801C9.55962 3.01211 7.21909 2.34923 4.53744 3.99415C1.01807 6.15294 0.221721 13.2749 8.33953 19.2834C9.88572 20.4278 10.6588 21 12 21C13.3412 21 14.1143 20.4278 15.6605 19.2834C23.7783 13.2749 22.9819 6.15294 19.4626 3.99415Z",
  ],
  star: [
    "M13.7276 3.44418L15.4874 6.99288C15.7274 7.48687 16.3673 7.9607 16.9073 8.05143L20.0969 8.58575C22.1367 8.92853 22.6167 10.4206 21.1468 11.8925L18.6671 14.3927C18.2471 14.8161 18.0172 15.6327 18.1471 16.2175L18.8571 19.3125C19.417 21.7623 18.1271 22.71 15.9774 21.4296L12.9877 19.6452C12.4478 19.3226 11.5579 19.3226 11.0079 19.6452L8.01827 21.4296C5.8785 22.71 4.57865 21.7522 5.13859 19.3125L5.84851 16.2175C5.97849 15.6327 5.74852 14.8161 5.32856 14.3927L2.84884 11.8925C1.389 10.4206 1.85895 8.92853 3.89872 8.58575L7.08837 8.05143C7.61831 7.9607 8.25824 7.48687 8.49821 6.99288L10.258 3.44418C11.2179 1.51861 12.7777 1.51861 13.7276 3.44418Z",
  ],
  thumb: [
    "M7 10V20H4C3.44772 20 3 19.5523 3 19V11C3 10.4477 3.44772 10 4 10H7ZM7 10L11.2 3.7C11.6 3.1 12.5 3.1 12.9 3.7C13.2 4.1 13.3 4.6 13.2 5.1L12.2 9H19.1C20.2 9 21.1 10 20.9 11.1L19.6 18.1C19.4 19.2 18.5 20 17.4 20H7",
  ],
}

const back = (k: number, c: number) => {
  const u = k - 1
  return 1 + (c + 1) * u ** 3 + c * u ** 2
}

const swellOf = (t: number, c: number) =>
  t <= 0
    ? 0
    : t < OUT
      ? 1 - (1 - t / OUT) ** 3
      : 1 - back((t - OUT) / (1 - OUT), c)

const format = (n: number) => new Intl.NumberFormat().format(n)

const reducedMotion = () =>
  typeof window !== "undefined" &&
  !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

export type PulseHeartIcon = "heart" | "star" | "thumb"

export interface PulseHeartProps {
  liked?: boolean
  defaultLiked?: boolean
  count?: number
  onChange?: (liked: boolean, count: number) => void
  showCount?: boolean
  icon?: PulseHeartIcon | React.ReactNode
  idleOutline?: boolean
  size?: number
  corner?: number
  likedColor?: string
  idleColor?: string
  pillColor?: string
  textColor?: string
  duration?: number
  dotSize?: number
  overshoot?: number
  beat?: number
  rollDuration?: number
  disabled?: boolean
  label?: string
  className?: string
}

interface RollState {
  a: string
  b: string
  at: number
  up: boolean
}

type Cell = { ch: string } | { top: string; bottom: string }

export function PulseHeart({
  liked: likedProp,
  defaultLiked = false,
  count = 0,
  onChange,
  showCount = true,
  icon = "heart",
  idleOutline = true,
  size = 40,
  corner = 32,
  likedColor = "#EA5B18",
  idleColor = "#737370",
  pillColor = "#FFFFFF",
  textColor = "#141414",
  duration = 560,
  dotSize = 0.3,
  overshoot = 1.7,
  beat = 3,
  rollDuration = 350,
  disabled = false,
  label = "点赞",
  className = "",
}: PulseHeartProps) {
  const controlled = likedProp !== undefined
  const [inner, setInner] = React.useState(defaultLiked)
  const [total, setTotal] = React.useState(count)
  const liked = controlled ? likedProp : inner
  const [shown, setShown] = React.useState({ liked, count })
  const [roll, setRoll] = React.useState<RollState | null>(null)

  const rootRef = React.useRef<HTMLButtonElement>(null)
  const pillRef = React.useRef<HTMLSpanElement>(null)
  const heartRef = React.useRef<HTMLSpanElement>(null)
  const glyphRef = React.useRef<SVGGElement>(null)
  const rollRef = React.useRef<HTMLSpanElement>(null)
  const raf = React.useRef(0)
  const rollTimer = React.useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined
  )
  const viaPointer = React.useRef(false)
  const shownRef = React.useRef(shown)
  const logical = React.useRef({ liked, count: total })
  logical.current = { liked, count: total }
  const cfg = React.useRef({ duration, dotSize, overshoot, beat, rollDuration })
  cfg.current = { duration, dotSize, overshoot, beat, rollDuration }

  React.useEffect(() => {
    setTotal(count)
  }, [count])

  React.useEffect(() => {
    if (raf.current) return
    if (shownRef.current.liked === liked && shownRef.current.count === total)
      return
    shownRef.current = { liked, count: total }
    setShown(shownRef.current)
  }, [liked, total])

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || root.dataset.instant === undefined) return
    root.getBoundingClientRect()
    delete root.dataset.instant
  }, [shown])

  React.useLayoutEffect(() => {
    const el = rollRef.current
    if (!el || !roll) return
    el.style.transition = "none"
    el.style.transform = `translateY(${roll.up ? "0" : "-1em"})`
    el.getBoundingClientRect()
    el.style.transition = ""
    el.style.transform = `translateY(${roll.up ? "-1em" : "0"})`
  }, [roll])

  React.useEffect(
    () => () => {
      cancelAnimationFrame(raf.current)
      if (rollTimer.current) clearTimeout(rollTimer.current)
    },
    []
  )

  const startRoll = (from: number, to: number) => {
    if (from === to) return
    const a = format(from)
    const b = format(to)
    const changed =
      a.length === b.length
        ? [...b].flatMap((ch, i) => (ch !== a[i] ? [i] : []))
        : []
    setRoll({
      a,
      b,
      at: changed.length === 1 ? changed[0] : -1,
      up: to > from,
    })
    if (rollTimer.current) clearTimeout(rollTimer.current)
    rollTimer.current = setTimeout(
      () => setRoll(null),
      cfg.current.rollDuration
    )
  }

  const run = (nextLiked: boolean, nextCount: number) => {
    const root = rootRef.current
    const heart = heartRef.current
    const pill = pillRef.current
    if (!root || !heart || !pill) return
    const glyph = glyphRef.current
    root.dataset.running = ""
    let swapped = false
    let prev = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      const { duration: D, dotSize: dot, overshoot: c, beat: B } = cfg.current
      const t = Math.min(1, (now - t0) / D)
      const step = prev ? now - prev : 1000 / 60
      prev = now
      const s = swellOf(t, c)
      const k = 1 - (1 - dot) * s
      if (glyph)
        glyph.setAttribute(
          "transform",
          `translate(12 12) scale(${k}) translate(-12 -12)`
        )
      else heart.style.transform = `scale(${k})`
      pill.style.transform = `scale(${1 - (B / 100) * s})`
      if (!swapped && t + step / 2 / D >= OUT) {
        swapped = true
        root.dataset.liked = String(nextLiked)
        startRoll(shownRef.current.count, nextCount)
        shownRef.current = { liked: nextLiked, count: nextCount }
        setShown(shownRef.current)
      }
      if (t < 1) {
        raf.current = requestAnimationFrame(tick)
        return
      }
      raf.current = 0
      if (glyph) glyph.removeAttribute("transform")
      heart.style.transform = ""
      pill.style.transform = ""
      delete root.dataset.running
      const l = logical.current
      if (
        l.liked !== shownRef.current.liked ||
        l.count !== shownRef.current.count
      ) {
        shownRef.current = { liked: l.liked, count: l.count }
        setShown(shownRef.current)
      }
    }
    raf.current = requestAnimationFrame(tick)
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0 || disabled) return
    viaPointer.current = true
    if (!reducedMotion() && rootRef.current)
      rootRef.current.dataset.pressed = ""
  }

  const handlePointerUp = () => {
    if (rootRef.current) delete rootRef.current.dataset.pressed
  }

  const handlePointerCancel = () => {
    viaPointer.current = false
    handlePointerUp()
  }

  const handleKeyDown = () => {
    viaPointer.current = false
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || raf.current) return
    const pointer = viaPointer.current && e.detail !== 0
    viaPointer.current = false
    const nextLiked = !liked
    const nextCount = total + (nextLiked ? 1 : -1)
    if (!controlled) setInner(nextLiked)
    setTotal(nextCount)
    onChange?.(nextLiked, nextCount)
    if (pointer && !reducedMotion()) run(nextLiked, nextCount)
    else if (rootRef.current) rootRef.current.dataset.instant = ""
  }

  const paths =
    typeof icon === "string"
      ? ICONS[icon as PulseHeartIcon] || ICONS.heart
      : null
  const text = format(shown.count)
  const cells: Cell[] = roll
    ? roll.at === -1
      ? [{ top: roll.up ? roll.a : roll.b, bottom: roll.up ? roll.b : roll.a }]
      : [...roll.b].map((ch, i) =>
          i === roll.at
            ? { top: roll.up ? roll.a[i] : ch, bottom: roll.up ? ch : roll.a[i] }
            : { ch }
        )
    : [...text].map((ch) => ({ ch }))

  return (
    <button
      ref={rootRef}
      type="button"
      aria-pressed={liked}
      disabled={disabled}
      data-liked={String(shown.liked)}
      data-solid={idleOutline ? undefined : ""}
      data-no-count={showCount ? undefined : ""}
      className={`pulse-heart${className ? ` ${className}` : ""}`}
      style={
        {
          "--ph-size": `${size}px`,
          "--ph-corner": `${corner}px`,
          "--ph-pill": pillColor,
          "--ph-idle": idleColor,
          "--ph-liked": likedColor,
          "--ph-text": textColor,
          "--ph-roll": `${rollDuration}ms`,
          "--ph-stroke": `${(1.5 * size) / 24}px`,
        } as unknown as React.CSSProperties
      }
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
    >
      <span ref={pillRef} className="pulse-heart__pill">
        <span ref={heartRef} className="pulse-heart__heart" aria-hidden="true">
          {paths ? (
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <g ref={glyphRef}>
                {paths.map((d, idx) => (
                  <path key={idx} d={d} vectorEffect="non-scaling-stroke" />
                ))}
              </g>
            </svg>
          ) : (
            icon
          )}
        </span>
        {showCount ? (
          <span className="pulse-heart__count" aria-hidden="true">
            {cells.map((cell, i) =>
              "ch" in cell ? (
                <span key={`c${i}`}>{cell.ch}</span>
              ) : (
                <span key={`r${i}`} className="pulse-heart__slot">
                  <span ref={rollRef} className="pulse-heart__roll">
                    <span>{cell.top}</span>
                    <span>{cell.bottom}</span>
                  </span>
                </span>
              )
            )}
          </span>
        ) : null}
        <span className="pulse-heart__sr">
          {showCount ? `${label}, ${format(total)}` : label}
        </span>
      </span>
    </button>
  )
}

export default PulseHeart
