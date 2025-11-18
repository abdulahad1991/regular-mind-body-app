import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';

import '../../../app/app.locator.dart';
import '../../../app/app.router.dart';
import '../../../services/olive_service.dart';
import '../../../services/streak_service.dart';

class HomeViewModel extends ReactiveViewModel {
  final _navigationService = locator<NavigationService>();
  final _oliveService = locator<OliveService>();
  final _streakService = locator<StreakService>();

  @override
  List<ListenableServiceMixin> get listenableServices => [
    _oliveService,
    _streakService,
  ];

  String get oliveAffirmation => _oliveService.getAffirmation();
  String get dailyTask => _oliveService.getDailyTask();
  int get currentStreak => _streakService.streakCount;
  int get longestStreak => _streakService.longestStreak;
  bool get completedToday => _streakService.completedToday;

  Future<void> initialize() async {
    setBusy(true);
    await Future.wait([
      _oliveService.fetchOliveState(),
      _streakService.fetchStreak(),
    ]);
    setBusy(false);
  }

  Future<void> startSurpriseReset() async {
    await _navigationService.navigateToSurpriseResetView();
  }

  void navigateToBreathing() {
    _navigationService.navigateToBreathingView();
  }

  void navigateToStretch() {
    _navigationService.navigateToStretchView();
  }

  void navigateToMiniGames() {
    _navigationService.navigateToMiniGamesView();
  }

  void navigateToJournal() {
    _navigationService.navigateToJournalView();
  }

  void navigateToMoodTracker() {
    _navigationService.navigateToMoodTrackerView();
  }

  void navigateToCalmingScene() {
    _navigationService.navigateToCalmingSceneView();
  }

  void navigateToSettings() {
    _navigationService.navigateToSettingsView();
  }
}
