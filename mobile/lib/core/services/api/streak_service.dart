import '../../../core/models/streak_model.dart';
import 'api_service.dart';

class StreakService {
  final ApiService _apiService;

  StreakService(this._apiService);

  Future<StreakModel> getStreak() async {
    final response = await _apiService.get('/streaks/current');
    return StreakModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<StreakModel> completeDaily() async {
    final response = await _apiService.post('/streaks/complete');
    return StreakModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<StreakModel> completeTask(String taskId) async {
    final response = await _apiService.post('/streaks/task/$taskId/complete');
    return StreakModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<List<String>> getCompletedDates(int year, int month) async {
    final response = await _apiService.get('/streaks/history', queryParameters: {
      'year': year,
      'month': month,
    });
    return (response.data as List<dynamic>).map((e) => e as String).toList();
  }

  Future<Map<String, dynamic>> getStats() async {
    final response = await _apiService.get('/streaks/stats');
    return response.data as Map<String, dynamic>;
  }
}
