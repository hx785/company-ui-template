"use client"

import * as React from "react"
import {
  ThinkingOrb as BaseThinkingOrb,
  type OrbSize,
  type OrbState,
  type OrbTheme,
  type ThinkingOrbProps,
} from "thinking-orbs"

export type { OrbSize, OrbState, OrbTheme, ThinkingOrbProps }

export function ThinkingOrb({
  state = "working",
  size = 20,
  theme = "auto",
  ...props
}: ThinkingOrbProps) {
  return <BaseThinkingOrb state={state} size={size} theme={theme} {...props} />
}

export interface ThinkingOrbPillProps {
  state?: OrbState
  label?: React.ReactNode
  size?: OrbSize
  theme?: OrbTheme
  color?: string
  paused?: boolean
  active?: boolean
  onClick?: () => void
  className?: string
}

export function ThinkingOrbPill({
  state = "working",
  label,
  size = 20,
  theme = "dark",
  color,
  paused = false,
  active = false,
  onClick,
  className = "",
}: ThinkingOrbPillProps) {
  const Tag = onClick ? "button" : "span"
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        theme === "dark"
          ? active
            ? "border-[#EA5B18]/70 bg-[#141414] text-white"
            : "border-white/10 bg-[#141414] text-white/80 hover:border-white/25 hover:text-white"
          : active
            ? "border-[#EA5B18] bg-white text-[#141414]"
            : "border-black/10 bg-white text-[#141414]/80 hover:border-black/25 hover:text-[#141414]"
      } ${onClick ? "cursor-pointer" : ""} ${className}`.trim()}
    >
      <BaseThinkingOrb
        state={state}
        size={size}
        theme={theme}
        color={color}
        paused={paused}
        aria-hidden="true"
      />
      {label ? <span>{label}</span> : null}
    </Tag>
  )
}

export default ThinkingOrb
