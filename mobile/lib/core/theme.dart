import 'package:flutter/material.dart';

class AppTheme {
  // Kairox Color Palette
  static const Color primaryColor = Color(0xFF6366f1); // Indigo-500
  static const Color backgroundColor = Color(0xFF020817); // bg-dark
  static const Color cardColor = Color(0xFF0f172a); // bg-card
  static const Color textColor = Colors.white;
  static const Color textMutedColor = Color(0xFF94a3b8);
  static const Color successColor = Color(0xFF10b981); // Emerald-500

  static ThemeData get darkTheme {
    return ThemeData(
      useMaterial3: true,
      brightness: Brightness.dark,
      primaryColor: primaryColor,
      scaffoldBackgroundColor: backgroundColor,
      appBarTheme: const AppBarTheme(
        backgroundColor: backgroundColor,
        elevation: 0,
        centerTitle: true,
        iconTheme: IconThemeData(color: textColor),
        titleTextStyle: TextStyle(
          color: textColor,
          fontSize: 18,
          fontWeight: FontWeight.bold,
        ),
      ),
      colorScheme: const ColorScheme.dark(
        primary: primaryColor,
        secondary: primaryColor,
        surface: cardColor,
        background: backgroundColor,
        error: Colors.redAccent,
      ),
      textTheme: const TextTheme(
        bodyLarge: TextStyle(color: textColor),
        bodyMedium: TextStyle(color: textMutedColor),
      ),
    );
  }
}
