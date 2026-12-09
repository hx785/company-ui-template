"use client"

import * as React from "react"

import "./particle-loading.css"

const VERTEX_SHADER = `
  precision highp float;

  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec4 aMeta;

  uniform vec2 uResolution;
  uniform float uPixelRatio;
  uniform float uTime;
  uniform float uAssembly;
  uniform float uRotation;
  uniform float uReducedMotion;
  uniform float uPointScale;
  uniform float uPassOpacity;
  uniform vec2 uPointer;

  varying float vAlpha;
  varying float vDepth;
  varying float vShimmer;

  void main() {
    float shortestSide = min(uResolution.x, uResolution.y);
    float logoSize = min(min(shortestSide * 0.68, uResolution.x * 0.56), 540.0);
    vec2 center = vec2(uResolution.x * 0.5, uResolution.y * 0.48);

    vec3 target = vec3(aTarget.xy * logoSize, aTarget.z * logoSize);
    vec3 scatter = vec3(aScatter.xy * uResolution, aScatter.z * 440.0);
    vec3 position = mix(scatter, target, uAssembly);

    float motion = 1.0 - uReducedMotion;
    float assemblyArc = sin(uAssembly * 3.14159265) * motion;
    vec2 scatterDirection = normalize(scatter.xy + vec2(0.001));
    position.xy += vec2(-scatterDirection.y, scatterDirection.x)
      * logoSize * 0.19 * assemblyArc * (0.45 + aMeta.y * 0.55);
    position.z += sin(aMeta.z) * 145.0 * assemblyArc;

    float radialDistance = length(aTarget.xy);
    float wave = (
      sin(uTime * aMeta.w * 2.4 + aMeta.z + aTarget.x * 9.0) * 2.1
      + sin(uTime * 1.8 + aTarget.y * 15.0) * 0.75
      + sin(uTime * 3.0 - radialDistance * 32.0 + aMeta.z * 0.18) * 0.85
    ) * uAssembly * motion;
    float breathing = 1.0 + sin(uTime * 1.25) * 0.012 * motion;
    position.xy *= breathing;
    position.y += wave;

    float rotationY = uRotation * motion;
    float cosineY = cos(rotationY);
    float sineY = sin(rotationY);
    float rotatedX = position.x * cosineY - position.z * sineY;
    float rotatedZ = position.x * sineY + position.z * cosineY;
    float rotatedY = position.y;
    float depth = rotatedZ;
    float perspective = 760.0 / max(460.0, 760.0 + depth);

    vec2 pointerPosition = vec2(uPointer.x * uResolution.x * 0.5, uPointer.y * uResolution.y * 0.5);
    vec2 projectedPosition = vec2(rotatedX, -rotatedY) * perspective;
    vec2 pointerDelta = projectedPosition - pointerPosition;
    float pointerDistance = length(pointerDelta);
    float pointerInfluence = exp(-pointerDistance / 72.0);
    vec2 pointerDirection = normalize(-pointerDelta + vec2(0.001));
    float ripple = sin(pointerDistance * 0.10 - uTime * 2.2) * pointerInfluence;
    float pointerOffset = pointerInfluence * 1.8 + ripple * 0.8;
    position.x += pointerDirection.x * pointerOffset / max(perspective, 0.5);
    position.y -= pointerDirection.y * pointerOffset / max(perspective, 0.5);
    position.z += ripple * 3.0;

    rotatedX = position.x * cosineY - position.z * sineY;
    rotatedZ = position.x * sineY + position.z * cosineY;
    rotatedY = position.y;
    depth = rotatedZ;
    perspective = 760.0 / max(460.0, 760.0 + depth);

    vec2 screenPosition = center + vec2(rotatedX, -rotatedY) * perspective;
    vec2 clipPosition = vec2(
      screenPosition.x / uResolution.x * 2.0 - 1.0,
      1.0 - screenPosition.y / uResolution.y * 2.0
    );

    gl_Position = vec4(clipPosition, 0.0, 1.0);
    gl_PointSize = max(1.3, aMeta.x * 2.0 * perspective * uPixelRatio * uPointScale);
    vAlpha = aMeta.y * min(1.0, 0.18 + uAssembly * 1.05) * uPassOpacity;
    vDepth = clamp(0.5 + depth / 700.0, 0.0, 1.0);
    vShimmer = 0.90 + 0.10 * sin(uTime * (1.15 + aMeta.w * 0.55) + aMeta.z);
  }
`

const FRAGMENT_SHADER = `
  precision mediump float;
  varying float vAlpha;
  varying float vDepth;
  varying float vShimmer;

  void main() {
    float distanceToCenter = length(gl_PointCoord - vec2(0.5)) * 2.0;
    if (distanceToCenter > 1.0) discard;
    float core = 1.0 - smoothstep(0.42, 0.60, distanceToCenter);
    float glow = 1.0 - smoothstep(0.50, 1.0, distanceToCenter);
    float alpha = (core * 0.92 + glow * 0.10) * vAlpha * vShimmer;
    vec3 warmWhite = vec3(1.0, 0.94, 0.90);
    vec3 color = mix(warmWhite, vec3(1.0), 0.55 + vDepth * 0.45);
    gl_FragColor = vec4(color, alpha);
  }
`

const randRange = (min: number, max: number) =>
  min + Math.random() * (max - min)

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * t))

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    const tmp = arr[i]
    arr[i] = arr[j]
    arr[j] = tmp
  }
  return arr
}

interface SamplePoint {
  x: number
  y: number
  edge: boolean
}

interface UniformLocations {
  resolution: WebGLUniformLocation | null
  pixelRatio: WebGLUniformLocation | null
  time: WebGLUniformLocation | null
  assembly: WebGLUniformLocation | null
  rotation: WebGLUniformLocation | null
  reducedMotion: WebGLUniformLocation | null
  pointScale: WebGLUniformLocation | null
  passOpacity: WebGLUniformLocation | null
  pointer: WebGLUniformLocation | null
}

/** Browser-only WebGL particle renderer. Call destroy() when removing the canvas. */
export class NjLogoParticleRenderer {
  private canvas: HTMLCanvasElement
  private logoSource: string
  private reducedMotion: boolean

  private gl: WebGLRenderingContext | null = null
  private program: WebGLProgram | null = null
  private uniforms: UniformLocations | null = null
  private targetBuffer: WebGLBuffer | null = null
  private scatterBuffer: WebGLBuffer | null = null
  private metaBuffer: WebGLBuffer | null = null
  private vertexCount = 0
  private animationFrame = 0
  private viewportWidth = 1
  private viewportHeight = 1
  private pixelRatio = 1
  private lastFrameTime = 0
  private sceneTime = 0
  private assembleElapsed = 0
  private rotationAngle = 0
  private destroyed = false
  private running = false
  private pointerTargetX = 0
  private pointerTargetY = 0
  private pointerX = 0
  private pointerY = 0

  constructor(
    canvas: HTMLCanvasElement,
    logoSource: string,
    reducedMotion: boolean
  ) {
    this.canvas = canvas
    this.logoSource = logoSource
    this.reducedMotion = reducedMotion
  }

  private renderFrame = (now: number) => {
    if (
      !this.running ||
      !this.gl ||
      !this.program ||
      !this.uniforms ||
      !this.vertexCount
    ) {
      return
    }
    const dt = this.lastFrameTime
      ? Math.min((now - this.lastFrameTime) / 1000, 0.05)
      : 0
    this.lastFrameTime = now
    this.sceneTime += dt

    const lerp = Math.min(1, dt * 7)
    this.pointerX += (this.pointerTargetX - this.pointerX) * lerp
    this.pointerY += (this.pointerTargetY - this.pointerY) * lerp

    this.assembleElapsed += dt
    if (this.assembleElapsed > 2.25 + 0.7) {
      this.rotationAngle += dt * 0.24
    }

    const assembly = this.reducedMotion
      ? 1
      : easeOutExpo(Math.min(1, this.assembleElapsed / 2.25))

    const gl = this.gl
    const u = this.uniforms
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.useProgram(this.program)
    gl.uniform2f(u.resolution, this.viewportWidth, this.viewportHeight)
    gl.uniform1f(u.pixelRatio, this.pixelRatio)
    gl.uniform1f(u.time, this.sceneTime)
    gl.uniform1f(u.assembly, assembly)
    gl.uniform1f(u.rotation, this.rotationAngle)
    gl.uniform1f(u.reducedMotion, this.reducedMotion ? 1 : 0)
    gl.uniform2f(u.pointer, this.pointerX, this.pointerY)

    gl.uniform1f(u.pointScale, 2.25)
    gl.uniform1f(u.passOpacity, 0.028)
    gl.drawArrays(gl.POINTS, 0, this.vertexCount)

    gl.uniform1f(u.pointScale, 1)
    gl.uniform1f(u.passOpacity, 1)
    gl.drawArrays(gl.POINTS, 0, this.vertexCount)

    this.animationFrame = requestAnimationFrame(this.renderFrame)
  }

  async initialize(): Promise<void> {
    this.gl = this.canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      premultipliedAlpha: false,
      powerPreference: "high-performance",
    })
    if (!this.gl) throw new Error("WebGL is not supported")

    const points = await this.sampleLogo()
    if (this.destroyed) return
    if (!points.length) throw new Error("Logo contains no visible sample points")

    this.program = this.createProgram()
    this.gl.useProgram(this.program)
    this.vertexCount = points.length

    const targetData = new Float32Array(this.vertexCount * 3)
    const metaData = new Float32Array(this.vertexCount * 4)
    points.forEach((pt, idx) => {
      const i3 = idx * 3
      const ny = Math.min(1, Math.abs(pt.y) / 0.46)
      const spreadZ = 0.14 * Math.sqrt(Math.max(0.2, 1 - ny ** 2))
      targetData[i3] = pt.x
      targetData[i3 + 1] = pt.y
      targetData[i3 + 2] = randRange(-spreadZ, spreadZ)

      const i4 = idx * 4
      metaData[i4] = pt.edge ? randRange(0.82, 1.42) : randRange(0.62, 1.16)
      metaData[i4 + 1] = pt.edge
        ? randRange(0.86, 1)
        : randRange(0.68, 0.96)
      metaData[i4 + 2] = randRange(0, Math.PI * 2)
      metaData[i4 + 3] = randRange(0.72, 1.45)
    })

    this.targetBuffer = this.bindAttribute(
      "aTarget",
      3,
      targetData,
      this.gl.STATIC_DRAW
    )
    this.scatterBuffer = this.bindAttribute(
      "aScatter",
      3,
      this.makeScatterData(),
      this.gl.DYNAMIC_DRAW
    )
    this.metaBuffer = this.bindAttribute(
      "aMeta",
      4,
      metaData,
      this.gl.STATIC_DRAW
    )

    this.uniforms = {
      resolution: this.gl.getUniformLocation(this.program, "uResolution"),
      pixelRatio: this.gl.getUniformLocation(this.program, "uPixelRatio"),
      time: this.gl.getUniformLocation(this.program, "uTime"),
      assembly: this.gl.getUniformLocation(this.program, "uAssembly"),
      rotation: this.gl.getUniformLocation(this.program, "uRotation"),
      reducedMotion: this.gl.getUniformLocation(
        this.program,
        "uReducedMotion"
      ),
      pointScale: this.gl.getUniformLocation(this.program, "uPointScale"),
      passOpacity: this.gl.getUniformLocation(this.program, "uPassOpacity"),
      pointer: this.gl.getUniformLocation(this.program, "uPointer"),
    }

    this.gl.clearColor(0, 0, 0, 0)
    this.gl.disable(this.gl.DEPTH_TEST)
    this.gl.enable(this.gl.BLEND)
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }

  resize(width: number, height: number): void {
    this.viewportWidth = Math.max(1, width)
    this.viewportHeight = Math.max(1, height)
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
    const cw = Math.round(this.viewportWidth * this.pixelRatio)
    const ch = Math.round(this.viewportHeight * this.pixelRatio)
    if (this.canvas.width !== cw || this.canvas.height !== ch) {
      this.canvas.width = cw
      this.canvas.height = ch
      this.canvas.style.width = `${this.viewportWidth}px`
      this.canvas.style.height = `${this.viewportHeight}px`
      this.gl?.viewport(0, 0, cw, ch)
    }
  }

  reassemble(): void {
    if (this.gl && this.scatterBuffer) {
      this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.scatterBuffer)
      this.gl.bufferData(
        this.gl.ARRAY_BUFFER,
        this.makeScatterData(),
        this.gl.DYNAMIC_DRAW
      )
    }
    this.assembleElapsed = 0
    this.rotationAngle = 0
  }

  setPointer(normalizedX: number, normalizedY: number): void {
    this.pointerTargetX = Math.max(-1, Math.min(1, Number(normalizedX) || 0))
    this.pointerTargetY = Math.max(-1, Math.min(1, Number(normalizedY) || 0))
  }

  clearPointer(): void {
    this.pointerTargetX = 0
    this.pointerTargetY = 0
  }

  start(): void {
    if (this.running || !this.gl) return
    this.running = true
    this.lastFrameTime = performance.now()
    this.animationFrame = requestAnimationFrame(this.renderFrame)
  }

  pause(): void {
    this.running = false
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame)
      this.animationFrame = 0
    }
  }

  destroy(): void {
    this.destroyed = true
    this.pause()
    if (this.gl) {
      if (this.targetBuffer) this.gl.deleteBuffer(this.targetBuffer)
      if (this.scatterBuffer) this.gl.deleteBuffer(this.scatterBuffer)
      if (this.metaBuffer) this.gl.deleteBuffer(this.metaBuffer)
      if (this.program) this.gl.deleteProgram(this.program)
      this.targetBuffer = null
      this.scatterBuffer = null
      this.metaBuffer = null
      this.program = null
      this.uniforms = null
      this.gl = null
    }
  }

  private getParticleCount(): number {
    return this.viewportWidth < 640 ? 10000 : 18000
  }

  private async sampleLogo(): Promise<SamplePoint[]> {
    const img = new Image()
    img.decoding = "async"
    img.crossOrigin = "anonymous"
    img.src = this.logoSource
    await img.decode()

    const offscreen = document.createElement("canvas")
    offscreen.width = 512
    offscreen.height = 512
    const ctx = offscreen.getContext("2d", { willReadFrequently: true })
    if (!ctx) return []
    ctx.drawImage(img, 0, 0, 512, 512)
    const data = ctx.getImageData(0, 0, 512, 512).data

    const isOpaque = (x: number, y: number) =>
      x >= 0 && x < 512 && y >= 0 && y < 512 && data[(y * 512 + x) * 4 + 3] > 80

    const edges: SamplePoint[] = []
    const interior: SamplePoint[] = []

    for (let y = 2; y < 510; y += 2) {
      for (let x = 2; x < 510; x += 2) {
        if (!isOpaque(x, y)) continue
        const edge =
          !isOpaque(x - 2, y) ||
          !isOpaque(x + 2, y) ||
          !isOpaque(x, y - 2) ||
          !isOpaque(x, y + 2)
        const pt: SamplePoint = {
          x: (x - 256 + randRange(-0.68, 0.68)) / 512,
          y: (256 - y + randRange(-0.68, 0.68)) / 512,
          edge,
        }
        if (edge) edges.push(pt)
        else interior.push(pt)
      }
    }

    const total = this.getParticleCount()
    const pickedEdges = shuffle(edges).slice(0, total)
    const remaining = Math.max(0, total - pickedEdges.length)
    return shuffle([...pickedEdges, ...shuffle(interior).slice(0, remaining)])
  }

  private compileShader(type: number, source: string): WebGLShader {
    if (!this.gl) throw new Error("WebGL context unavailable")
    const shader = this.gl.createShader(type)
    if (!shader) throw new Error("Unable to create WebGL shader")
    this.gl.shaderSource(shader, source)
    this.gl.compileShader(shader)
    if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
      const log =
        this.gl.getShaderInfoLog(shader) || "Unknown shader compile error"
      this.gl.deleteShader(shader)
      throw new Error(log)
    }
    return shader
  }

  private createProgram(): WebGLProgram {
    if (!this.gl) throw new Error("WebGL context unavailable")
    const vs = this.compileShader(this.gl.VERTEX_SHADER, VERTEX_SHADER)
    const fs = this.compileShader(this.gl.FRAGMENT_SHADER, FRAGMENT_SHADER)
    const program = this.gl.createProgram()
    if (!program) throw new Error("Unable to create WebGL program")
    this.gl.attachShader(program, vs)
    this.gl.attachShader(program, fs)
    this.gl.linkProgram(program)
    this.gl.deleteShader(vs)
    this.gl.deleteShader(fs)
    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
      const log =
        this.gl.getProgramInfoLog(program) || "Unknown WebGL link error"
      this.gl.deleteProgram(program)
      throw new Error(log)
    }
    return program
  }

  private bindAttribute(
    name: string,
    size: number,
    data: Float32Array,
    usage: number
  ): WebGLBuffer | null {
    if (!this.gl || !this.program) return null
    const buffer = this.gl.createBuffer()
    const location = this.gl.getAttribLocation(this.program, name)
    if (!buffer || location < 0) {
      throw new Error(`Unable to bind particle attribute: ${name}`)
    }
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, buffer)
    this.gl.bufferData(this.gl.ARRAY_BUFFER, data, usage)
    this.gl.enableVertexAttribArray(location)
    this.gl.vertexAttribPointer(location, size, this.gl.FLOAT, false, 0, 0)
    return buffer
  }

  private makeScatterData(): Float32Array {
    const arr = new Float32Array(this.vertexCount * 3)
    for (let i = 0; i < this.vertexCount; i += 1) {
      const angle = Math.random() * Math.PI * 2
      const radius = Math.sqrt(Math.random()) * randRange(0.34, 0.44)
      const squash = randRange(0.82, 0.94)
      const idx = i * 3
      arr[idx] = Math.cos(angle) * radius
      arr[idx + 1] = Math.sin(angle) * radius * squash
      arr[idx + 2] = randRange(-1, 1)
    }
    return arr
  }
}

export interface ParticleLoadingProps {
  progress?: number | string
  active?: boolean
  logoSrc?: string
  label?: string
  tips?: string[]
  tipInterval?: number
  overlay?: boolean
  onReady?: () => void
  onError?: (error: unknown) => void
  className?: string
  style?: React.CSSProperties
}

export interface ParticleLoadingHandle {
  reassemble: () => void
}

export const ParticleLoading = React.forwardRef<
  ParticleLoadingHandle,
  ParticleLoadingProps
>(function ParticleLoading(
  {
    progress = 0,
    active = true,
    logoSrc = "/particle-logo.png",
    label = "加载进度",
    tips = [],
    tipInterval = 4200,
    overlay = false,
    onReady,
    onError,
    className = "",
    style,
  },
  ref
) {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const rendererRef = React.useRef<NjLogoParticleRenderer | null>(null)

  const [tipIndex, setTipIndex] = React.useState(0)
  const [fallback, setFallback] = React.useState(false)

  const activeRef = React.useRef(active)
  activeRef.current = active
  const onReadyRef = React.useRef(onReady)
  onReadyRef.current = onReady
  const onErrorRef = React.useRef(onError)
  onErrorRef.current = onError

  const clampedProgress = React.useMemo(() => {
    const n = Number(progress)
    return Number.isFinite(n) ? Math.min(100, Math.max(0, Math.round(n))) : 0
  }, [progress])

  const currentTip = tips.length ? tips[tipIndex % tips.length] : ""

  React.useImperativeHandle(
    ref,
    () => ({
      reassemble: () => rendererRef.current?.reassemble(),
    }),
    []
  )

  const syncPlayback = React.useCallback(() => {
    if (activeRef.current && !document.hidden) {
      rendererRef.current?.start()
    } else {
      rendererRef.current?.pause()
    }
  }, [])

  React.useEffect(() => {
    syncPlayback()
  }, [active, syncPlayback])

  // WebGL initialization & ResizeObserver
  React.useEffect(() => {
    const canvas = canvasRef.current
    const stage = stageRef.current
    if (!canvas || !stage) return

    let disposed = false
    setFallback(false)

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

    const renderer = new NjLogoParticleRenderer(canvas, logoSrc, reducedMotion)
    rendererRef.current = renderer

    const handleResize = () => {
      const rect = stage.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        renderer.resize(rect.width, rect.height)
      }
    }
    handleResize()

    const ro = new ResizeObserver(handleResize)
    ro.observe(stage)

    document.addEventListener("visibilitychange", syncPlayback)

    renderer
      .initialize()
      .then(() => {
        if (disposed) return
        handleResize()
        syncPlayback()
        onReadyRef.current?.()
      })
      .catch((err) => {
        renderer.destroy()
        if (disposed) return
        setFallback(true)
        onErrorRef.current?.(err)
      })

    return () => {
      disposed = true
      ro.disconnect()
      document.removeEventListener("visibilitychange", syncPlayback)
      renderer.destroy()
      if (rendererRef.current === renderer) {
        rendererRef.current = null
      }
    }
  }, [logoSrc, syncPlayback])

  // Tip rotation
  const tipsKey = tips.join("\n")
  React.useEffect(() => {
    setTipIndex(0)
    if (tips.length <= 1) return
    const intervalMs = Math.max(500, Number(tipInterval) || 4200)
    const id = setInterval(() => {
      if (activeRef.current && !document.hidden) {
        setTipIndex((prev) => (prev + 1) % tips.length)
      }
    }, intervalMs)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tipsKey, tipInterval])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const renderer = rendererRef.current
    const stage = stageRef.current
    if (!renderer || !active || !stage) return
    const rect = stage.getBoundingClientRect()
    if (!rect.width || !rect.height) return

    const logoSize = Math.min(
      Math.min(Math.min(rect.width, rect.height) * 0.68, rect.width * 0.56),
      540
    )
    const dx = e.clientX - rect.left - rect.width * 0.5
    const dy = e.clientY - rect.top - rect.height * 0.48
    const rx = Math.max(1, logoSize * 0.56)
    const ry = Math.max(1, logoSize * 0.48)
    if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) > 1) {
      renderer.clearPointer()
      return
    }
    renderer.setPointer((dx / rect.width) * 2, (dy / rect.height) * 2)
  }

  const handlePointerLeave = () => {
    rendererRef.current?.clearPointer()
  }

  return (
    <div
      className={`particle-loading${overlay ? " particle-loading--overlay" : ""}${className ? ` ${className}` : ""}`}
      role="status"
      aria-live="polite"
      aria-label={`${label} ${clampedProgress}%`}
      style={style}
    >
      <div
        ref={stageRef}
        className="particle-loading__stage"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <canvas ref={canvasRef} className="particle-loading__canvas" />
        {fallback ? (
          <img
            className="particle-loading__fallback"
            src={logoSrc}
            alt=""
          />
        ) : null}
      </div>

      <div className="particle-loading__status">
        <div className="particle-loading__progress-row">
          <span>{label}</span>
          <strong>{clampedProgress}%</strong>
        </div>
        <div className="particle-loading__meter" aria-hidden="true">
          <span style={{ width: `${clampedProgress}%` }} />
        </div>
        {currentTip ? (
          <p key={tipIndex} className="particle-loading__tip">
            {currentTip}
          </p>
        ) : null}
      </div>
    </div>
  )
})

export default ParticleLoading
