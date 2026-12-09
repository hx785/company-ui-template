"use client"

import * as React from "react"
import { animate, useReducedMotion } from "motion/react"
import { ArrowRight, Minus, Plus, Users } from "lucide-react"

import "./price-ticker.css"

const ROW = 88
const STAGGER = 0.06
const SEG_W = 56
const DIGIT_W = 34
const COMMA_W = 14
const PLACES = 4

const ROLL = { type: "spring" as const, duration: 0.8, bounce: 0.2 }
const OPEN = { type: "spring" as const, duration: 0.5, bounce: 0.12 }
const SNAPPY = { type: "spring" as const, duration: 0.3, bounce: 0.15 }

const PLANS = {
  monthly: { seat: 128 },
  yearly: { seat: 102 },
} as const

type Period = keyof typeof PLANS
const PERIODS: Period[] = ["monthly", "yearly"]
const SEATS = { min: 1, max: 20, start: 3 }

const yuan = (n: number) => n.toLocaleString("en-US")

export interface OdometerNumberProps {
  value: number
  ariaLabel?: string
}

export function OdometerNumber({ value, ariaLabel }: OdometerNumberProps) {
  const reduced = !!useReducedMotion()
  const slotRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const colRefs = React.useRef<(HTMLSpanElement | null)[]>([])
  const commaRef = React.useRef<HTMLSpanElement | null>(null)

  const stateRef = React.useRef<{
    digits: number[]
    shown: boolean[]
    commaShown: boolean
    mounted: boolean
  }>({
    digits: Array.from({ length: PLACES }, () => 0),
    shown: Array.from({ length: PLACES }, () => true),
    commaShown: true,
    mounted: false,
  })

  React.useLayoutEffect(() => {
    const still = !stateRef.current.mounted
    stateRef.current.mounted = true

    const len = String(value).length
    let lag = 0
    for (let p = PLACES - 1; p >= 0; p--) {
      const slot = slotRefs.current[p]
      const col = colRefs.current[p]
      if (!slot || !col) continue

      const d = Math.floor(value / 10 ** p) % 10
      const want = p < len
      const y = -d * ROW
      const prevDigit = stateRef.current.digits[p]
      const prevShown = stateRef.current.shown[p]

      if (still) {
        col.style.transform = `translateY(${y}px)`
        animate(col, { y }, { duration: 0 })
        slot.style.width = want ? `${DIGIT_W}px` : "0px"
        slot.style.opacity = want ? "1" : "0"
      } else if (want && !prevShown) {
        animate(col, { y }, { duration: 0 })
        animate(slot, { width: DIGIT_W }, reduced ? { duration: 0 } : OPEN)
        animate(
          slot,
          { opacity: [0, 1], filter: ["blur(4px)", "blur(0px)"] },
          { duration: reduced ? 0.16 : 0.3, ease: "easeOut" }
        )
        if (!reduced) animate(col, { y: [y + ROW * 0.35, y] }, ROLL)
      } else if (!want && prevShown) {
        animate(slot, { width: 0 }, reduced ? { duration: 0 } : OPEN)
        animate(
          slot,
          { opacity: 0, filter: "blur(4px)" },
          { duration: reduced ? 0.12 : 0.2, ease: "easeIn" }
        )
      } else if (want && d !== prevDigit) {
        if (reduced) {
          animate(col, { y }, { duration: 0 })
          animate(slot, { opacity: [0.15, 1] }, { duration: 0.18, ease: "easeOut" })
        } else {
          const delay = lag * STAGGER
          animate(col, { y }, { ...ROLL, delay })
          animate(
            col,
            { filter: ["blur(0px)", "blur(1.6px)", "blur(0px)"] },
            { duration: 0.5, times: [0, 0.3, 1], ease: "easeOut", delay }
          )
        }
      }

      if (want) lag++
      stateRef.current.digits[p] = d
      stateRef.current.shown[p] = want
    }

    const comma = commaRef.current
    const sep = value >= 1000
    if (comma) {
      if (still) {
        comma.style.width = sep ? `${COMMA_W}px` : "0px"
        comma.style.opacity = sep ? "1" : "0"
      } else if (sep !== stateRef.current.commaShown) {
        animate(
          comma,
          { width: sep ? COMMA_W : 0 },
          reduced ? { duration: 0 } : OPEN
        )
        animate(comma, { opacity: sep ? 1 : 0 }, { duration: sep ? 0.3 : 0.16 })
      }
      stateRef.current.commaShown = sep
    }
  }, [value, reduced])

  const renderPlace = (p: number) => (
    <span
      key={p}
      ref={(el) => {
        slotRefs.current[p] = el
      }}
      className="pt-slot"
    >
      <span
        ref={(el) => {
          colRefs.current[p] = el
        }}
        className="pt-col"
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  )

  return (
    <span className="pt-digits" aria-label={ariaLabel} aria-hidden={!ariaLabel}>
      {renderPlace(3)}
      <span ref={commaRef} className="pt-comma">
        ,
      </span>
      {renderPlace(2)}
      {renderPlace(1)}
      {renderPlace(0)}
    </span>
  )
}

export interface PriceTickerProps {
  defaultPeriod?: Period
  defaultSeats?: number
  onStartTrial?: (info: { period: Period; seats: number; monthlyTotal: number }) => void
  className?: string
}

export function PriceTicker({
  defaultPeriod = "monthly",
  defaultSeats = SEATS.start,
  onStartTrial,
  className = "",
}: PriceTickerProps) {
  const reduced = !!useReducedMotion()
  const [period, setPeriodState] = React.useState<Period>(defaultPeriod)
  const [seats, setSeats] = React.useState(
    Math.min(SEATS.max, Math.max(SEATS.min, defaultSeats))
  )
  const [heldDir, setHeldDir] = React.useState<-1 | 1 | null>(null)

  const thumbRef = React.useRef<HTMLSpanElement>(null)
  const countRef = React.useRef<HTMLSpanElement>(null)
  const tabRefs = React.useRef<Record<Period, HTMLButtonElement | null>>({
    monthly: null,
    yearly: null,
  })
  const seatsRef = React.useRef(seats)
  seatsRef.current = seats
  const repeatTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const seatPrice = PLANS[period].seat
  const total = seatPrice * seats
  const yearlyTotal = PLANS.yearly.seat * seats * 12
  const yearlySaved = (PLANS.monthly.seat - PLANS.yearly.seat) * seats * 12

  const setPeriod = React.useCallback(
    (next: Period) => {
      if (next === period) return
      setPeriodState(next)
      if (thumbRef.current) {
        animate(
          thumbRef.current,
          { x: next === "yearly" ? SEG_W : 0 },
          reduced ? { duration: 0 } : SNAPPY
        )
      }
    },
    [period, reduced]
  )

  React.useLayoutEffect(() => {
    if (thumbRef.current) {
      thumbRef.current.style.transform = `translateX(${
        period === "yearly" ? SEG_W : 0
      }px)`
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const bump = React.useCallback(
    (dir: -1 | 1) => {
      const next = Math.min(SEATS.max, Math.max(SEATS.min, seatsRef.current + dir))
      if (next === seatsRef.current) return false
      seatsRef.current = next
      setSeats(next)
      if (!reduced && countRef.current) {
        animate(
          countRef.current,
          { y: [dir * -5, 0], opacity: [0.35, 1] },
          { duration: 0.2, ease: "easeOut" }
        )
      }
      return true
    },
    [reduced]
  )

  const release = React.useCallback(() => {
    if (repeatTimerRef.current) {
      clearTimeout(repeatTimerRef.current)
      repeatTimerRef.current = null
    }
    setHeldDir(null)
  }, [])

  React.useEffect(() => release, [release])

  const hold = React.useCallback(
    (dir: -1 | 1) => {
      release()
      if (!bump(dir)) return
      setHeldDir(dir)
      let gap = 160
      const again = () => {
        if (!bump(dir)) {
          release()
          return
        }
        gap = Math.max(80, gap * 0.85)
        repeatTimerRef.current = setTimeout(again, gap)
      }
      repeatTimerRef.current = setTimeout(again, 420)
    },
    [bump, release]
  )

  const handleSegKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const at = PERIODS.findIndex((p) => tabRefs.current[p] === e.target)
    if (at < 0) return
    const len = PERIODS.length
    let next: number | null = null
    if (e.key === "ArrowRight") next = (at + 1) % len
    else if (e.key === "ArrowLeft") next = (at - 1 + len) % len
    else if (e.key === "Home") next = 0
    else if (e.key === "End") next = len - 1
    if (next === null) return
    e.preventDefault()
    e.stopPropagation()
    const p = PERIODS[next]
    setPeriod(p)
    tabRefs.current[p]?.focus({ preventScroll: true })
  }

  return (
    <div
      className={`pt-card${className ? ` ${className}` : ""}`}
      data-period={period}
    >
      <div className="pt-head">
        <div className="pt-plan">
          <span className="pt-icon" aria-hidden="true">
            <Users className="size-[15px]" strokeWidth={2.2} />
          </span>
          <span className="pt-name">团队版</span>
          <span className="pt-tag">最受欢迎</span>
        </div>

        <div
          className="pt-seg"
          role="tablist"
          aria-label="计费周期"
          onKeyDown={handleSegKeyDown}
        >
          <span ref={thumbRef} className="pt-thumb" aria-hidden="true" />
          <button
            ref={(el) => {
              tabRefs.current.monthly = el
            }}
            type="button"
            role="tab"
            aria-selected={period === "monthly"}
            tabIndex={period === "monthly" ? 0 : -1}
            onClick={() => setPeriod("monthly")}
          >
            月付
          </button>
          <button
            ref={(el) => {
              tabRefs.current.yearly = el
            }}
            type="button"
            role="tab"
            aria-selected={period === "yearly"}
            tabIndex={period === "yearly" ? 0 : -1}
            onClick={() => setPeriod("yearly")}
          >
            年付
          </button>
        </div>
      </div>

      <div
        className="pt-price"
        aria-label={`${seats} 位成员，每月 ${total} 元`}
      >
        <span className="pt-cur">¥</span>
        <OdometerNumber value={total} />
        <span className="pt-per">/月</span>
        <span className="pt-save">省 20%</span>
      </div>

      <div className="pt-caption">
        <span className="c-monthly">按月计费，随时可以取消</span>
        <span className="c-yearly">
          按年计费 ¥{yuan(yearlyTotal)}，每年立省 ¥{yuan(yearlySaved)}
        </span>
      </div>

      <div className="pt-seats">
        <div className="pt-who">
          <b>团队成员</b>
          <small>每人每月 ¥{seatPrice}</small>
        </div>

        <div className="pt-stepper" role="group" aria-label="成员人数">
          <button
            type="button"
            aria-label="减少一位成员"
            aria-disabled={seats <= SEATS.min}
            className={heldDir === -1 ? "is-pressed" : undefined}
            onPointerDown={(e) => {
              if (e.button !== 0) return
              e.preventDefault()
              try {
                e.currentTarget.setPointerCapture(e.pointerId)
              } catch {}
              hold(-1)
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
              if (e.detail === 0) bump(-1)
            }}
          >
            <Minus className="size-3.5" strokeWidth={2.4} />
          </button>

          <span ref={countRef} className="pt-count" aria-live="polite">
            {seats}
          </span>

          <button
            type="button"
            aria-label="增加一位成员"
            aria-disabled={seats >= SEATS.max}
            className={heldDir === 1 ? "is-pressed" : undefined}
            onPointerDown={(e) => {
              if (e.button !== 0) return
              e.preventDefault()
              try {
                e.currentTarget.setPointerCapture(e.pointerId)
              } catch {}
              hold(1)
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onContextMenu={(e) => e.preventDefault()}
            onClick={(e) => {
              if (e.detail === 0) bump(1)
            }}
          >
            <Plus className="size-3.5" strokeWidth={2.4} />
          </button>
        </div>
      </div>

      <button
        type="button"
        className="pt-cta"
        onClick={() =>
          onStartTrial?.({ period, seats, monthlyTotal: total })
        }
      >
        <span>开始 14 天免费试用</span>
        <ArrowRight className="size-4" strokeWidth={2.2} />
      </button>
    </div>
  )
}

export default PriceTicker
