import { Component, HostListener, signal } from '@angular/core';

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
  protected readonly beatUnit = signal(4);
  protected readonly isRunning = signal(false);
  protected readonly cowbellEnabled = signal(true);
  protected readonly status = signal<'stopped' | 'playing' | 'suspended' | 'error'>('stopped');
  protected readonly isMeterEditorOpen = signal(false);
  protected readonly customNumerator = signal(5);
  protected readonly customDenominator = signal(4);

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
    this.beatUnit.set(beats === 7 ? 8 : 4);
  }

  protected openMeterEditor(): void {
    if (!this.isRunning()) this.isMeterEditorOpen.set(true);
  }

  protected closeMeterEditor(): void {
    this.isMeterEditorOpen.set(false);
  }

  protected setCustomNumerator(value: number): void {
    this.customNumerator.set(Math.max(1, Math.min(16, value)));
  }

  protected setCustomDenominator(value: number): void {
    this.customDenominator.set(value);
  }

  protected applyCustomMeter(): void {
    this.beatsPerMeasure.set(this.customNumerator());
    this.beatUnit.set(this.customDenominator());
    this.isMeterEditorOpen.set(false);
  }

  protected toggleCowbell(): void {
    this.cowbellEnabled.update((enabled) => !enabled);
  }

  protected async togglePlayback(): Promise<void> {
    if (this.isRunning()) {
      this.engine.stop();
      this.isRunning.set(false);
      this.status.set('stopped');
      return;
    }

    try {
      await this.engine.start(
        this.bpm(),
        this.beatsPerMeasure(),
        true,
        this.cowbellEnabled(),
      );
      this.isRunning.set(true);
      this.status.set('playing');
    } catch {
      this.status.set('error');
      this.isRunning.set(false);
    }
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

  @HostListener('document:visibilitychange')
  protected onVisibilityChange(): void {
    if (document.hidden && this.isRunning()) {
      this.engine.stop();
      this.isRunning.set(false);
      this.status.set('suspended');
    }
  }
}
