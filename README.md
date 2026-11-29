# Peaceful Yoga

A calm, mobile-first yoga companion built with **React Native + TypeScript**. Peaceful Yoga helps you understand the anatomy behind each pose, assemble your own practice sequence step by step, and keep a reflective practice journal — all in a soft, low-stimulation interface designed to feel like a quiet studio rather than a fitness dashboard.

> Prototype status: a functional single-user front end. Screens, navigation, state flow and animations work on device; there is no backend, authentication or persistent storage yet (see [Current scope](#current-scope)).

---

## Features

### Home
- Greeting header with an avatar placeholder.
- Filter chips — **Energy Boost**, **Deep Stretch**, **Mindful Meditate** — with a single active selection (apricot fill, burnt-peach border).
- "Find Your Inner Peace" section with a **Move of the Week** feature card that opens the pose-detail screen.

### Move of the Week
- Dedicated stack screen with a back button and the full anatomy card of the featured pose (currently the first pose in the library).

### Pose anatomy card
- 2D pose illustration area (remote placeholder art until local illustrations are added).
- **Tap-to-highlight animation**: tapping the illustration pulses a translucent highlight over the pose's target region, animated with `react-native-reanimated` shared values (`withSequence` + `withTiming`).
- Korean name, English and Sanskrit names, a mindful-cue sentence, the list of target muscles, and a horizontally scrolling **Prerequisite Flow** (warm-up poses; poses without prerequisites show a "start here" message).

### Sequence Builder
- Build a sequence from the pose library: tap a pose to append a step with a default 30-second hold.
- Horizontal **"My Sequence"** timeline; selecting a step previews that pose's anatomy card in the top preview pane.
- Pose library search filters by Korean or English name.
- **Finish practice** button hands the finished sequence to the journal screen.

### Mindful Log (practice journal)
- Chronological list of entries with date, title and body.
- Floating **+** button opens a bottom-sheet modal to write a new entry; saving prepends it with today's date (`ko-KR` locale).
- Arriving from the Sequence Builder opens the modal pre-filled with a summary of how many poses were practiced.

### Profile
- Placeholder tab, reserved for account and preferences.

---

## Tech stack

| Area | Used in this project |
| --- | --- |
| Runtime | React Native `0.82.1`, React `19.1.1`, Hermes, New Architecture enabled |
| Language | TypeScript `5.8` (`@react-native/typescript-config`) |
| Expo | Expo SDK 54 packages (`expo`, `expo-gl`, `expo-modules-core`, `@expo/metro-runtime`), Expo Metro config, Expo autolinking in the Android build; native `android/` and `ios/` projects are checked in |
| Navigation | `@react-navigation/native` 7, `@react-navigation/bottom-tabs` 7, `@react-navigation/stack` 7 |
| Styling | `styled-components` 6 (`styled-components/native`) and a shared color theme |
| Animation | `react-native-reanimated` 4 (+ `react-native-worklets`), `react-native-gesture-handler` |
| 3D (prototype) | `three` 0.182, `@react-three/fiber` 9, `@react-three/drei` 10, `expo-gl` |
| UI utilities | `react-native-safe-area-context`, `react-native-screens`, `react-native-vector-icons` / `@expo/vector-icons` (Ionicons), `react-native-haptic-feedback` |
| Tooling | ESLint (`@react-native/eslint-config`), Prettier, Jest (`react-native` preset) |

---

## Project structure

```
.
├── App.tsx                      # Entry component: SafeAreaProvider + navigator
├── index.js                     # AppRegistry registration (with web root handling)
├── src/
│   ├── navigation/
│   │   └── AppNavigator.tsx     # Root stack (tabs + Move of the Week) and bottom tabs
│   ├── screens/
│   │   ├── HomeScreen/          # Home tab: header, filter chips, feature card
│   │   ├── MoveOfTheWeekScreen/ # Pose detail screen
│   │   ├── SequenceBuilderScreen/
│   │   ├── MindfulLogScreen/    # Journal list + write modal
│   │   └── ClassesScreen/       # Class browser (built, not yet in the tab bar)
│   ├── components/
│   │   ├── PoseAnatomyCard.tsx  # Anatomy card with animated highlight
│   │   └── MindfulMuscleGuide.tsx # 3D muscle-anatomy prototype (not yet wired)
│   ├── data/
│   │   └── poseData.ts          # Curated pose library (5 poses) + lookup helper
│   ├── theme/
│   │   └── colors.ts            # Shared color tokens
│   └── types/
│       ├── types.ts             # Pose, SequenceStep, Sequence
│       └── r3f.d.ts             # JSX typings for the three.js elements used
├── __tests__/App.test.tsx       # Smoke test rendering the app
├── android/                     # Android native project (Gradle, Kotlin entry points, resources)
├── ios/                         # iOS native project (Podfile, Swift AppDelegate, asset catalog)
├── app.json · babel.config.js · metro.config.js · tsconfig.json · jest.config.js
├── .eslintrc.js · .prettierrc.js · .watchmanconfig · Gemfile
└── .env.example
```

### Pose library

`src/data/poseData.ts` holds the poses the UI reads from. Each pose carries an id, Korean/English/Sanskrit names, an illustration reference, target muscles, prerequisite poses and a mindful guide line:

| Pose | Sanskrit | Focus |
| --- | --- | --- |
| 견상 자세 · Downward Facing Dog | Adho Mukha Svanasana | Spine, hamstrings, calves |
| 전사 자세 II · Warrior II | Virabhadrasana II | Lower body, hips, arms |
| 나무 자세 · Tree Pose | Vrksasana | Core, ankles, balance |
| 아기 자세 · Child's Pose | Balasana | Back, hips, rest |
| 송장 자세 · Corpse Pose | Savasana | Full-body relaxation |

### Design tokens

`src/theme/colors.ts`

| Token | Hex | Role |
| --- | --- | --- |
| `LavenderFog` | `#D5C9DD` | App background |
| `Eggshell` | `#F4F1DE` | Cards and surfaces |
| `Ganache` | `#34292A` | Primary text |
| `BurntPeach` | `#E07A5F` | Primary action / active accent |
| `ApricotCream` | `#F2C0B8` | Secondary accent (selected chips) |
| `MutedTeal` | `#81B29A` | Secondary icons and labels |

---

## Getting started

Requirements: **Node.js 20 or newer**, and either Xcode (iOS) or the Android SDK (Android) for native builds.

```bash
# 1. Install dependencies
npm install

# 2. Local environment file
cp .env.example .env

# 3. Start Metro
npm start

# 4. Run the app in another terminal
npm run ios       # iOS simulator / device
npm run android   # Android emulator / device
npm run web       # Expo web target
```

iOS native dependencies:

```bash
cd ios && pod install && cd ..
```

Android builds read the SDK location from `android/local.properties`, which is machine-specific and intentionally not committed. Create it with:

```
sdk.dir=/path/to/Android/Sdk
```

Quality checks:

```bash
npm run lint
npm test
```

---

## Current scope

This repository is a front-end prototype focused on interaction design and the practice flow.

- **In memory only.** Sequences and journal entries live in React state; nothing is persisted between launches.
- **No backend yet.** There is no sign-in, class booking or payment integration, and the class data shown in the unused class browser is mock data.
- **Placeholder artwork.** Pose illustrations are loaded from a remote placeholder service; the data model already expects local artwork.
- **Built but not mounted.**
  - `src/screens/ClassesScreen/ClassesScreen.tsx` — class browser with search UI, currently commented out of the tab bar.
  - `src/components/MindfulMuscleGuide.tsx` — an early 3D take on the anatomy card: a `@react-three/fiber` canvas with a geometric body whose muscle groups are tappable, paired with `OrbitControls`, haptic feedback and an info sheet. It runs on the component level but is not yet wired into navigation.
- **Static copy.** Some strings (for example the home greeting) are fixed design copy rather than user data.

Planned next steps: local pose artwork, persistent storage for sequences and logs, and promoting the 3D muscle guide into the main anatomy experience.
