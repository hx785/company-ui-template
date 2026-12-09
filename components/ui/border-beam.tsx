"use client"

import * as React from "react"
import { RotateCw, Sparkles, Square } from "lucide-react"

import "./border-beam.css"

export type BorderBeamStatus = "running" | "done" | "stopped" | "idle"

const LEN = 220
const LAP = 3.2
const CLOSE = 0.7

const LAYERS = {
  bloom: [[30, 1, 0.5]] as const,
  glow: [
    [7, 1, 0.5],
    [4, 0.55, 0.75],
  ] as const,
  core: [
    [1.6, 1, 0.45],
    [1.6, 0.62, 0.75],
    [1.8, 0.3, 1],
  ] as const,
  head: [[1.6, 0.12, 0.6]] as const,
}

const ease = (from: number, to: number, dt: number, tau: number) =>
  from + (to - from) * (1 - Math.exp(-dt / tau))

const outCubic = (t: number) => 1 - (1 - t) ** 3

function buildRoundedRectPath(W: number, H: number, R: number) {
  const inset = 0.75
  const x0 = inset
  const y0 = inset
  const x1 = Math.max(inset + 2, W - inset)
  const y1 = Math.max(inset + 2, H - inset)
  const r = Math.max(1, Math.min(R - inset, (W - inset * 2) / 2, (H - inset * 2) / 2))
  const d = `M ${W / 2} ${y0} H ${x1 - r} A ${r} ${r} 0 0 1 ${x1} ${y0 + r} V ${y1 - r} A ${r} ${r} 0 0 1 ${x1 - r} ${y1} H ${x0 + r} A ${r} ${r} 0 0 1 ${x0} ${y1 - r} V ${y0 + r} A ${r} ${r} 0 0 1 ${x0 + r} ${y0} Z`
  const perimeter =
    2 * Math.max(0, W - 2 * r) + 2 * Math.max(0, H - 2 * r) + 2 * Math.PI * r
  return { d, r, perimeter }
}

function atBottom(x: number, W: number, H: number, r: number, perimeter: number) {
  if (!perimeter) return 500
  return (
    ((W / 2 -
      r +
      (Math.PI * r) / 2 +
      (H - 2 * r) +
      (Math.PI * r) / 2 +
      (W - r - x)) /
      perimeter) *
    1000
  )
}

export interface BorderBeamProps {
  status?: BorderBeamStatus
  radius?: number
  startFromX?: number
  initialPos?: number
  className?: string
}

export function BorderBeam({
  status = "running",
  radius = 22,
  startFromX,
  initialPos = 160,
  className = "",
}: BorderBeamProps) {
  const uid = React.useId().replace(/:/g, "")
  const gradId = `border-beam-${uid}`

  const haloRef = React.useRef<HTMLDivElement>(null)
  const [box, setBox] = React.useState({ w: 332, h: 208 })

  const haloSvgRef = React.useRef<SVGSVGElement>(null)
  const bloomSvgRef = React.useRef<SVGSVGElement>(null)
  const glowSvgRef = React.useRef<SVGSVGElement>(null)
  const coreSvgRef = React.useRef<SVGSVGElement>(null)
  const headSvgRef = React.useRef<SVGSVGElement>(null)

  const haloPathsRef = React.useRef<(SVGPathElement | null)[]>([])
  const bloomPathsRef = React.useRef<(SVGPathElement | null)[]>([])
  const glowPathsRef = React.useRef<(SVGPathElement | null)[]>([])
  const corePathsRef = React.useRef<(SVGPathElement | null)[]>([])
  const headPathsRef = React.useRef<(SVGPathElement | null)[]>([])

  const statusRef = React.useRef<BorderBeamStatus>(status)
  const prevStatusRef = React.useRef<BorderBeamStatus>(status)

  const geom = React.useMemo(
    () => buildRoundedRectPath(box.w, box.h, radius),
    [box.w, box.h, radius]
  )
  const geomRef = React.useRef(geom)
  geomRef.current = geom
  const boxRef = React.useRef(box)
  boxRef.current = box

  const stateRef = React.useRef({
    pos: initialPos,
    len: LEN,
    lit: status === "running" ? 1 : 0,
    litTo: status === "running" ? 1 : 0,
    closing: -1,
    tail: 0,
    flash: 0,
  })

  // Measure host element via ResizeObserver
  React.useLayoutEffect(() => {
    const parent = haloRef.current?.parentElement
    if (!parent) return
    const update = () => {
      const w = parent.clientWidth
      const h = parent.clientHeight
      if (w > 0 && h > 0) setBox({ w, h })
    }
    update()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(update)
    ro.observe(parent)
    return () => ro.disconnect()
  }, [])

  // Handle status transitions (running -> done closes the loop; running -> stopped dims directly)
  React.useEffect(() => {
    const prev = prevStatusRef.current
    prevStatusRef.current = status
    statusRef.current = status

    const st = stateRef.current
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    if (status === "running" && prev !== "running") {
      st.closing = -1
      st.flash = 0
      st.len = LEN
      const { w, h } = boxRef.current
      const { r, perimeter } = geomRef.current
      const sx = startFromX ?? w - 66
      st.pos = atBottom(sx, w, h, r, perimeter)
      st.lit = 0
      st.litTo = 1
    } else if (status === "done" && prev === "running") {
      if (reduced) {
        st.litTo = 0
      } else {
        st.closing = 0
        st.tail = st.pos - st.len
      }
    } else if (status === "stopped" || status === "idle") {
      st.closing = -1
      st.litTo = 0
    }
  }, [status, startFromX])

  // Animation loop
  React.useEffect(() => {
    let rafId = 0
    let last = performance.now()

    const draw = () => {
      const st = stateRef.current
      const strength = Math.min(1, st.lit * (1 + st.flash * 0.6))
      const groups: {
        el: SVGSVGElement | null
        paths: (SVGPathElement | null)[]
        layers: readonly (readonly [number, number, number])[]
      }[] = [
        { el: haloSvgRef.current, paths: haloPathsRef.current, layers: LAYERS.bloom },
        { el: bloomSvgRef.current, paths: bloomPathsRef.current, layers: LAYERS.bloom },
        { el: glowSvgRef.current, paths: glowPathsRef.current, layers: LAYERS.glow },
        { el: coreSvgRef.current, paths: corePathsRef.current, layers: LAYERS.core },
        { el: headSvgRef.current, paths: headPathsRef.current, layers: LAYERS.head },
      ]

      for (const g of groups) {
        g.paths.forEach((p, i) => {
          if (!p) return
          const [, lenK] = g.layers[i]
          const l = Math.min(1000, Math.max(0.01, st.len * lenK))
          p.setAttribute("stroke-dasharray", `${l} ${Math.max(0, 1000 - l)}`)
          p.setAttribute("stroke-dashoffset", String(-(st.pos - l)))
        })
        if (g.el) g.el.style.opacity = String(strength)
      }
    }

    const tick = (now: number) => {
      const dt = Math.min(64, Math.max(0, now - last))
      last = now
      const s = dt / 1000
      const st = stateRef.current
      const curStatus = statusRef.current
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

      if (st.closing >= 0) {
        st.closing += s
        const u = outCubic(Math.min(1, st.closing / CLOSE))
        st.len = LEN + (1000 - LEN) * u
        st.pos = st.tail + st.len
        if (st.closing >= CLOSE) {
          st.flash = 1
          st.litTo = 0
          st.closing = -1
        }
      } else if (curStatus === "running" && !reduced) {
        st.pos = (st.pos + (1000 / LAP) * s) % 1000
      }

      st.flash = ease(st.flash, 0, dt, 260)
      st.lit = ease(
        st.lit,
        st.litTo,
        dt,
        st.litTo > st.lit ? 160 : curStatus === "stopped" ? 90 : 420
      )

      draw()
      rafId = requestAnimationFrame(tick)
    }

    draw()
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const renderSvg = (
    cls: string,
    svgRef: React.RefObject<SVGSVGElement | null>,
    pathsRef: React.MutableRefObject<(SVGPathElement | null)[]>,
    layers: readonly (readonly [number, number, number])[],
    options?: { withDefs?: boolean; strokeOverride?: string }
  ) => (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${box.w} ${box.h}`}
      className={`border-beam__svg${cls ? ` ${cls}` : ""}`}
      aria-hidden="true"
    >
      {options?.withDefs ? (
        <defs>
          <linearGradient
            id={gradId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2={box.w}
            y2={box.h}
          >
            <stop offset="0" stopColor="#5b8cff" />
            <stop offset="0.32" stopColor="#9b6bff" />
            <stop offset="0.6" stopColor="#ff5fa8" />
            <stop offset="0.82" stopColor="#ffb05c" />
            <stop offset="1" stopColor="#b56bff" />
          </linearGradient>
        </defs>
      ) : null}
      {layers.map(([width, , opacity], idx) => (
        <path
          key={idx}
          ref={(el) => {
            pathsRef.current[idx] = el
          }}
          d={geom.d}
          pathLength={1000}
          stroke={options?.strokeOverride ?? `url(#${gradId})`}
          strokeWidth={width}
          strokeOpacity={opacity}
        />
      ))}
    </svg>
  )

  return (
    <>
      <div ref={haloRef} className={`border-beam__halo ${className}`.trim()}>
        {renderSvg("", haloSvgRef, haloPathsRef, LAYERS.bloom, {
          withDefs: true,
        })}
      </div>
      <div className="border-beam__clip">
        {renderSvg(
          "border-beam__svg--bloom",
          bloomSvgRef,
          bloomPathsRef,
          LAYERS.bloom
        )}
        {renderSvg(
          "border-beam__svg--glow",
          glowSvgRef,
          glowPathsRef,
          LAYERS.glow
        )}
        {renderSvg("", coreSvgRef, corePathsRef, LAYERS.core)}
        {renderSvg("", headSvgRef, headPathsRef, LAYERS.head, {
          strokeOverride: "#fff",
        })}
      </div>
    </>
  )
}

const DEMO_LINES = [
  "导出太慢是头号抱怨，41 条提到",
  "新用户找不到分享入口",
  "深色模式下图表看不清",
]
const THINK = 1.0
const RATE = 20
const PAUSE = 0.3
const STARTS = DEMO_LINES.reduce<number[]>((acc, line, i) => {
  acc.push(
    i === 0 ? THINK : acc[i - 1] + [...DEMO_LINES[i - 1]].length / RATE + PAUSE
  )
  return acc
}, [])
const DONE_TIME =
  STARTS[2] + [...DEMO_LINES[2]].length / RATE + 0.2
const REST_CLOCK = STARTS[1] - 0.08

export function BorderBeamDemo() {
  const [run, setRun] = React.useState<"running" | "done" | "stopped">(
    "running"
  )
  const [clock, setClock] = React.useState(REST_CLOCK)

  React.useEffect(() => {
    if (run !== "running") return
    let rafId = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setClock((prev) => {
        const next = prev + dt
        if (next >= DONE_TIME) {
          setRun("done")
          return DONE_TIME
        }
        return next
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [run])

  const start = () => {
    setClock(0)
    setRun("running")
  }

  const stop = () => {
    setRun("stopped")
  }

  const toggle = () => {
    if (run === "running") stop()
    else start()
  }

  let lastVisibleLine = -1
  const renderedRows = DEMO_LINES.map((line, i) => {
    const chars = [...line]
    const t = clock - STARTS[i]
    const n = t < 0 ? -1 : Math.min(chars.length, Math.floor(t * RATE))
    if (n >= 0) lastVisibleLine = i
    return {
      text: n < 0 ? "" : chars.slice(0, n).join(""),
      isEmpty: n < 0,
    }
  })

  return (
    <div
      className="border-beam-card relative h-[208px] w-[332px]"
      data-run={run}
    >
      <BorderBeam status={run} radius={22} />

      <div className="relative z-10 flex h-full flex-col px-5 pt-[18px] pb-4">
        <div className="flex h-5 items-center gap-[7px] text-[13px] font-semibold">
          <Sparkles className="size-[15px] text-[#b9a2ff]" />
          <span>AI 摘要</span>
          <span
            className="ml-auto flex items-center gap-1.5 text-xs font-medium text-[#9a9aa2] tabular-nums"
            role="status"
          >
            <i className="border-beam-demo__dot" />
            <span>
              {run === "running"
                ? `生成中 ${clock.toFixed(1)}s`
                : run === "done"
                  ? `已完成 · ${DONE_TIME.toFixed(1)}s`
                  : "已停止"}
            </span>
          </span>
        </div>

        <div className="mt-2 text-[12.5px] leading-[18px] text-[#8e8e96]">
          总结本周 128 条用户反馈
        </div>

        <ol className="mt-3 list-none space-y-0 p-0">
          {renderedRows.map((row, i) => (
            <li
              key={i}
              className="relative flex h-[23px] gap-[9px] text-[13.5px] leading-[23px] text-[#ececef]"
            >
              <b
                className={`w-[10px] flex-none font-medium text-[#6b6b73] tabular-nums transition-opacity duration-200 ${
                  row.isEmpty ? "opacity-0" : "opacity-100"
                }`}
              >
                {i + 1}
              </b>
              <span
                className={`whitespace-nowrap transition-opacity duration-200 ${
                  run === "stopped" ? "opacity-50" : "opacity-100"
                }`}
              >
                {row.text}
                {run === "running" && lastVisibleLine === i ? (
                  <span className="border-beam-demo__caret" />
                ) : null}
              </span>
              <span
                className={`border-beam-demo__sk ${
                  !row.isEmpty || run !== "running" ? "opacity-0" : "opacity-100"
                }`}
                style={{ width: [150, 120, 170][i] }}
              />
            </li>
          ))}
        </ol>

        <div className="mt-auto flex items-center">
          <span className="text-xs text-[#6b6b73]">
            {run === "done"
              ? "3 条结论"
              : run === "stopped"
                ? "已保留生成的部分"
                : ""}
          </span>
          <button
            type="button"
            onClick={toggle}
            aria-label={run === "running" ? "停止生成" : "重新生成"}
            className="ml-auto flex h-8 cursor-pointer items-center gap-[5px] rounded-full bg-[#1f1f23] pr-[13px] pl-[10px] text-[12.5px] font-medium text-[#ececef] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09)] transition-[transform,background-color] duration-150 hover:bg-[#28282d] active:scale-95"
          >
            {run === "running" ? (
              <Square className="size-3 fill-current" />
            ) : (
              <RotateCw className="size-3.5" />
            )}
            <span>{run === "running" ? "停止" : "重新生成"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default BorderBeam
