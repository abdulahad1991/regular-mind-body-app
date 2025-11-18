import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/streak_model.dart';
import 'api_service.dart';

class StreakService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();

  Streak? _currentStreak;
  Streak? get currentStreak => _currentStreak;

  int get streakCount => _currentStreak?.currentStreak ?? 0;
  int get longestStreak => _currentStreak?.longestStreak ?? 0;
  bool get completedToday => _currentStreak?.completedToday ?? false;

  StreakService() {
    listenToReactiveValues([_currentStreak]);
  }

  Future<void> fetchStreak() async {
    try {
      final response = await _apiService.get('/streaks/current');
      if (response.statusCode == 200) {
        _currentStreak = Streak.fromJson(response.data);
        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  Future<bool> recordCompletion() async {
    try {
      final response = await _apiService.post('/streaks/complete');
      if (response.statusCode == 200) {
        _currentStreak = Streak.fromJson(response.data);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<List<DateTime>> getCompletionHistory({int days = 30}) async {
    try {
      final response = await _apiService.get('/streaks/history', queryParameters: {
        'days': days,
      });
      if (response.statusCode == 200) {
        final dates = (response.data as List)
            .map((date) => DateTime.parse(date))
            .toList();
        return dates;
      }
      return [];
    } catch (e) {
      return [];
    }
  }
}
