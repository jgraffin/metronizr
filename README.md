# Metronizr

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.43.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
# Metronizr

Metronizr is an Angular 20 mobile web metronome.

## Development

```sh
npm install
npm start
```

Open `http://localhost:4200`.

## Production build

```sh
npm run build
```

The deployable files are written to `dist/metronizr/browser`.

## MVP behavior

- BPM range: 20 to 300
- Each tap changes BPM by 1
- Holding a BPM button repeats the change
- Supported meters: 4/4 and 7/8
- Beat 1 is accented
- Audio uses the Web Audio API and an advance scheduler
