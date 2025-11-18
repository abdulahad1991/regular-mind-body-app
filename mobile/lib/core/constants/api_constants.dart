class ApiConstants {
  static const String baseUrl = 'http://localhost:3000/api';

  // Auth endpoints
  static const String login = '/auth/login';
  static const String register = '/auth/register';
  static const String anonymous = '/auth/anonymous';
  static const String logout = '/auth/logout';
  static const String me = '/auth/me';

  // User endpoints
  static const String users = '/users';
  static const String preferences = '/users/preferences';

  // Streak endpoints
  static const String streaks = '/streaks';
  static const String streakComplete = '/streaks/complete';
  static const String streakHistory = '/streaks/history';
  static const String streakStats = '/streaks/stats';

  // Reset endpoints
  static const String resets = '/resets';
  static const String surpriseReset = '/resets/surprise';
  static const String dailyTask = '/tasks/daily';

  // Mood endpoints
  static const String moods = '/moods';
  static const String moodHistory = '/moods/history';
  static const String moodTrends = '/moods/trends';

  // Journal endpoints
  static const String journals = '/journals';
  static const String journalHistory = '/journals/history';
}
