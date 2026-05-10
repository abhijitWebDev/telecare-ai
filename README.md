# Telecare AI – Sign In Screen

> **ChaiCode Mobile Development Cohort — Assignment**
> Recreating a Dribbble-inspired telehealth authentication UI using React Native + Expo SDK 55.

---

## App Screenshot

<!-- Replace this image with a real device/emulator screenshot once the app is running -->

| Sign In Screen |
|:-:|
| ![Sign In Screen](./assets/screenshot.png) |

---

## Design Reference

[Osler AI Telehealth – Sign In / Sign Up UI](https://dribbble.com/shots/24783022-osler-AI-Telehealth-Telemedicine-App-Sign-In-Sign-Up-UI)

---

## Tech Stack

| Tool | Version |
|------|---------|
| Expo SDK | 55 |
| React Native | 0.83.6 |
| React | 19.2.0 |
| TypeScript | 5.9 |
| @expo/vector-icons | 15 |

**No third-party UI libraries** — layout built entirely with core React Native components (`View`, `Text`, `TextInput`, `TouchableOpacity`, `ScrollView`, etc.).

---

## Features

- **App logo section** — custom-drawn medical cross rendered with two overlapping Views
- **Heading & subheading** — "Sign In" title with tagline
- **Email input** — with mail icon, focused-state green border
- **Password input** — lock icon + eye toggle for visibility
- **Sign In button** — green with arrow icon, shadow elevation
- **Social login buttons** — Facebook · Google · Instagram
- **Sign Up link** — "Don't have an account? Sign Up."
- **Forgot password link** — tappable green link
- **Keyboard handling** — `KeyboardAvoidingView` + `ScrollView` so fields are never hidden under the keyboard
- **Responsive** — uses `Dimensions` to adapt padding to screen width

---

## Getting Started

```bash
# Clone the repo
git clone <your-repo-url>
cd telehealth-signin

# Install dependencies
npm install

# Start Expo dev server
npx expo start

# Scan QR with Expo Go app (iOS/Android)
# or press 'a' for Android emulator / 'w' for web
```

---

## Project Structure

```
telehealth-signin/
├── App.tsx          # Main screen — all UI lives here
├── app.json         # Expo config
├── index.ts         # Entry point
├── assets/          # Icons & splash
└── package.json
```
