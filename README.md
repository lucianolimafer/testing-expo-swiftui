# Expo SwiftUI Native Modules

This project is a small Expo Router app that demonstrates how to render native
SwiftUI controls from React Native by using `@expo/ui/swift-ui`.

The example in this repo is a Liquid Glass theme toggle built in
[`components/theme-toggle.tsx`](components/theme-toggle.tsx). It is mounted from
[`app/(tabs)/index.tsx`](app/(tabs)/index.tsx) and shown only on iOS, because
SwiftUI components are native iOS views.

## Demo

https://github.com/user-attachments/assets/6a613b6f-ce3e-400f-bd28-fdce5f1e21dd

## Requirements

- Node.js
- npm
- Xcode and an iOS Simulator, or a physical iOS device
- Expo CLI through `npx expo`

SwiftUI views from `@expo/ui/swift-ui` require a native iOS runtime. Use a
development build or `expo run:ios`; they are not meant to be tested inside the
standard Expo Go sandbox.

## Get Started

Install dependencies:

```bash
npm install
```

Run the iOS app:

```bash
npm run ios
```

Or start Metro and open a development build:

```bash
npm start
```

## How SwiftUI Is Used From Expo

The native SwiftUI API is exposed through two imports:

```tsx
import { Host, ZStack, Text, Image, Capsule } from '@expo/ui/swift-ui';
import { frame, foregroundStyle, onTapGesture } from '@expo/ui/swift-ui/modifiers';
```

`Host` is the bridge container that mounts SwiftUI content inside the React
Native tree. Every SwiftUI component tree should be wrapped in a `Host`.

```tsx
import { Host, Text } from '@expo/ui/swift-ui';
import { font, foregroundStyle } from '@expo/ui/swift-ui/modifiers';

export function NativeTitle() {
  return (
    <Host>
      <Text modifiers={[font({ size: 24, weight: 'bold' }), foregroundStyle('#FFFFFF')]}>
        SwiftUI from Expo
      </Text>
    </Host>
  );
}
```

SwiftUI styling and behavior are applied with `modifiers`. They work like a
typed version of SwiftUI modifiers, passed as an array to the component:

```tsx
<Capsule
  modifiers={[
    frame({ width: 220, height: 80 }),
    onTapGesture(() => console.log('Tapped native SwiftUI view')),
  ]}
/>
```

## Example: Liquid Glass Toggle

The toggle in this project uses:

- `Host` to mount SwiftUI inside React Native.
- `ZStack`, `HStack`, and `Spacer` for native SwiftUI layout.
- `Capsule` for the pill and thumb shapes.
- `Image` with SF Symbols through `systemName`.
- `glassEffect`, `shadow`, `opacity`, `offset`, and `zIndex` modifiers for the
  visual treatment.
- `animation(Animation.spring(...), value)` to animate native SwiftUI state
  changes.
- React state from `context/theme-context.tsx` to control the native view.

The home screen guards the component with `Platform.OS === 'ios'`:

```tsx
{Platform.OS === 'ios' ? (
  <ThemeToggle />
) : (
  <ThemedText>SwiftUI components are iOS-only</ThemedText>
)}
```

Use the same pattern for any SwiftUI-only module so Android and web builds can
render a fallback instead of trying to load iOS-native UI.

## Adding Another SwiftUI Component

1. Create a React component in `components/`.
2. Import SwiftUI primitives from `@expo/ui/swift-ui`.
3. Wrap the SwiftUI tree in `Host`.
4. Apply native styling and interactions with modifiers from
   `@expo/ui/swift-ui/modifiers`.
5. Render it behind an iOS platform guard when used from shared screens.

## Useful Commands

```bash
npm start
npm run ios
npm run android
npm run web
npm run lint
```

Android and web can still run the app, but the SwiftUI example renders the
fallback message on those platforms.
