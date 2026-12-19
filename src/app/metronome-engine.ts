export function clampBpm(value: number): number {
  return Math.max(20, Math.min(300, value));
}

export class MetronomeEngine {
  private context: AudioContext | null = null;
  private scheduler: ReturnType<typeof setInterval> | null = null;
  private nextNoteTime = 0;
  private currentBeat = 0;
  private bpm = 120;
  private beatsPerMeasure = 4;
  private accentOnFirstBeat = true;

  get isRunning(): boolean {
    return this.scheduler !== null;
  }

  async start(bpm: number, beatsPerMeasure: number, accentOnFirstBeat = true): Promise<void> {
    this.bpm = bpm;
    this.beatsPerMeasure = beatsPerMeasure;
    this.accentOnFirstBeat = accentOnFirstBeat;

    if (this.isRunning) {
      this.update(bpm, beatsPerMeasure, accentOnFirstBeat);
      return;
    }

    this.context ??= new AudioContext();
    if (this.context.state === 'suspended') {
      await this.context.resume();
    }

    this.nextNoteTime = this.context.currentTime + 0.05;
    this.currentBeat = 0;
    this.scheduler = setInterval(() => this.scheduleAhead(), 25);
  }

  update(bpm: number, beatsPerMeasure: number, accentOnFirstBeat = true): void {
    this.bpm = bpm;
    this.beatsPerMeasure = beatsPerMeasure;
    this.accentOnFirstBeat = accentOnFirstBeat;
  }

  stop(): void {
    if (this.scheduler !== null) {
      clearInterval(this.scheduler);
      this.scheduler = null;
    }
  }

  async dispose(): Promise<void> {
    this.stop();
    if (this.context) {
      await this.context.close();
      this.context = null;
    }
  }

  private scheduleAhead(): void {
    if (!this.context) return;

    const secondsPerBeat = 60 / Math.max(20, Math.min(300, this.bpm));
    while (this.nextNoteTime < this.context.currentTime + 0.1) {
      this.playCowbell(
        this.nextNoteTime,
        this.accentOnFirstBeat && this.currentBeat === 0,
      );
      this.nextNoteTime += secondsPerBeat;
      this.currentBeat = (this.currentBeat + 1) % this.beatsPerMeasure;
    }
  }

  private playCowbell(time: number, accented: boolean): void {
    if (!this.context) return;

    const output = this.context.createGain();
    const filter = this.context.createBiquadFilter();
    const oscillatorA = this.context.createOscillator();
    const oscillatorB = this.context.createOscillator();

    oscillatorA.type = 'square';
    oscillatorB.type = 'square';
    oscillatorA.frequency.value = accented ? 540 : 480;
    oscillatorB.frequency.value = accented ? 800 : 720;

    filter.type = 'bandpass';
    filter.frequency.value = 700;
    filter.Q.value = 1.2;

    output.gain.setValueAtTime(accented ? 0.22 : 0.14, time);
    output.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    oscillatorA.connect(filter);
    oscillatorB.connect(filter);
    filter.connect(output);
    output.connect(this.context.destination);

    oscillatorA.start(time);
    oscillatorB.start(time);
    oscillatorA.stop(time + 0.05);
    oscillatorB.stop(time + 0.05);
  }
}
