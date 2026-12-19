# Metronizer QA checklist

## Automated smoke gate

- Angular application shell is created.
- Angular application shell renders a `main` element.
- Run in the repository with `npm test -- --watch=false --browsers=ChromeHeadless`.
- Run `npm run build`.

## Browser acceptance - iPhone Safari

- BPM starts at a product-approved value and remains between 20 and 300.
- A tap on minus or plus changes BPM by exactly 1.
- Holding a control repeats the change and stops at 20 or 300.
- Start and Stop both respond to touch.
- 4/4 and 7/8 finish exactly at tempo 1 plus one full measure.
- Tempo 1 uses the accented cowbell; later beats use the normal click.
- A custom meter cannot be selected while playback is active.
- The layout keeps buttons at least 44 px and Start/Stop at 64-88 px.
- Rotate, switch apps, return, and interrupt the audio once with no lost UI state.

## Browser acceptance - Android Chrome

- Repeat the same BPM, meter, cowbell, Start/Stop and layout checks.
- Confirm that first sound is produced after the required user gesture.
- Confirm Web Audio continues in foreground and does not drift under normal load.
- Record console errors and failed network requests.

## Temporal gate

Run each 60-second case on both real browsers:

- 20 BPM in 4/4 and 7/8.
- 120 BPM in 4/4 and 7/8.
- 300 BPM in 4/4 and 7/8.

Pass when measured externally:

- Latency P95/P99 is at or below 20 ms.
- Jitter P95 is at or below 10 ms and P99 is at or below 15 ms.
- Drift is at or below 30 ms over 60 seconds.
- No missed or duplicated beats are detected.

## Pending evidence

- Real iPhone Safari result.
- Real Android Chrome result.
- Audio loopback or synchronized recording method.
- Build URL or package, and build/commit identifier.
