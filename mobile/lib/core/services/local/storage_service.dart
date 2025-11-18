import 'dart:convert';
import 'package:hive_flutter/hive_flutter.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../../models/user_model.dart';

class StorageService {
  late Box _settingsBox;
  late Box _cacheBox;
  final _secureStorage = const FlutterSecureStorage();

  Future<void> init() async {
    _settingsBox = await Hive.openBox('settings');
    _cacheBox = await Hive.openBox('cache');
  }

  // Secure storage for sensitive data
  Future<void> saveToken(String token) async {
    await _secureStorage.write(key: 'auth_token', value: token);
  }

  Future<String?> getToken() async {
    return await _secureStorage.read(key: 'auth_token');
  }

  Future<void> saveEncryptionKey(String key) async {
    await _secureStorage.write(key: 'encryption_key', value: key);
  }

  Future<String?> getEncryptionKey() async {
    return await _secureStorage.read(key: 'encryption_key');
  }

  // User data
  Future<void> saveUser(UserModel user) async {
    await _settingsBox.put('user', jsonEncode(user.toJson()));
  }

  Future<UserModel?> getUser() async {
    final userJson = _settingsBox.get('user') as String?;
    if (userJson == null) return null;
    return UserModel.fromJson(jsonDecode(userJson) as Map<String, dynamic>);
  }

  // Settings
  Future<void> saveSetting(String key, dynamic value) async {
    await _settingsBox.put(key, value);
  }

  T? getSetting<T>(String key, {T? defaultValue}) {
    return _settingsBox.get(key, defaultValue: defaultValue) as T?;
  }

  bool get isFirstLaunch => getSetting<bool>('isFirstLaunch', defaultValue: true) ?? true;

  Future<void> setFirstLaunch(bool value) async {
    await saveSetting('isFirstLaunch', value);
  }

  bool get hasCompletedOnboarding => getSetting<bool>('completedOnboarding', defaultValue: false) ?? false;

  Future<void> setCompletedOnboarding(bool value) async {
    await saveSetting('completedOnboarding', value);
  }

  // Cache
  Future<void> cacheData(String key, dynamic data) async {
    await _cacheBox.put(key, jsonEncode(data));
  }

  dynamic getCachedData(String key) {
    final data = _cacheBox.get(key) as String?;
    if (data == null) return null;
    return jsonDecode(data);
  }

  Future<void> clearCache() async {
    await _cacheBox.clear();
  }

  // Clear all data
  Future<void> clearAll() async {
    await _secureStorage.deleteAll();
    await _settingsBox.clear();
    await _cacheBox.clear();
  }
}
