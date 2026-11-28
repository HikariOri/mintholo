/**
 * Faithful TypeScript port of Svelte's `svelte/motion` spring physics.
 * Produces the exact velvety tactile curve, soft-settle return, and
 * dynamic stiffness/damping switching used by pokemon-cards-css.
 */

export interface SpringOpts {
  stiffness?: number
  damping?: number
  precision?: number
}

export interface SpringSetOpts {
  hard?: boolean
  soft?: boolean | number
}

export interface SpringController<T extends Record<string, number>> {
  stiffness: number
  damping: number
  precision: number
  get: () => T
  set: (target: T, opts?: SpringSetOpts) => void
  subscribe: (fn: (value: T) => void) => () => void
  destroy: () => void
}

function tickObject<T extends Record<string, number>>(
  ctx: {
    invMass: number
    dt: number
    stiffness: number
    damping: number
    precision: number
    settled: boolean
  },
  lastValue: T,
  currentValue: T,
  targetValue: T,
): T {
  const next = {} as T
  for (const key of Object.keys(currentValue) as Array<keyof T>) {
    const curr = currentValue[key]
    const last = lastValue[key]
    const target = targetValue[key]
    const delta = target - curr
    const velocity = (curr - last) / (ctx.dt || 1 / 60)
    const spring = ctx.stiffness * delta
    const damper = ctx.damping * velocity
    const acceleration = (spring - damper) * ctx.invMass
    const d = (velocity + acceleration) * ctx.dt

    if (Math.abs(d) < ctx.precision && Math.abs(delta) < ctx.precision) {
      next[key] = target
    } else {
      ctx.settled = false
      next[key] = (curr + d) as T[keyof T]
    }
  }
  return next
}

export function createSpring<T extends Record<string, number>>(
  initial: T,
  opts: SpringOpts = {},
): SpringController<T> {
  let currentValue: T = { ...initial }
  let lastValue: T = { ...initial }
  let targetValue: T = { ...initial }
  let lastTime = 0
  let invMass = 1
  let invMassRecoveryRate = 0
  let rafId: number | null = null
  let destroyed = false

  const listeners = new Set<(v: T) => void>()

  const controller: SpringController<T> = {
    stiffness: opts.stiffness ?? 0.15,
    damping: opts.damping ?? 0.8,
    precision: opts.precision ?? 0.01,
    get: () => currentValue,
    set: (nextTarget: T, setOpts: SpringSetOpts = {}) => {
      if (destroyed) return
      targetValue = { ...nextTarget }

      if (setOpts.hard || (controller.stiffness >= 1 && controller.damping >= 1)) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId)
          rafId = null
        }
        lastTime = performance.now()
        lastValue = { ...nextTarget }
        currentValue = { ...nextTarget }
        for (const fn of listeners) fn(currentValue)
        return
      }

      if (setOpts.soft) {
        const rate = setOpts.soft === true ? 0.5 : Number(setOpts.soft)
        invMassRecoveryRate = 1 / (rate * 60)
        invMass = 0
      }

      if (rafId === null) {
        lastTime = performance.now()
        const loop = (now: number) => {
          if (destroyed) return
          const dt = Math.min((now - lastTime) * 60 / 1000, 4)
          lastTime = now

          invMass = Math.min(invMass + invMassRecoveryRate, 1)

          const ctx = {
            invMass,
            dt,
            stiffness: controller.stiffness,
            damping: controller.damping,
            precision: controller.precision,
            settled: true,
          }

          const nextValue = tickObject(ctx, lastValue, currentValue, targetValue)
          lastValue = currentValue
          currentValue = nextValue

          for (const fn of listeners) fn(currentValue)

          if (ctx.settled) {
            rafId = null
          } else {
            rafId = requestAnimationFrame(loop)
          }
        }
        rafId = requestAnimationFrame(loop)
      }
    },
    subscribe: (fn: (value: T) => void) => {
      listeners.add(fn)
      return () => {
        listeners.delete(fn)
      }
    },
    destroy: () => {
      destroyed = true
      if (rafId !== null) {
        cancelAnimationFrame(rafId)
        rafId = null
      }
      listeners.clear()
    },
  }

  return controller
}
