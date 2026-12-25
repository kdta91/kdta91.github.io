// Gallopwood: a short flight through the sky rings, drawn on a canvas. The
// horse is cut from a real capture of the game; the rest is a few shapes in
// the game's colours. Like the game, there is no way to lose.
const H = 360 // world height; the width follows the stage's shape
const RINGS = 10
const GAP = 330
const SPEED = 185
const RING_R = 66
const HORSE_X = 150
const TOP = 60
const BOTTOM = 270

export default async function init(root, { motion }) {
  const stage = root.querySelector(".gw-stage")
  const canvas = root.querySelector("canvas")
  const ctx = canvas.getContext("2d")
  const button = root.querySelector("#gw-start")
  const count = root.querySelector(".gw-count")
  const live = root.querySelector(".gw-live")

  const horse = new Image()
  horse.src = "media/gallopwood-flyer.webp"
  await horse.decode()

  let W = 640
  let scale = 1
  let flying = false
  let holding = false
  let raf = 0
  let last = 0
  let x = 0 // distance flown
  let y = 175
  let vy = 0
  let through = 0
  let rings = []
  let sparks = []

  const say = (text) => {
    live.textContent = ""
    setTimeout(() => (live.textContent = text), 30)
  }
  const plural = (n) => `${n} ring${n === 1 ? "" : "s"}`

  function layRings() {
    let at = 175
    rings = Array.from({ length: RINGS }, (_, i) => {
      if (i) at = Math.max(100, Math.min(235, at + (Math.random() * 2 - 1) * 95))
      return { x: 420 + i * GAP, y: i ? at : 150, state: "ahead" }
    })
  }

  // ── Drawing ───────────────────────────────────────────────────────────
  function blob(cx, cy, s) {
    ctx.beginPath()
    ctx.arc(cx, cy, 16 * s, 0, 7)
    ctx.arc(cx + 20 * s, cy - 8 * s, 21 * s, 0, 7)
    ctx.arc(cx + 43 * s, cy, 16 * s, 0, 7)
    ctx.fill()
  }

  function hills(base, amp, period, shift, color) {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.moveTo(0, H)
    for (let i = 0; i <= W + 16; i += 16) {
      const p = (i + shift) / period
      ctx.lineTo(i, base - amp * (Math.sin(p) + 0.45 * Math.sin(p * 2.3)))
    }
    ctx.lineTo(W + 16, H)
    ctx.fill()
  }

  function halfRing(r, near) {
    const cx = r.x - x + HORSE_X
    if (cx < -60 || cx > W + 60) return
    const from = near ? -Math.PI / 2 : Math.PI / 2
    ctx.globalAlpha = r.state === "missed" ? 0.45 : 1
    ctx.lineWidth = 11
    ctx.setLineDash([])
    ctx.strokeStyle = r.state === "through" ? "#ffd43b" : "#ffffff"
    ctx.beginPath()
    ctx.ellipse(cx, r.y, 25, RING_R, 0, from, from + Math.PI)
    ctx.stroke()
    ctx.strokeStyle = r.state === "through" ? "#ff9f43" : "#ff7fa6"
    ctx.setLineDash([17, 17])
    ctx.stroke()
    ctx.setLineDash([])
    ctx.globalAlpha = 1
  }

  function draw() {
    // Under reduced motion the scenery holds still; only the rings travel.
    const drift = motion.reduced() ? 0 : x
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const sky = ctx.createLinearGradient(0, 0, 0, 300)
    sky.addColorStop(0, "#5db4f2")
    sky.addColorStop(1, "#d3f0ff")
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, W, H)

    ctx.fillStyle = "rgba(255,255,255,0.9)"
    for (let i = 0; i < 6; i++) {
      const span = W + 260
      const cx = ((((i * 211 - drift * 0.18) % span) + span) % span) - 90
      blob(cx, 42 + ((i * 47) % 90), 0.7 + (i % 3) * 0.25)
    }
    ctx.fillStyle = "#4a9fd8"
    ctx.fillRect(0, 282, W, H)
    hills(308, 9, 150, drift * 0.35, "#7ad47c")

    // Pines on the near hill.
    for (let i = 0; i < 9; i++) {
      const span = W + 160
      const tx = ((((i * 127 - drift * 0.6) % span) + span) % span) - 60
      const s = 0.8 + (i % 3) * 0.2
      ctx.fillStyle = "#2f9e6b"
      for (const [dy, w] of [[0, 17], [-13, 13], [-25, 9]]) {
        ctx.beginPath()
        ctx.moveTo(tx - w * s, 334 + dy * s)
        ctx.lineTo(tx, 334 + (dy - 22) * s)
        ctx.lineTo(tx + w * s, 334 + dy * s)
        ctx.fill()
      }
    }
    hills(334, 6, 110, drift * 0.6, "#a4ea8c")

    rings.forEach((r) => halfRing(r, false))
    ctx.save()
    ctx.translate(HORSE_X, y)
    ctx.rotate(Math.max(-0.22, Math.min(0.22, vy / 900)))
    ctx.drawImage(horse, -84, -70, 150, (150 * horse.height) / horse.width)
    ctx.restore()
    rings.forEach((r) => halfRing(r, true))

    sparks.forEach((s) => {
      ctx.globalAlpha = Math.max(0, s.life)
      ctx.fillStyle = s.color
      ctx.beginPath()
      ctx.arc(s.x, s.y, 4, 0, 7)
      ctx.fill()
    })
    ctx.globalAlpha = 1
  }

  // ── Flight ────────────────────────────────────────────────────────────
  const showCount = () => (count.textContent = `${through} / ${RINGS} rings`)

  function hint(next) {
    if (!next) return ""
    const d = next.y - y
    return Math.abs(d) < 25 ? " Next ring: straight ahead." : d < 0 ? " Next ring: higher." : " Next ring: lower."
  }

  function step(now) {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    x += SPEED * dt
    vy += (holding ? -620 : 460) * dt
    vy = Math.max(-210, Math.min(190, vy))
    y += vy * dt
    if (y < TOP || y > BOTTOM) {
      y = Math.max(TOP, Math.min(BOTTOM, y))
      vy = 0
    }
    rings.forEach((r, i) => {
      if (r.state !== "ahead" || r.x > x) return
      const hit = Math.abs(r.y - y) < RING_R - 6
      r.state = hit ? "through" : "missed"
      if (hit) {
        through++
        showCount()
        if (!motion.reduced()) {
          for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2
            sparks.push({ x: HORSE_X, y: r.y, dx: Math.cos(a) * 130 - 60, dy: Math.sin(a) * 130, life: 1, color: ["#ffd43b", "#ff7fa6", "#ffffff"][k % 3] })
          }
        }
      }
      say((hit ? "Through." : "Missed.") + hint(rings[i + 1]))
    })
    sparks = sparks.filter((s) => {
      s.x += s.dx * dt
      s.y += s.dy * dt
      s.life -= dt * 1.8
      return s.life > 0
    })
    if (x > rings[RINGS - 1].x + 260) return land(true)
    draw()
    raf = requestAnimationFrame(step)
  }

  function takeOff() {
    layRings()
    x = 0
    y = 175
    vy = 0
    through = 0
    sparks = []
    holding = false
    flying = true
    root.classList.add("is-flying")
    button.textContent = "Land"
    showCount()
    stage.focus({ preventScroll: true })
    say(`Flying. Hold Space to climb, let go to glide.${hint(rings[0])}`)
    last = performance.now()
    raf = requestAnimationFrame(step)
  }

  function land(finished) {
    cancelAnimationFrame(raf)
    flying = holding = false
    root.classList.remove("is-flying")
    button.textContent = "Fly again"
    sparks = []
    vy = 0
    if (finished) {
      count.textContent = through === RINGS ? "Every ring!" : `${plural(through)} of ${RINGS}`
      say(`Landed. ${plural(through)} out of ${RINGS}.`)
    } else say("Landed.")
    draw()
  }

  button.addEventListener("click", () => (flying ? land(false) : takeOff()))
  stage.addEventListener("pointerdown", (e) => {
    if (e.button) return
    if (!flying) return takeOff()
    holding = true
    stage.setPointerCapture(e.pointerId)
  })
  ;["pointerup", "pointercancel", "lostpointercapture"].forEach((t) => stage.addEventListener(t, () => (holding = false)))
  stage.addEventListener("contextmenu", (e) => flying && e.preventDefault())
  const climbs = (e) => e.key === " " || e.key === "ArrowUp"
  stage.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && flying) {
      land(false)
      button.focus()
    }
    if (!climbs(e) || (!flying && e.key !== " ")) return
    e.preventDefault()
    if (flying) holding = true
    else if (!e.repeat) takeOff()
  })
  stage.addEventListener("keyup", (e) => {
    if (climbs(e)) holding = false
  })
  stage.addEventListener("blur", () => (holding = false))

  const fit = () => {
    const box = stage.getBoundingClientRect()
    if (!box.width) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(box.width * dpr)
    canvas.height = Math.round(box.height * dpr)
    scale = canvas.height / H
    W = canvas.width / scale
    if (!flying) draw()
  }
  layRings()
  showCount()
  new ResizeObserver(fit).observe(stage)
  fit()
  root.dataset.ready = "true"
}
