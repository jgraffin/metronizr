import { Component, signal } from '@angular/core';

import { clampBpm, MetronomeEngine } from './metronome-engine';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly bpm = signal(120);
  protected readonly beatsPerMeasure = signal(4);
  protected readonly isRunning = signal(false);

  private readonly engine = new MetronomeEngine();
  private holdDelay: ReturnType<typeof setTimeout> | null = null;
  private holdRepeat: ReturnType<typeof setInterval> | null = null;

  protected changeBpm(delta: number): void {
    this.setBpm(this.bpm() + delta);
  }

  protected setBpm(value: number): void {
    const next = clampBpm(value);
    this.bpm.set(next);
    if (this.isRunning()) {
      this.engine.update(next, this.beatsPerMeasure(), true);
    }
  }

  protected setMetric(beats: number): void {
    if (this.isRunning()) return;
    this.beatsPerMeasure.set(beats);
  }

  protected async togglePlayback(): Promise<void> {
    if (this.isRunning()) {
      this.engine.stop();
      this.isRunning.set(false);
      return;
    }

    await this.engine.start(this.bpm(), this.beatsPerMeasure(), true);
    this.isRunning.set(true);
  }

  protected startHold(event: PointerEvent, delta: number): void {
    const target = event.currentTarget as HTMLElement;
    target.setPointerCapture(event.pointerId);
    this.changeBpm(delta);
    this.holdDelay = setTimeout(() => {
      this.holdRepeat = setInterval(() => this.changeBpm(delta), 80);
    }, 400);
  }

  protected stopHold(): void {
    if (this.holdDelay !== null) {
      clearTimeout(this.holdDelay);
      this.holdDelay = null;
    }
    if (this.holdRepeat !== null) {
      clearInterval(this.holdRepeat);
      this.holdRepeat = null;
    }
  }
}
