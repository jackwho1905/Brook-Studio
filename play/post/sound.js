// 所有声音在游戏内合成。只有开启声音后才创建输出，切到其他标签时暂停。
(() => {
  'use strict'
  let ctx, master, weather, dark, rain, hiss, thunderTimer, sleepTimer
  let enabled = false, running = false, mild = false, volume = .65
  const active = new Set(), last = new Map()
  const random = Math.random

  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    const limit = ctx.createDynamicsCompressor()
    limit.threshold.value = -17
    limit.knee.value = 7
    limit.ratio.value = 12
    limit.attack.value = .003
    limit.release.value = .16
    limit.connect(ctx.destination)
    master = ctx.createGain()
    master.gain.value = 0
    master.connect(limit)
    weather = ctx.createGain()
    weather.connect(master)
    dark = ctx.createGain()
    dark.connect(master)

    const rate = 22050
    hiss = ctx.createBuffer(1, rate * 3, rate)
    const samples = hiss.getChannelData(0)
    for (let i = 0; i < samples.length; ++i) samples[i] = random() * 2 - 1

    // 窗外连续的水声。两边的溅点分别生成，叠上低通风声与屋檐的零星滴水。
    rain = ctx.createBuffer(2, rate * 13, rate)
    for (let side = 0; side < 2; ++side) {
      const buf = rain.getChannelData(side)
      let soft = 0, low = 0
      for (let i = 0; i < buf.length; ++i) {
        const v = 2 * random() - 1
        soft += .39 * (v - soft)
        low += .054 * (v - low)
        buf[i] = .08 * v + .36 * soft + 1.12 * low
      }
      for (let n = 0; n < 330; ++n) {
        const start = Math.floor(random() * (buf.length - 1400))
        const freq = (650 + random() * 2300) * 2 * Math.PI / rate
        const level = .03 + random() ** 6 * .24
        for (let i = 0; i < 1320; ++i) {
          buf[start + i] += level * Math.sin(freq * i * (1 + .00025 * i)) * Math.exp(-i / 160)
        }
      }
      for (let i = 0; i < 48; ++i) {
        buf[i] *= i / 48
        buf[buf.length - i - 1] *= i / 48
      }
    }
  }

  function source(node, at, level, attack, length, bus, filter, hold = 0) {
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0, at)
    gain.gain.linearRampToValueAtTime(level, at + attack)
    if (length) {
      gain.gain.setValueAtTime(level, at + attack + hold)
      gain.gain.exponentialRampToValueAtTime(.00001, at + length)
    }
    if (filter) node.connect(filter).connect(gain)
    else node.connect(gain)
    gain.connect(bus)
    active.add(node)
    node.onended = () => {
      active.delete(node)
      node.disconnect()
      gain.disconnect()
    }
    node.start(at)
    if (length) node.stop(at + length + .01)
    return gain
  }

  function tone(bus, at, freq, end, gain, len, attack = .004, shape = 'sine', hold = 0) {
    const osc = ctx.createOscillator()
    osc.type = shape
    osc.frequency.setValueAtTime(freq, at)
    if (end) osc.frequency.exponentialRampToValueAtTime(end, at + len * .72)
    source(osc, at, gain, attack, len, bus, null, hold)
  }
  function noise(bus, at, freq, gain, len, attack = .003, q = 1, end = 0) {
    const n = ctx.createBufferSource(), filter = ctx.createBiquadFilter()
    n.buffer = hiss
    n.loop = true
    n.playbackRate.value = .84 + random() * .31
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(freq, at)
    if (end) filter.frequency.exponentialRampToValueAtTime(end, at + len * .7)
    filter.Q.value = q
    source(n, at, gain, attack, len, bus, filter)
  }
  function thunder() {
    if (!running) return
    const t = ctx.currentTime
    noise(dark, t, 84, .31, 7, .8, .55, 50)
    noise(dark, t + .4, 175, .12, 4, .23, .64, 68)
    noise(dark, t + 1.3, 98, .21, 6.5, .8, .9, 45)
    thunderTimer = setTimeout(thunder, 46000 + random() * 54000)
  }
  function room() {
    const t = ctx.currentTime, drops = ctx.createBufferSource()
    drops.buffer = rain
    drops.loop = true
    const sheet = source(drops, t, .047, 1.8, 0, weather)
    const wind = ctx.createOscillator()
    wind.frequency.value = .088
    source(wind, t, .012, 2, 0, sheet.gain)
    tone(weather, t, 97.6, 0, .005, 0, 1.3)
    tone(weather, t, 100, 0, .002, 0, 1.3)
    noise(weather, t, 315, .012, 0, 1.4, .6)
    thunderTimer = setTimeout(thunder, 24000 + random() * 20000)
  }

  function play(kind) {
    if (!running) return
    const t = ctx.currentTime + .008
    const heavy = ['scare', 'horn', 'knock', 'print', 'teeth', 'gate'].includes(kind)
    if (t - last.get(kind) < (heavy ? 1.65 : kind === 'click' ? .04 : .14)) return
    last.set(kind, t)
    const bus = heavy || kind === 'edit' || kind === 'bad' ? dark : master
    const ping = (delay, ...args) => tone(bus, t + delay, ...args)
    const air = (delay, ...args) => noise(bus, t + delay, ...args)
    switch (kind) {
      case 'tape':
        air(0, 2650, .022, .99, .07, .4, 2000)
        ping(0, 80, 72, .009, .98, .014, 'triangle', .7)
        break
      case 'spool':
        air(0, 1930, .089, .36, .014, 2.3, 460)
        for (let i=0;i<7;i++) ping(i*i*.006, 309, 180, .036, .047)
        break
      case 'gate':
        air(0, 850, .106, .52, .06, 1.4, 181)
        ping(.25, 195, 75, .117, .32)
        ping(.29, 796, 695, .04, .54)
        break
      case 'chimes':
      case 'bell':
        for (const d of kind==='bell'?[0]:[0,.34]){
          air(d, 3250, .048, .045)
          ping(d, 1602, 1600, .047, .65)
          ping(d, 1883, 1884, .016, .35)
          ping(d, 619, 616, .053, .92)
        }
        break
      case 'step':
        for(const d of [0,.28,.55])air(d,301,.089,.19,.019,.51,175)
        break
      case 'hiss':
        air(.03,427,.13,.32,.09,.8,803)
        air(.36,648,.085,.4,.04,1.1,376)
        break
      case 'teeth':
        for(const d of [.04,.11,.69,.76]) {
          ping(d, 1312, 414, .064, .05, .001, 'triangle')
          air(d, 2260, .099, .078, .001, 2)
        }
        break
      case 'print':
        for(const d of [0,.52,1.04]) {
          air(d, 1685, .076, .62, .032, 1.7, 882)
          ping(d, 163, 94, .044, .42, .02, 'sawtooth', .19)
          for(let j=0;j<13;j++)ping(d+j*.029, 416, 350, .036, .069, .001)
        }
        break
      case 'click':
        air(0, 3250, .067, .038, .001)
        ping(.007, 850, 560, .043, .044, .001)
        air(.036, 1700, .042, .036)
        break
      case 'msg':
        ping(0, 570, 1280, .09, .132, .008)
        ping(.082, 830, 1430, .097, .244, .009)
        ping(.084, 1661, 2820, .02, .164, .009)
        break
      case 'mail':
        air(0, 1700, .064, .24, .06, 1, 4100)
        ping(.079, 1150, 1130, .08, .62)
        ping(.079, 2860, 2810, .021, .32)
        break
      case 'boot':
        air(0, 310, .11, 1.1, .26, 1, 1100)
        ping(0, 65, 220, .047, 1.15, .27, 'triangle')
        ping(.3, 1040, 1050, .038, .24, .01, 'sine', .044)
        break
      case 'offline':
        ping(0, 760, 210, .07, .43, .012, 'triangle', .08)
        air(.14, 630, .05, .34)
        break
      case 'win':
        ping(0, 640, 1430, .085, .38, .012, 'sine', .07)
        ping(.12, 1420, 1440, .045, .65)
        break
      case 'bad':
        ping(0, 167, 58, .107, .48, .012, 'triangle', .053)
        air(0, 380, .146, .31, .014)
        break
      case 'shutter':
        air(0, 3200, .118, .081)
        ping(0, 530, 320, .064, .121)
        air(.083, 1360, .21, .109)
        air(.125, 820, .097, .32, .03, 3, 450)
        break
      case 'edit':
        air(0, 2080, .066, .67, .18, 5, 280)
        for (const d of [0, .035, .08, .099, .135, .272, .295, .338, .37, .43]) {
          air(d, 1900 + random() * 400, .09, .046, .001, 2)
          ping(d, 445, 286, .034, .063, .001)
        }
        break
      case 'knock':
        for (const d of [0, .34, 1.08]) {
          air(d, 1460, .11, .075)
          ping(d, 234, 192, .13, .28)
          ping(d, 543, 534, .054, .23)
          ping(d, 1310, 1294, .025, .34)
          ping(d + .071, 221, 199, .024, .46)
        }
        break
      case 'scare':
        // 水压逐渐升高，在玻璃撞响后留一条带共振的吸气声。
        air(0, 230, .21, .96, .34, .95, 1530)
        ping(.34, 132, 39, .19, .97, .024)
        air(.34, 408, .29, 1.12, .018, .65, 92)
        air(.39, 750, .273, 1.57, .32, 2.1, 2450)
        air(.42, 1290, .167, 1.33, .27, 6, 3360)
        ping(.44, 139, 462, .041, 1.06, .27, 'triangle')
        air(.81, 147, .23, 2.3, .37, .54, 46)
        break
      case 'horn':
        for (const d of [0, .52]) {
          const level = d ? .19 : 1
          ping(d, 105, 109, .087 * level, 2.85, .31, 'triangle', .8)
          ping(d, 153, 157, .074 * level, 2.93, .36, 'triangle', .7)
          ping(d, 210, 217, .031 * level, 2.7, .26, 'sine', .65)
          air(d, 387, .096 * level, 2.72, .7, 1.5, 195)
        }
        break
    }
  }

  function resume() {
    if (running && ctx.state === 'suspended') ctx.resume().catch(() => {})
  }
  function sync() {
    if (!enabled || volume === 0 || document.hidden) {
      if (!running) return
      running = false
      clearTimeout(thunderTimer)
      const t = ctx.currentTime
      master.gain.setTargetAtTime(0, t, .007)
      for (const node of active) node.stop(t + .05)
      last.clear()
      sleepTimer = setTimeout(() => ctx.suspend().catch(() => {}), 90)
      return
    }
    if (!ctx) {
      try { init() } catch { return }
    }
    clearTimeout(sleepTimer)
    const t = ctx.currentTime
    master.gain.setTargetAtTime(volume * .85, t, .013)
    dark.gain.setTargetAtTime(mild ? .22 : 1, t, .012)
    if (!running) {
      running = true
      room()
    }
    resume()
  }
  function set(on, soft = mild, value = volume) {
    enabled = !!on
    mild = !!soft
    if (Number.isFinite(value)) volume = Math.max(0, Math.min(1, value))
    sync()
  }
  document.addEventListener('visibilitychange', sync)
  document.addEventListener('pointerdown', resume, true)
  document.addEventListener('keydown', resume, true)
  window.Foley = { set, play, stop: () => set(false) }
})()
