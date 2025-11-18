// GENERATED CODE - DO NOT MODIFY BY HAND

// **************************************************************************
// StackedRouterGenerator
// **************************************************************************

import 'package:flutter/material.dart';

import '../ui/views/startup/startup_view.dart';
import '../ui/views/onboarding/onboarding_view.dart';
import '../ui/views/home/home_view.dart';
import '../ui/views/surprise_reset/surprise_reset_view.dart';
import '../ui/views/breathing/breathing_view.dart';
import '../ui/views/stretch/stretch_view.dart';
import '../ui/views/calming_scene/calming_scene_view.dart';
import '../ui/views/olive_guide/olive_guide_view.dart';
import '../ui/views/journal/journal_view.dart';
import '../ui/views/mood_tracker/mood_tracker_view.dart';
import '../ui/views/mini_games/mini_games_view.dart';
import '../ui/views/settings/settings_view.dart';
import '../ui/views/subscription/subscription_view.dart';
import '../ui/views/profile/profile_view.dart';
import '../ui/views/privacy/privacy_view.dart';

class Routes {
  static const String startupView = '/';
  static const String onboardingView = '/onboarding-view';
  static const String homeView = '/home-view';
  static const String surpriseResetView = '/surprise-reset-view';
  static const String breathingView = '/breathing-view';
  static const String stretchView = '/stretch-view';
  static const String calmingSceneView = '/calming-scene-view';
  static const String oliveGuideView = '/olive-guide-view';
  static const String journalView = '/journal-view';
  static const String moodTrackerView = '/mood-tracker-view';
  static const String miniGamesView = '/mini-games-view';
  static const String settingsView = '/settings-view';
  static const String subscriptionView = '/subscription-view';
  static const String profileView = '/profile-view';
  static const String privacyView = '/privacy-view';
  static const all = <String>{
    startupView,
    onboardingView,
    homeView,
    surpriseResetView,
    breathingView,
    stretchView,
    calmingSceneView,
    oliveGuideView,
    journalView,
    moodTrackerView,
    miniGamesView,
    settingsView,
    subscriptionView,
    profileView,
    privacyView,
  };
}

class StackedRouter {
  Route<dynamic>? onGenerateRoute(RouteSettings settings) {
    switch (settings.name) {
      case Routes.startupView:
        return MaterialPageRoute(
          builder: (_) => const StartupView(),
          settings: settings,
        );
      case Routes.onboardingView:
        return MaterialPageRoute(
          builder: (_) => const OnboardingView(),
          settings: settings,
        );
      case Routes.homeView:
        return MaterialPageRoute(
          builder: (_) => const HomeView(),
          settings: settings,
        );
      case Routes.surpriseResetView:
        return MaterialPageRoute(
          builder: (_) => const SurpriseResetView(),
          settings: settings,
        );
      case Routes.breathingView:
        return MaterialPageRoute(
          builder: (_) => const BreathingView(),
          settings: settings,
        );
      case Routes.stretchView:
        return MaterialPageRoute(
          builder: (_) => const StretchView(),
          settings: settings,
        );
      case Routes.calmingSceneView:
        return MaterialPageRoute(
          builder: (_) => const CalmingSceneView(),
          settings: settings,
        );
      case Routes.oliveGuideView:
        return MaterialPageRoute(
          builder: (_) => const OliveGuideView(),
          settings: settings,
        );
      case Routes.journalView:
        return MaterialPageRoute(
          builder: (_) => const JournalView(),
          settings: settings,
        );
      case Routes.moodTrackerView:
        return MaterialPageRoute(
          builder: (_) => const MoodTrackerView(),
          settings: settings,
        );
      case Routes.miniGamesView:
        return MaterialPageRoute(
          builder: (_) => const MiniGamesView(),
          settings: settings,
        );
      case Routes.settingsView:
        return MaterialPageRoute(
          builder: (_) => const SettingsView(),
          settings: settings,
        );
      case Routes.subscriptionView:
        return MaterialPageRoute(
          builder: (_) => const SubscriptionView(),
          settings: settings,
        );
      case Routes.profileView:
        return MaterialPageRoute(
          builder: (_) => const ProfileView(),
          settings: settings,
        );
      case Routes.privacyView:
        return MaterialPageRoute(
          builder: (_) => const PrivacyView(),
          settings: settings,
        );
      default:
        return null;
    }
  }
}
