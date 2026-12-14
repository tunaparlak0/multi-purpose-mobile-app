# Cepte: multi-purpose mobile app

Cepte ("in your pocket" in Turkish) brings everyday tools into one app: a calendar, games, notes and the weather, with more sections on the way. It is built with [Expo](https://expo.dev) and React Native and targets iPhone first. Android comes second.

> **Status:** early development. The home screen, navigation and app frame are done. Every section opens a "Coming soon" screen for now.
>
> "Cepte" is a working title and may change.

## Features

- **Home screen:** each section is drawn as a vintage matchbox label in its own ink color.
- **Shared header and footer:** every screen has back and home buttons and a footer.
- **Sections:** Calendar (Takvim), Games (Oyunlar), Notes (Notlar) and Weather (Hava durumu). Each one is a placeholder for now.
- **Light and dark mode:** follows the system setting.
- The app's interface is in **Turkish**.

## Tech stack

- [Expo SDK 58](https://docs.expo.dev/), React Native and TypeScript
- [Expo Router](https://docs.expo.dev/router/introduction/) for file-based navigation
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) for the entrance animation
- [expo-symbols](https://docs.expo.dev/versions/latest/sdk/symbols/) for icons: SF Symbols on iOS, Material Symbols on Android and web
- [Anton](https://fonts.google.com/specimen/Anton) as the display font for the labels

## Getting started

You need [Node.js](https://nodejs.org/) installed. To run the app on a phone, also install [Expo Go](https://expo.dev/go).

```bash
npm install
npx expo start
```

Then do one of the following:

- **iPhone or Android phone:** scan the QR code with the camera (iOS) or with the Expo Go app (Android). Your phone and computer must be on the same Wi-Fi network; if they can't connect, try `npx expo start --tunnel`.
- **Web:** press `w` in the terminal.
- **Android emulator:** press `a` (requires Android Studio).

You don't need a Mac for iOS development. Expo Go runs the app on an iPhone, and [EAS Build](https://docs.expo.dev/build/introduction/) can build it for the App Store in the cloud.

## Project structure

```
src/
  app/                  Screens (Expo Router: every file is a route)
    _layout.tsx         Root stack, fonts and theme
    index.tsx           Home screen
    [bolum].tsx         "Coming soon" screen for sections not built yet
  components/
    app-header.tsx      Red header band with back and home buttons
    app-footer.tsx      Footer
    screen.tsx          Frame shared by every screen (header, scroll area, footer)
    matchbox-label.tsx  Section button drawn as a matchbox label
    stamp.tsx           "YAKINDA" (coming soon) stamp
  constants/
    app.ts              App name and author
    features.ts         List of sections shown on the home screen
    theme.ts            Colors, spacing and fonts
```

## Adding a section

1. Add an entry to `src/constants/features.ts` (id, title, description, size and colors). It shows up on the home screen right away and opens the "Coming soon" screen.
2. When you start building it, create `src/app/<id>.tsx` (for example, `src/app/takvim.tsx`). That file takes priority over the "Coming soon" screen.

## Scripts

| Command | What it does |
|---|---|
| `npx expo start` | Start the development server |
| `npx expo lint` | Lint the code |
| `npx tsc --noEmit` | Type-check the code |
| `npx expo-doctor` | Check dependencies and configuration |

## Author

Tuna Parlak

## License

Copyright (c) 2026 Tuna Parlak. All rights reserved.

The source code is public for viewing only. You may not use, copy, modify or distribute it without written permission. See [LICENSE](LICENSE) for details, including the notice for starter code from Expo.
