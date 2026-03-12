import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'core/theme.dart';
import 'screens/splash_screen.dart';

void main() async {
  // Ensure native bindings form before starting app
  WidgetsFlutterBinding.ensureInitialized();
  
  // Set preferred system overlays (matching the web theme)
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent, // Transparent status bar
      statusBarIconBrightness: Brightness.light, // Light text for dark bg
      systemNavigationBarColor: Color(0xFF0f172a), // Kairox bg-dark
      systemNavigationBarIconBrightness: Brightness.light,
    ),
  );

  // Restrict to portrait mode for MVP
  await SystemChrome.setPreferredOrientations([
    DeviceOrientation.portraitUp,
    DeviceOrientation.portraitDown,
  ]);

  runApp(const KairoxApp());
}

class KairoxApp extends StatelessWidget {
  const KairoxApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Kairox OS',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.darkTheme,
      home: const SplashScreen(),
    );
  }
}
