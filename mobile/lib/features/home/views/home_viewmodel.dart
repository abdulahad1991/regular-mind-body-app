import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/models/streak_model.dart';
import '../../../core/models/reset_model.dart';
import '../../../core/services/api/auth_service.dart';
import '../../../core/services/api/streak_service.dart';
import '../../../core/services/api/reset_service.dart';

class HomeViewModel extends BaseViewModel {
  final _authService = locator<AuthService>();
  final _streakService = locator<StreakService>();
  final _resetService = locator<ResetService>();
  final _navigationService = locator<NavigationService>();

  StreakModel? _streak;
  DailyTask? _dailyTask;
  int _currentNavIndex = 0;

  String? get userName => _authService.currentUser?.name;
  int get currentStreak => _streak?.currentStreak ?? 0;
  String get oliveGrowthStage => _streak?.growthStage.displayName ?? 'Seed';
  int get currentNavIndex => _currentNavIndex;

  String get streakMessage {
    if (currentStreak == 0) {
      return 'Start your journey today';
    } else if (currentStreak == 1) {
      return 'Great start! Keep going!';
    } else if (currentStreak < 7) {
      return '$currentStreak days strong!';
    } else if (currentStreak < 30) {
      return 'Amazing! $currentStreak day streak!';
    } else {
      return 'Incredible! $currentStreak days!';
    }
  }

  String get dailyTaskTitle => _dailyTask?.title ?? 'Loading...';
  String get dailyTaskDescription => _dailyTask?.description ?? '';
  bool get dailyTaskCompleted => _dailyTask?.isCompleted ?? false;

  Future<void> init() async {
    setBusy(true);
    try {
      await Future.wait([
        _loadStreak(),
        _loadDailyTask(),
      ]);
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  Future<void> _loadStreak() async {
    try {
      _streak = await _streakService.getStreak();
      notifyListeners();
    } catch (e) {
      // Use local default if API fails
      _streak = StreakModel(
        id: 'local',
        userId: _authService.currentUser?.id ?? '',
        lastCompletedDate: DateTime.now(),
      );
    }
  }

  Future<void> _loadDailyTask() async {
    try {
      _dailyTask = await _resetService.getDailyTask();
      notifyListeners();
    } catch (e) {
      // Use default task if API fails
      _dailyTask = const DailyTask(
        id: 'default',
        title: 'Take a mindful moment',
        description: 'Pause for 1 minute and focus on your breath',
        durationSeconds: 60,
      );
    }
  }

  void startSurpriseReset() {
    _navigationService.navigateTo('/surprise-reset');
  }

  Future<void> completeDailyTask() async {
    if (_dailyTask == null || _dailyTask!.isCompleted) return;

    try {
      _streak = await _streakService.completeTask(_dailyTask!.id);
      _dailyTask = DailyTask(
        id: _dailyTask!.id,
        title: _dailyTask!.title,
        description: _dailyTask!.description,
        durationSeconds: _dailyTask!.durationSeconds,
        isCompleted: true,
      );
      notifyListeners();
    } catch (e) {
      setError(e);
    }
  }

  void openBreathing() {
    _navigationService.navigateTo('/breathing');
  }

  void openMood() {
    _navigationService.navigateTo('/mood');
  }

  void openJournal() {
    _navigationService.navigateTo('/journal');
  }

  void openSettings() {
    _navigationService.navigateTo('/settings');
  }

  void setNavIndex(int index) {
    _currentNavIndex = index;
    notifyListeners();

    switch (index) {
      case 0:
        // Already on home
        break;
      case 1:
        _navigationService.navigateTo('/olive');
        break;
      case 2:
        // Navigate to insights
        break;
    }
  }
}
