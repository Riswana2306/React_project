// Synthesized Weather, Tsunami, Chocolate, Money & Books Sound Engine
// Uses Web Audio API + DynamicsCompressor for louder, richer sound without distortion.

let audioCtx = null
let activeStop = null

function getCtx() {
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

function createNoiseBuffer(ctx, seconds = 2.5) {
  const sampleRate = ctx.sampleRate
  const length = sampleRate * seconds
  const buffer = ctx.createBuffer(1, length, sampleRate)
  const data = buffer.getChannelData(0)
  let lastOut = 0
  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1
    data[i] = (lastOut + 0.045 * white) / 1.045
    lastOut = data[i]
    data[i] *= 3.0
  }
  return buffer
}

export function playThunder() {
  const ctx = getCtx()
  if (!ctx) return
  const now = ctx.currentTime

  const src = ctx.createBufferSource()
  src.buffer = createNoiseBuffer(ctx, 3.2)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(220, now)
  filter.frequency.exponentialRampToValueAtTime(48, now + 2.5)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.75, now + 0.1)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0)

  src.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  src.start(now)
  src.stop(now + 3.1)
}

// Massive crashing ocean roar for the 2-minute full-screen tsunami wave
export function playTsunamiCrash() {
  const ctx = getCtx()
  if (!ctx) return
  const now = ctx.currentTime

  const src = ctx.createBufferSource()
  src.buffer = createNoiseBuffer(ctx, 4.8)

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(180, now)
  filter.frequency.exponentialRampToValueAtTime(1600, now + 1.6)
  filter.frequency.exponentialRampToValueAtTime(160, now + 4.6)
  filter.Q.setValueAtTime(1.4, now)

  const sub = ctx.createOscillator()
  sub.type = 'sine'
  sub.frequency.setValueAtTime(68, now)
  sub.frequency.exponentialRampToValueAtTime(32, now + 4.4)

  const subGain = ctx.createGain()
  subGain.gain.setValueAtTime(0.001, now)
  subGain.gain.exponentialRampToValueAtTime(0.42, now + 1.4)
  subGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.6)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.85, now + 1.55)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.7)

  src.connect(filter)
  filter.connect(gain)
  sub.connect(subGain)
  subGain.connect(ctx.destination)
  gain.connect(ctx.destination)

  src.start(now)
  sub.start(now)
  src.stop(now + 4.75)
  sub.stop(now + 4.75)
}

function playBirdChirp(ctx, dest) {
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'sine'
  const base = 1650 + Math.random() * 950
  osc.frequency.setValueAtTime(base, now)
  osc.frequency.exponentialRampToValueAtTime(base * 1.48, now + 0.09)
  osc.frequency.exponentialRampToValueAtTime(base * 1.08, now + 0.2)

  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.16, now + 0.03)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)

  osc.connect(gain)
  gain.connect(dest)
  osc.start(now)
  osc.stop(now + 0.24)
}

function playCandyPop(ctx, dest) {
  const now = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  const notes = [523.25, 659.25, 783.99, 880, 1046.5]
  const freq = notes[Math.floor(Math.random() * notes.length)]

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, now)
  osc.frequency.exponentialRampToValueAtTime(freq * 1.35, now + 0.07)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.24, now + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2)

  osc.connect(gain)
  gain.connect(dest)
  osc.start(now)
  osc.stop(now + 0.22)
}

function playCoinClink(ctx, dest) {
  const now = ctx.currentTime
  const notes = [1567.98, 2093.0, 2349.32, 2637.02]
  const base = notes[Math.floor(Math.random() * notes.length)]

  const osc1 = ctx.createOscillator()
  const osc2 = ctx.createOscillator()
  const gain = ctx.createGain()

  osc1.type = 'sine'
  osc2.type = 'triangle'
  osc1.frequency.setValueAtTime(base, now)
  osc2.frequency.setValueAtTime(base * 1.5, now + 0.04)

  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.22, now + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32)

  osc1.connect(gain)
  osc2.connect(gain)
  gain.connect(dest)
  osc1.start(now)
  osc2.start(now + 0.04)
  osc1.stop(now + 0.34)
  osc2.stop(now + 0.34)
}

function playPageFlip(ctx, dest) {
  const now = ctx.currentTime
  const src = ctx.createBufferSource()
  src.buffer = createNoiseBuffer(ctx, 0.28)

  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.frequency.setValueAtTime(1400 + Math.random() * 800, now)
  filter.Q.setValueAtTime(1.8, now)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.001, now)
  gain.gain.exponentialRampToValueAtTime(0.28, now + 0.04)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)

  src.connect(filter)
  filter.connect(gain)
  gain.connect(dest)
  src.start(now)
  src.stop(now + 0.25)
}

export function stopWeatherSound() {
  if (activeStop) {
    try {
      activeStop()
    } catch {
      // ignore cleanup errors
    }
    activeStop = null
  }
}

export function startWeatherSound(mode) {
  stopWeatherSound()
  if (!mode || mode === 'off') return

  const ctx = getCtx()
  if (!ctx) return

  const now = ctx.currentTime
  const compressor = ctx.createDynamicsCompressor()
  compressor.threshold.setValueAtTime(-14, now)
  compressor.ratio.setValueAtTime(6, now)

  const master = ctx.createGain()
  master.gain.setValueAtTime(0.001, now)
  master.connect(compressor)
  compressor.connect(ctx.destination)

  const disposers = []
  const intervals = []

  if (mode === 'rain' || mode === 'storm') {
    const src = ctx.createBufferSource()
    src.buffer = createNoiseBuffer(ctx, 2.5)
    src.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(mode === 'storm' ? 880 : 1150, now)
    filter.Q.setValueAtTime(0.5, now)

    src.connect(filter)
    filter.connect(master)
    src.start(now)
    disposers.push(() => {
      src.stop()
      src.disconnect()
    })

    master.gain.exponentialRampToValueAtTime(mode === 'storm' ? 0.62 : 0.48, now + 0.35)

    if (mode === 'storm') {
      const wind = ctx.createBufferSource()
      wind.buffer = createNoiseBuffer(ctx, 3)
      wind.loop = true
      const wf = ctx.createBiquadFilter()
      wf.type = 'lowpass'
      wf.frequency.setValueAtTime(320, now)
      const wlfo = ctx.createOscillator()
      const wg = ctx.createGain()
      wlfo.frequency.setValueAtTime(0.24, now)
      wg.gain.setValueAtTime(190, now)
      wlfo.connect(wg)
      wg.connect(wf.frequency)

      wind.connect(wf)
      wf.connect(master)
      wind.start(now)
      wlfo.start(now)
      disposers.push(() => {
        wind.stop()
        wlfo.stop()
        wind.disconnect()
      })

      playThunder()
      const t = setInterval(() => {
        playThunder()
      }, 5200)
      intervals.push(t)
    }
  } else if (mode === 'winter') {
    const wind = ctx.createBufferSource()
    wind.buffer = createNoiseBuffer(ctx, 3)
    wind.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(440, now)
    filter.Q.setValueAtTime(1.5, now)

    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    lfo.frequency.setValueAtTime(0.22, now)
    lfoGain.gain.setValueAtTime(200, now)
    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)

    wind.connect(filter)
    filter.connect(master)
    wind.start(now)
    lfo.start(now)
    master.gain.exponentialRampToValueAtTime(0.42, now + 0.4)

    disposers.push(() => {
      wind.stop()
      lfo.stop()
      wind.disconnect()
    })
  } else if (mode === 'sunny') {
    const breeze = ctx.createBufferSource()
    breeze.buffer = createNoiseBuffer(ctx, 3)
    breeze.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(560, now)

    breeze.connect(filter)
    filter.connect(master)
    breeze.start(now)
    master.gain.exponentialRampToValueAtTime(0.28, now + 0.4)

    playBirdChirp(ctx, master)
    const birdTimer = setInterval(() => {
      playBirdChirp(ctx, master)
    }, 1800)
    intervals.push(birdTimer)

    disposers.push(() => {
      breeze.stop()
      breeze.disconnect()
    })
  } else if (mode === 'tsunami') {
    const ocean = ctx.createBufferSource()
    ocean.buffer = createNoiseBuffer(ctx, 3.5)
    ocean.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(420, now)

    const waveLfo = ctx.createOscillator()
    const waveGain = ctx.createGain()
    waveLfo.type = 'sine'
    waveLfo.frequency.setValueAtTime(0.22, now)
    waveGain.gain.setValueAtTime(280, now)
    waveLfo.connect(waveGain)
    waveGain.connect(filter.frequency)

    const ampLfo = ctx.createOscillator()
    const ampGain = ctx.createGain()
    ampLfo.type = 'sine'
    ampLfo.frequency.setValueAtTime(0.22, now)
    ampGain.gain.setValueAtTime(0.28, now)
    const waveVol = ctx.createGain()
    waveVol.gain.setValueAtTime(0.45, now)
    ampLfo.connect(ampGain)
    ampGain.connect(waveVol.gain)

    ocean.connect(filter)
    filter.connect(waveVol)
    waveVol.connect(master)
    ocean.start(now)
    waveLfo.start(now)
    ampLfo.start(now)

    master.gain.exponentialRampToValueAtTime(0.95, now + 0.45)

    disposers.push(() => {
      ocean.stop()
      waveLfo.stop()
      ampLfo.stop()
      ocean.disconnect()
    })
  } else if (mode === 'choco') {
    const patter = ctx.createBufferSource()
    patter.buffer = createNoiseBuffer(ctx, 2.5)
    patter.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'highpass'
    filter.frequency.setValueAtTime(900, now)

    const pGain = ctx.createGain()
    pGain.gain.setValueAtTime(0.14, now)

    patter.connect(filter)
    filter.connect(pGain)
    pGain.connect(master)
    patter.start(now)

    master.gain.exponentialRampToValueAtTime(0.75, now + 0.3)

    playCandyPop(ctx, master)
    const popTimer = setInterval(() => {
      playCandyPop(ctx, master)
    }, 360)
    intervals.push(popTimer)

    disposers.push(() => {
      patter.stop()
      patter.disconnect()
    })
  } else if (mode === 'money') {
    const rustle = ctx.createBufferSource()
    rustle.buffer = createNoiseBuffer(ctx, 2.5)
    rustle.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(1900, now)
    filter.Q.setValueAtTime(0.9, now)

    const rGain = ctx.createGain()
    rGain.gain.setValueAtTime(0.12, now)

    rustle.connect(filter)
    filter.connect(rGain)
    rGain.connect(master)
    rustle.start(now)

    master.gain.exponentialRampToValueAtTime(0.72, now + 0.25)

    playCoinClink(ctx, master)
    const coinTimer = setInterval(() => {
      playCoinClink(ctx, master)
    }, 420)
    intervals.push(coinTimer)

    disposers.push(() => {
      rustle.stop()
      rustle.disconnect()
    })
  } else if (mode === 'books') {
    const breeze = ctx.createBufferSource()
    breeze.buffer = createNoiseBuffer(ctx, 2.5)
    breeze.loop = true

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(480, now)

    const bGain = ctx.createGain()
    bGain.gain.setValueAtTime(0.14, now)

    breeze.connect(filter)
    filter.connect(bGain)
    bGain.connect(master)
    breeze.start(now)

    master.gain.exponentialRampToValueAtTime(0.68, now + 0.3)

    playPageFlip(ctx, master)
    const flipTimer = setInterval(() => {
      playPageFlip(ctx, master)
    }, 650)
    intervals.push(flipTimer)

    disposers.push(() => {
      breeze.stop()
      breeze.disconnect()
    })
  }

  activeStop = () => {
    intervals.forEach((id) => clearInterval(id))
    const t = ctx.currentTime
    try {
      master.gain.cancelScheduledValues(t)
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.001), t)
      master.gain.exponentialRampToValueAtTime(0.0001, t + 0.2)
    } catch {
      // ignore
    }
    setTimeout(() => {
      disposers.forEach((fn) => {
        try {
          fn()
        } catch {
          // ignore
        }
      })
      try {
        master.disconnect()
        compressor.disconnect()
      } catch {
        // ignore
      }
    }, 260)
  }
}
