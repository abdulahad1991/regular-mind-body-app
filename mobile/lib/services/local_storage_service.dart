import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import 'package:shared_preferences/shared_preferences.dart';

class LocalStorageService {
  late SharedPreferences _prefs;
  final FlutterSecureStorage _secureStorage = const FlutterSecureStorage();

  Future<void> initialize() async {
    _prefs = await SharedPreferences.getInstance();
  }

  // Auth Token (Secure)
  Future<void> saveAuthToken(String token) async {
    await _secureStorage.write(key: 'auth_token', value: token);
  }

  Future<String?> getAuthToken() async {
    return await _secureStorage.read(key: 'auth_token');
  }

  Future<void> clearAuthToken() async {
    await _secureStorage.delete(key: 'auth_token');
  }

  // Onboarding
  bool get hasSeenOnboarding => _prefs.getBool('has_seen_onboarding') ?? false;

  Future<void> setHasSeenOnboarding(bool value) async {
    await _prefs.setBool('has_seen_onboarding', value);
  }

  // Favorite Activity
  String? get favoriteActivity => _prefs.getString('favorite_activity');

  Future<void> setFavoriteActivity(String activity) async {
    await _prefs.setString('favorite_activity', activity);
  }

  // Notification Settings
  bool get notificationsEnabled => _prefs.getBool('notifications_enabled') ?? true;

  Future<void> setNotificationsEnabled(bool value) async {
    await _prefs.setBool('notifications_enabled', value);
  }

  String get notificationTime => _prefs.getString('notification_time') ?? '09:00';

  Future<void> setNotificationTime(String time) async {
    await _prefs.setString('notification_time', time);
  }

  // Theme Settings
  String get themeMode => _prefs.getString('theme_mode') ?? 'system';

  Future<void> setThemeMode(String mode) async {
    await _prefs.setString('theme_mode', mode);
  }

  // Olive Personality
  String get olivePersonality => _prefs.getString('olive_personality') ?? 'gentle';

  Future<void> setOlivePersonality(String personality) async {
    await _prefs.setString('olive_personality', personality);
  }

  // Clear All Data
  Future<void> clearAllData() async {
    await _prefs.clear();
    await _secureStorage.deleteAll();
  }
}
