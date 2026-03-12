# Kairox Mobile App Installation Guide

This is a Flutter wrapper for the Kairox web application. Because the Flutter SDK wasn't detected on your system during generation, the project files have been built manually.

## How to Compile and Run

1. **Install Flutter SDK**: 
   Download and install the Flutter SDK from the [official website](https://docs.flutter.dev/get-started/install/windows).

2. **Verify Installation**:
   Open a terminal and run `flutter doctor` to ensure all paths are correct.

3. **Initialize the Project**:
   Since the codebase was generated manually, you must first create the underlying Android and iOS project shells. Navigate to `mobile/` in your terminal and run:
   ```bash
   flutter create . --platforms android,ios
   ```

4. **Install Dependencies**:
   ```bash
   flutter pub get
   ```

5. **Run the App**:
   Ensure you have an emulator running or a physical device connected via USB.
   ```bash
   flutter run
   ```

6. **Build an APK for Android Production**:
   ```bash
   flutter build apk --release
   ```

## Production Target

By default, the WebView targets `http://10.0.2.2:5173` which is the Android emulator's alias for your machine's `localhost`. 
Once you deploy your React app to Vercel/Render, update the URL in `lib/core/constants.dart` to your production URL.
