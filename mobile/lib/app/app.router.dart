import 'package:flutter/material.dart';
import '../features/onboarding/views/onboarding_view.dart';
import '../features/auth/views/auth_view.dart';
import '../features/home/views/home_view.dart';
import '../features/surprise_reset/views/surprise_reset_view.dart';
import '../features/olive/views/olive_view.dart';
import '../features/breathing/views/breathing_view.dart';
import '../features/mood/views/mood_view.dart';
import '../features/journal/views/journal_view.dart';
import '../features/settings/views/settings_view.dart';

final appRouter = GoRouter(
  initialLocation: '/',
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => const OnboardingView(),
    ),
    GoRoute(
      path: '/auth',
      builder: (context, state) => const AuthView(),
    ),
    GoRoute(
      path: '/home',
      builder: (context, state) => const HomeView(),
    ),
    GoRoute(
      path: '/surprise-reset',
      builder: (context, state) => const SurpriseResetView(),
    ),
    GoRoute(
      path: '/olive',
      builder: (context, state) => const OliveView(),
    ),
    GoRoute(
      path: '/breathing',
      builder: (context, state) => const BreathingView(),
    ),
    GoRoute(
      path: '/mood',
      builder: (context, state) => const MoodView(),
    ),
    GoRoute(
      path: '/journal',
      builder: (context, state) => const JournalView(),
    ),
    GoRoute(
      path: '/settings',
      builder: (context, state) => const SettingsView(),
    ),
  ],
);

// Simple GoRouter implementation for this example
class GoRouter {
  final String initialLocation;
  final List<GoRoute> routes;

  GoRouter({required this.initialLocation, required this.routes});

  RouterConfig<Object> call() {
    return RouterConfig(
      routerDelegate: _RouterDelegate(routes, initialLocation),
      routeInformationParser: _RouteInformationParser(),
    );
  }
}

class GoRoute {
  final String path;
  final Widget Function(BuildContext, dynamic) builder;

  GoRoute({required this.path, required this.builder});
}

class _RouterDelegate extends RouterDelegate<Object> with ChangeNotifier {
  final List<GoRoute> routes;
  final String initialLocation;
  String _currentPath;

  _RouterDelegate(this.routes, this.initialLocation) : _currentPath = initialLocation;

  @override
  Widget build(BuildContext context) {
    final route = routes.firstWhere(
      (r) => r.path == _currentPath,
      orElse: () => routes.first,
    );
    return route.builder(context, null);
  }

  @override
  Future<bool> popRoute() async => false;

  @override
  Future<void> setNewRoutePath(Object configuration) async {}
}

class _RouteInformationParser extends RouteInformationParser<Object> {
  @override
  Future<Object> parseRouteInformation(RouteInformation routeInformation) async {
    return routeInformation.uri.path;
  }
}
