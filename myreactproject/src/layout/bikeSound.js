// Heavy Royal Enfield Bullet Sound Engine (Web Audio API)
// Deep single-cylinder "dug-dug-dug" thump + heavy exhaust roar + punchy sub-bass.
// No external MP3 files required — works offline in any modern browser.

let audioCtx = null
let engineNodes = null
let noiseBuffer = null

function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return null
    audioCtx = new AudioCtx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

function getNoiseBuffer(ctx) {
  if (noiseBuffer) return noiseBuffer
  const length = Math.floor(ctx.sampleRate * 0.6)
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  let lastOut = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    data[i] = (lastOut + 0.08 * white) / 1.08
    lastOut = data[i]
    data[i] *= 3.2
  }
  noiseBuffer = buffer
  return buffer
}

function makeDistortionCurve(amount = 65) {
  const n = 256
  const curve = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1
    curve[i] = ((Math.PI + amount) * x) / (Math.PI + amount * Math.abs(x))
  }
  return curve
}

function createHeavyBus(ctx, gainLevel = 0.88) {
  const compressor = ctx.createDynamicsCompressor()
  compressor.threshold.setValueAtTime(-16, ctx.currentTime)
  compressor.knee.setValueAtTime(12, ctx.currentTime)
  compressor.ratio.setValueAtTime(7, ctx.currentTime)
  compressor.attack.setValueAtTime(0.005, ctx.currentTime)
  compressor.release.setValueAtTime(0.14, ctx.currentTime)

  const masterGain = ctx.createGain()
  masterGain.gain.setValueAtTime(gainLevel, ctx.currentTime)

  masterGain.connect(compressor)
  compressor.connect(ctx.destination)
  return { masterGain, compressor }
}

// Single heavy Royal Enfield exhaust "dug!" thump
function triggerBulletThump(ctx, dest, when, pitchScale = 1, intensity = 1) {
  // Deep sub-bass chest thump
  const sub = ctx.createOscillator()
  const subGain = ctx.createGain()
  sub.type = 'sine'
  sub.frequency.setValueAtTime(118 * pitchScale, when)
  sub.frequency.exponentialRampToValueAtTime(34 * pitchScale, when + 0.095)

  subGain.gain.setValueAtTime(0.001, when)
  subGain.gain.exponentialRampToValueAtTime(0.82 * intensity, when + 0.008)
  subGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.14)

  sub.connect(subGain)
  subGain.connect(dest)
  sub.start(when)
  sub.stop(when + 0.15)

  // Throaty sawtooth exhaust cylinder crack
  const exhaust = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const exGain = ctx.createGain()
  exhaust.type = 'sawtooth'
  exhaust.frequency.setValueAtTime(72 * pitchScale, when)
  exhaust.frequency.exponentialRampToValueAtTime(38 * pitchScale, when + 0.09)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(520 * pitchScale, when)
  filter.frequency.exponentialRampToValueAtTime(140 * pitchScale, when + 0.11)
  filter.Q.setValueAtTime(3.6, when)

  exGain.gain.setValueAtTime(0.001, when)
  exGain.gain.exponentialRampToValueAtTime(0.46 * intensity, when + 0.006)
  exGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.125)

  exhaust.connect(filter)
  filter.connect(exGain)
  exGain.connect(dest)
  exhaust.start(when)
  exhaust.stop(when + 0.13)

  // Exhaust air puff
  const noise = ctx.createBufferSource()
  noise.buffer = getNoiseBuffer(ctx)
  const nFilter = ctx.createBiquadFilter()
  nFilter.type = 'bandpass'
  nFilter.frequency.setValueAtTime(240 * pitchScale, when)
  nFilter.Q.setValueAtTime(1.1, when)
  const nGain = ctx.createGain()
  nGain.gain.setValueAtTime(0.001, when)
  nGain.gain.exponentialRampToValueAtTime(0.28 * intensity, when + 0.007)
  nGain.gain.exponentialRampToValueAtTime(0.0001, when + 0.085)

  noise.connect(nFilter)
  nFilter.connect(nGain)
  nGain.connect(dest)
  noise.start(when)
  noise.stop(when + 0.09)
}

// Start a heavy continuous Royal Enfield Bullet idle/cruise "dug-dug-dug" engine
export function startBikeEngine() {
  const ctx = getAudioContext()
  if (!ctx || engineNodes) return

  const now = ctx.currentTime
  const { masterGain, compressor } = createHeavyBus(ctx, 0.001)
  masterGain.gain.exponentialRampToValueAtTime(0.72, now + 0.18)

  const shaper = ctx.createWaveShaper()
  shaper.curve = makeDistortionCurve(70)
  shaper.oversample = '2x'
  shaper.connect(masterGain)

  // Deep continuous exhaust bed rumble
  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  const bedGain = ctx.createGain()

  osc1.type = 'sawtooth'
  osc1.frequency.setValueAtTime(44, now)

  osc2.type = 'square'
  osc2.frequency.setValueAtTime(22, now)

  // Slow heavy Royal Enfield pulse
  lfo.type = 'sine'
  lfo.frequency.setValueAtTime(6.2, now)
  lfoGain.gain.setValueAtTime(13, now)
  lfo.connect(lfoGain)
  lfoGain.connect(osc1.frequency)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(195, now)
  filter.Q.setValueAtTime(4.2, now)

  bedGain.gain.setValueAtTime(0.28, now)

  osc1.connect(filter)
  osc2.connect(filter)
  filter.connect(bedGain)
  bedGain.connect(shaper)

  osc1.start()
  osc2.start()
  lfo.start()

  // Heavy rhythmic Bullet "dug-dug-dug" thumps
  triggerBulletThump(ctx, shaper, now, 1.0, 1.0)
  const thumpTimer = setInterval(() => {
    if (!audioCtx || audioCtx.state !== 'running') return
    triggerBulletThump(ctx, shaper, ctx.currentTime + 0.01, 0.96 + Math.random() * 0.08, 0.95)
  }, 155)

  engineNodes = { osc1, osc2, lfo, shaper, masterGain, compressor, thumpTimer }
}

// Smoothly stop the motorcycle engine sound
export function stopBikeEngine() {
  if (!engineNodes || !audioCtx) return
  const now = audioCtx.currentTime
  const { osc1, osc2, lfo, shaper, masterGain, compressor, thumpTimer } = engineNodes

  clearInterval(thumpTimer)

  try {
    masterGain.gain.cancelScheduledValues(now)
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.001), now)
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
    setTimeout(() => {
      try {
        osc1.stop()
        osc2.stop()
        lfo.stop()
        osc1.disconnect()
        osc2.disconnect()
        lfo.disconnect()
        shaper.disconnect()
        masterGain.disconnect()
        compressor.disconnect()
      } catch {
        // already stopped
      }
    }, 280)
  } catch {
    // ignore cleanup errors
  }

  engineNodes = null
}

// Heavy Royal Enfield 1.8s launch + rev roar (finishes cleanly inside 2 seconds)
export function playBikeRev() {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const { masterGain, compressor } = createHeavyBus(ctx, 0.95)

  const shaper = ctx.createWaveShaper()
  shaper.curve = makeDistortionCurve(95)
  shaper.oversample = '2x'
  shaper.connect(masterGain)

  // Deep throaty acceleration sweep
  const osc = ctx.createOscillator()
  const sub = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  osc.type = 'sawtooth'
  sub.type = 'triangle'

  osc.frequency.setValueAtTime(48, now)
  osc.frequency.exponentialRampToValueAtTime(145, now + 0.55)
  osc.frequency.exponentialRampToValueAtTime(185, now + 1.05)
  osc.frequency.exponentialRampToValueAtTime(70, now + 1.78)

  sub.frequency.setValueAtTime(24, now)
  sub.frequency.exponentialRampToValueAtTime(72, now + 0.55)
  sub.frequency.exponentialRampToValueAtTime(92, now + 1.05)
  sub.frequency.exponentialRampToValueAtTime(36, now + 1.78)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(190, now)
  filter.frequency.exponentialRampToValueAtTime(860, now + 0.95)
  filter.frequency.exponentialRampToValueAtTime(210, now + 1.78)
  filter.Q.setValueAtTime(3.2, now)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.55, now + 0.08)
  gain.gain.exponentialRampToValueAtTime(0.62, now + 1.0)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.82)

  osc.connect(filter)
  sub.connect(filter)
  filter.connect(gain)
  gain.connect(shaper)

  osc.start(now)
  sub.start(now)
  osc.stop(now + 1.85)
  sub.stop(now + 1.85)

  // Accelerating series of heavy Bullet "dug-dug-DUG-DUG" pops within 1.8s
  const beatOffsets = [0.0, 0.13, 0.25, 0.36, 0.46, 0.55, 0.64, 0.72, 0.80, 0.89, 0.98, 1.09, 1.22, 1.38, 1.56]
  beatOffsets.forEach((offset, idx) => {
    const progress = idx / (beatOffsets.length - 1)
    const pitch = progress < 0.65 ? 0.95 + progress * 0.72 : 1.42 - (progress - 0.65) * 1.15
    const intensity = progress < 0.7 ? 0.95 + progress * 0.25 : 0.95 - (progress - 0.7) * 1.1
    triggerBulletThump(ctx, shaper, now + offset, pitch, Math.max(0.45, intensity))
  })

  setTimeout(() => {
    try {
      shaper.disconnect()
      masterGain.disconnect()
      compressor.disconnect()
    } catch {
      // ignore cleanup errors
    }
  }, 2000)
}
