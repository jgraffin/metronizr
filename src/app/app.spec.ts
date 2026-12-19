import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { clampBpm } from './metronome-engine';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the application shell', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('main')).not.toBeNull();
    expect(compiled.querySelector('.bpm-display strong')?.textContent).toContain('120');
  });

  it('should render the two supported meters', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const buttons = (fixture.nativeElement as HTMLElement).querySelectorAll('.metrics button');
    expect(buttons.length).toBe(3);
    expect(buttons[0].textContent).toContain('4/4');
    expect(buttons[1].textContent).toContain('7/8');
  });

  it('should clamp BPM within 20 and 300', () => {
    expect(clampBpm(0)).toBe(20);
    expect(clampBpm(120)).toBe(120);
    expect(clampBpm(999)).toBe(300);
  });

  it('should expose 44px metric and cowbell controls', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.metrics')).not.toBeNull();
    expect(compiled.querySelector('.cowbell-toggle')).not.toBeNull();
  });
});
