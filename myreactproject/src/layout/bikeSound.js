// Synthesized Motorcycle Sound Engine using Web Audio API
// No external MP3 files required — works offline in any modern browser.

let audioCtx = null
let engineNodes = null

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

// Start a smooth low motorcycle idle/cruise rumble
export function startBikeEngine() {
  const ctx = getAudioContext()
  if (!ctx || engineNodes) return

  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  const masterGain = ctx.createGain()

  // Sawtooth + triangle gives a throaty bike exhaust tone
  osc1.type = 'sawtooth'
  osc1.frequency.setValueAtTime(52, ctx.destination.channelCount ? ctx.currentTime : 0)

  osc2.type = 'triangle'
  osc2.frequency.setValueAtTime(104, ctx.currentTime)

  // Chug / idle pulse
  lfo.type = 'sine'
  lfo.frequency.setValueAtTime(11, ctx.currentTime)
  lfoGain.gain.setValueAtTime(14, ctx.currentTime)
  lfo.connect(lfoGain)
  lfoGain.connect(osc1.frequency)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(220, ctx.currentTime)
  filter.Q.setValueAtTime(3.2, ctx.currentTime)

  masterGain.gain.setValueAtTime(0.001, ctx.currentTime)
  masterGain.gain.exponentialRampToValueAtTime(0.24, ctx.currentTime + 0.25)

  osc1.connect(filter)
  osc2.connect(filter)
  filter.connect(masterGain)
  masterGain.connect(ctx.destination)

  osc1.start()
  osc2.start()
  lfo.start()

  engineNodes = { osc1, osc2, lfo, lfoGain, filter, masterGain }
}

// Smoothly stop the motorcycle idle sound
export function stopBikeEngine() {
  if (!engineNodes || !audioCtx) return
  const now = audioCtx.currentTime
  const { osc1, osc2, lfo, masterGain } = engineNodes

  try {
    masterGain.gain.cancelScheduledValues(now)
    masterGain.gain.setValueAtTime(Math.max(masterGain.gain.value, 0.001), now)
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)
    setTimeout(() => {
      try {
        osc1.stop()
        osc2.stop()
        lfo.stop()
        osc1.disconnect()
        osc2.disconnect()
        lfo.disconnect()
        masterGain.disconnect()
      } catch {
        // already stopped
      }
    }, 300)
  } catch {
    // ignore cleanup errors
  }

  engineNodes = null
}

// Play a punchy motorcycle rev ("vroom!")
export function playBikeRev() {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const sub = ctx.createOscillator()
  const filter = ctx.createBiquadFilter()
  const gain = ctx.createGain()

  osc.type = 'sawtooth'
  sub.type = 'square'

  // Pitch sweep up then back down like throttling a bike
  osc.frequency.setValueAtTime(62, now)
  osc.frequency.exponentialRampToValueAtTime(165, now + 0.18)
  osc.frequency.exponentialRampToValueAtTime(75, now + 0.55)

  sub.frequency.setValueAtTime(31, now)
  sub.frequency.exponentialRampToValueAtTime(82, now + 0.18)
  sub.frequency.exponentialRampToValueAtTime(38, now + 0.55)

  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(180, now)
  filter.frequency.exponentialRampToValueAtTime(720, now + 0.18)
  filter.frequency.exponentialRampToValueAtTime(220, now + 0.55)
  filter.Q.setValueAtTime(2.5, now)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.32, now + 0.08)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6)

  osc.connect(filter)
  sub.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)

  osc.start(now)
  sub.start(now)
  osc.stop(now + 0.62)
  sub.stop(now + 0.62)
}
