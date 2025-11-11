# RAAJ Cartoon Studio — Free Prototype

This is a **free, local-build Expo prototype** of RAAJ Cartoon Studio. It includes:
- App.js: lightweight script generator + TTS using `expo-speech`
- package.json and scripts to run locally on your machine or phone
- eas.json (optional) for EAS builds later

## How to run (100% FREE, on your PC + Android phone)

Prerequisites:
- Node.js (>=16), npm
- Android device with USB debugging enabled (or emulator)
- Expo CLI: `npm install -g expo-cli` (optional) or use `npx`

Steps:

1. Extract the ZIP and open terminal in the project folder.
2. Install dependencies:
   ```
   npm install
   ```
3. Start Metro / Expo:
   ```
   npm run start
   ```
4. To run directly on your connected Android device:
   ```
   npx expo run:android
   ```
   (This will build and install the app on your phone. For first-time runs Android Studio / build tools may be required.)

## What this prototype does
- Generate short 30-60s cartoon-style scripts from a topic (local templates).
- Play TTS using device's speech engine (`expo-speech`) in Hindi / Marwadi / English.
- Add simple storyboard slides (no image uploading in this free prototype).
- Export and further editing can be done using mobile editors or by upgrading to ffmpeg-native integration.

## Next steps I can provide (free)
- A ready `build.sh` and signing guide for local signed APK.
- Native Android TextToSpeech integration (Kotlin) and `ffmpeg-kit` snippets to mux audio+video.
- A full a0.dev exported repo if you want a more polished starting point.

If you want me to add `build.sh` (auto build + sign) or the native TTS module files, reply: `add build` or `add native-tts`.