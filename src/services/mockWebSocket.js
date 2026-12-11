const INTERVAL_MS = 3000
const rand = (min, max) => Math.random() * (max - min) + min
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))

// Mimics a WebSocket / Socket.io client: connect(), disconnect(), onMessage(cb).
// getInverters is only needed by the mock (to know which inverters exist).
// A real socket would simply receive packets from the server.
export class MockTelemetrySocket {
  constructor(getInverters) {
    this.getInverters = getInverters
    this.callback = null
    this.timerId = null
  }

  onMessage(callback) {
    this.callback = callback
  }

  connect() {
    if (this.timerId) return // never create duplicate intervals
    this.timerId = setInterval(() => this.emitPacket(), INTERVAL_MS)
  }

  disconnect() {
    clearInterval(this.timerId)
    this.timerId = null
  }

  emitPacket() {
    const active = this.getInverters().filter((i) => i.status !== 'OFFLINE')
    if (!active.length || !this.callback) return

    const inv = active[Math.floor(Math.random() * active.length)]
    const powerOutputKw = Number(
      Math.max(0, inv.powerOutputKw + rand(-2.5, 2.5)).toFixed(1)
    )
    const temperatureC = Math.round(clamp(inv.temperatureC + rand(-3, 3), 45, 85))

    // The reducer applies the temp > 75 -> WARNING rule when the packet arrives
    this.callback({
      id: inv.id,
      powerOutputKw,
      temperatureC,
      recordedAt: new Date().toISOString(),
    })
  }
}
