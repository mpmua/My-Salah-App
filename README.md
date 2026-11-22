# My Salah App

Track your daily Salah, spot trends in your progress, and build a consistent habit.

[Google Play](https://play.google.com/store/apps/details?id=com.mysalahapp.app) · [App Store](https://apps.apple.com/gb/app/my-salah-app/id6478277078) · [Privacy Policy](https://sites.google.com/view/my-salah-app-privacy-policy/home)

## Features

- **Track every Salah**: mark each of the five daily Salah as In Jamaah, Alone, Late, Missed or Excused, and add reasons and notes.
- **Edit in bulk**: change many Salah at once with multi-edit, or update years of past Salah in one go.
- **Missed Salah list**: see every missed Salah you still need to make up.
- **Stats and streaks**: monthly, yearly and overall stats, your best month, a breakdown of reasons, and a history of your streaks.
- **Calendar**: see your progress month by month and tap any day for its details.
- **Salah times**: worked out on the device for any location (by GPS, city search or coordinates), with a choice of calculation method and madhab.
- **Reminders**: notifications at Salah times, plus an optional daily reminder at a set time or after Isha.
- **Backups**: export your data to a file and import it again.
- **Light and dark themes**.

All data is stored on your device in a local SQLite database. There's no account and no server.

## Tech stack

- [React 18](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) and [Vite](https://vitejs.dev/)
- [Ionic React](https://ionicframework.com/docs/react) for the UI, styled with [Tailwind CSS](https://tailwindcss.com/)
- [Capacitor 8](https://capacitorjs.com/) for the Android and iOS apps and device features (notifications, GPS, files, sharing)
- [`@capacitor-community/sqlite`](https://github.com/capacitor-community/sqlite) for storage (`sql.js` in the browser)
- [`adhan`](https://github.com/batoulapps/adhan-js) for Salah time calculations
- [Vitest](https://vitest.dev/) and Testing Library for tests

## Getting started

### Requirements

- Node.js 22 or later
- **Android:** Android Studio with Android SDK 36 and JDK 21 (Android Studio's bundled JDK works)
- **iOS:** a Mac with Xcode and CocoaPods

### Run in the browser

```bash
git clone https://github.com/My-Ummah-Apps/My-Salah-App.git
cd My-Salah-App
npm install
npm run dev
```

Then open http://localhost:5173. Device features, such as reminders, are best tested on a device or emulator.

### Run on Android

```bash
npm run build
npx cap sync android
npx cap open android
```

This opens the project in Android Studio, where you can run it on an emulator or a connected phone. The app supports Android 7.0 (API 24) and later.

### Run on iOS

```bash
npm run build
npx cap sync ios
npx cap open ios
```

This opens the project in Xcode. The app supports iOS 15 and later.

Run `npx cap sync` again after each `npm run build` or plugin change, so the native projects get the latest web build.

## Scripts

| Command           | What it does                              |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Start the Vite dev server                 |
| `npm run build`   | Type-check, then build to `dist/`         |
| `npm run preview` | Serve the production build locally        |
| `npm run lint`    | Run ESLint                                |
| `npm test`        | Run the Vitest tests                      |
| `npm run test:ui` | Run the tests in the Vitest UI            |

## Project structure

```
src/
  App.tsx       App shell: owns shared state and passes it to the pages
  pages/        Home, Stats, Salah Times and Settings pages
  components/   UI components, including the bottom sheets
  utils/        Database helpers, constants, shared helpers and the changelog
  types/        Shared TypeScript types
  assets/       Fonts, images and the bundled city list for location search
android/        Capacitor Android project
ios/            Capacitor iOS project
```

## Contributing

This project isn't accepting contributions at the moment. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
