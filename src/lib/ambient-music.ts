// A soft generated flute-and-tanpura loop, so the page needs no audio file.
const SCALE = [0, 2, 4, 7, 9, 12, 14, 16];
const STEPS = [-2, -1, -1, 1, 1, 2, 0];
const DRONE = [98.11, 130.81, 130.81, 65.41];

export class AmbientMusic {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private echoIn: GainNode | null = null;
  private droneTimer: ReturnType<typeof setInterval> | null = null;
  private melodyTimer: ReturnType<typeof setTimeout> | null = null;
  private noteIndex = 3;
  private running = false;

  start() {
    if (this.running) return;
    if (!this.ctx) this.setup();
    const ctx = this.ctx;
    const master = this.master;
    if (!ctx || !master) return;
    void ctx.resume();
    this.running = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2);
    this.pluckDrone();
    this.droneTimer = setInterval(() => this.pluckDrone(), 3200);
    this.scheduleMelody(1200);
  }

  stop() {
    if (!this.running || !this.ctx || !this.master) return;
    this.running = false;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4);
    if (this.droneTimer) clearInterval(this.droneTimer);
    if (this.melodyTimer) clearTimeout(this.melodyTimer);
  }

  private setup() {
    const ctx = new AudioContext();
    const master = ctx.createGain();
    master.gain.value = 0;
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 2400;
    master.connect(lowpass).connect(ctx.destination);

    const echoIn = ctx.createGain();
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.42;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.38;
    const wet = ctx.createGain();
    wet.gain.value = 0.35;
    echoIn.connect(delay);
    delay.connect(feedback).connect(delay);
    delay.connect(wet).connect(master);

    this.ctx = ctx;
    this.master = master;
    this.echoIn = echoIn;
  }

  private voice(freq: number, at: number, length: number, level: number, type: OscillatorType) {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.echoIn) return null;
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, at);
    gain.gain.linearRampToValueAtTime(level, at + Math.min(0.25, length / 3));
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    osc.connect(gain);
    gain.connect(this.master);
    gain.connect(this.echoIn);
    osc.start(at);
    osc.stop(at + length + 0.05);
    return osc;
  }

  private pluckDrone() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    DRONE.forEach((freq, i) => {
      this.voice(freq, now + 0.8 * i, 3.4, 0.06, "triangle");
      this.voice(freq * 2.003, now + 0.8 * i, 2.2, 0.015, "sine");
    });
  }

  private scheduleMelody(wait: number) {
    this.melodyTimer = setTimeout(() => {
      const ctx = this.ctx;
      if (!this.running || !ctx) return;
      const step = STEPS[Math.floor(Math.random() * STEPS.length)] ?? 0;
      this.noteIndex = Math.max(0, Math.min(SCALE.length - 1, this.noteIndex + step));
      const freq = 261.63 * Math.pow(2, (SCALE[this.noteIndex] ?? 0) / 12);
      const long = Math.random() < 0.3;
      const length = long ? 2.4 : 1.1;
      const now = ctx.currentTime;
      const note = this.voice(freq, now, length, 0.07, "sine");
      if (note) {
        const vibrato = ctx.createOscillator();
        vibrato.frequency.value = 5;
        const depth = ctx.createGain();
        depth.gain.value = long ? 3 : 1.5;
        vibrato.connect(depth).connect(note.frequency);
        vibrato.start(now);
        vibrato.stop(now + length);
      }
      const pause = Math.random() < 0.18 ? 1400 : 0;
      this.scheduleMelody(700 * length + pause);
    }, wait);
  }
}
