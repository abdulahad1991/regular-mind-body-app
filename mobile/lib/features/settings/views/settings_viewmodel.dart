import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/services/api/auth_service.dart';
import '../../../core/services/local/storage_service.dart';
import '../../../core/services/local/notification_service.dart';

class SettingsViewModel extends BaseViewModel {
  final _authService = locator<AuthService>();
  final _storageService = locator<StorageService>();
  final _notificationService = locator<NotificationService>();
  final _navigationService = locator<NavigationService>();
  final _dialogService = locator<DialogService>();

  bool _notificationsEnabled = true;
  bool _soundEnabled = true;
  bool _localStorageOnly = false;
  TimeOfDay _reminderTime = const TimeOfDay(hour: 9, minute: 0);

  bool get notificationsEnabled => _notificationsEnabled;
  bool get soundEnabled => _soundEnabled;
  bool get localStorageOnly => _localStorageOnly;
  bool get isPremium => _authService.isPremium;

  String get reminderTime =>
      '${_reminderTime.hour.toString().padLeft(2, '0')}:${_reminderTime.minute.toString().padLeft(2, '0')}';

  Future<void> init() async {
    final prefs = _authService.currentUser?.preferences;
    if (prefs != null) {
      _notificationsEnabled = prefs.notificationsEnabled;
      _soundEnabled = prefs.soundEnabled;
      _localStorageOnly = prefs.localStorageOnly;

      final timeParts = prefs.notificationTime.split(':');
      _reminderTime = TimeOfDay(
        hour: int.parse(timeParts[0]),
        minute: int.parse(timeParts[1]),
      );
    }
    notifyListeners();
  }

  Future<void> setNotificationsEnabled(bool value) async {
    _notificationsEnabled = value;
    notifyListeners();

    if (value) {
      await _notificationService.scheduleDailyReminder(
        hour: _reminderTime.hour,
        minute: _reminderTime.minute,
        title: 'Time for your daily reset',
        body: 'Olive is waiting for you!',
      );
    } else {
      await _notificationService.cancelAllNotifications();
    }
  }

  Future<void> setSoundEnabled(bool value) async {
    _soundEnabled = value;
    notifyListeners();
  }

  Future<void> setLocalStorageOnly(bool value) async {
    _localStorageOnly = value;
    notifyListeners();
  }

  Future<void> selectReminderTime(BuildContext context) async {
    final time = await showTimePicker(
      context: context,
      initialTime: _reminderTime,
    );

    if (time != null) {
      _reminderTime = time;
      notifyListeners();

      if (_notificationsEnabled) {
        await _notificationService.scheduleDailyReminder(
          hour: time.hour,
          minute: time.minute,
          title: 'Time for your daily reset',
          body: 'Olive is waiting for you!',
        );
      }
    }
  }

  void openPrivacyDashboard() {
    // Navigate to privacy dashboard
  }

  Future<void> confirmDeleteAllData() async {
    final result = await _dialogService.showConfirmationDialog(
      title: 'Delete All Data',
      description: 'This will permanently delete all your data including journals, mood logs, and streaks. This action cannot be undone.',
      confirmationTitle: 'Delete',
      cancelTitle: 'Cancel',
    );

    if (result?.confirmed == true) {
      await _storageService.clearAll();
      await _authService.deleteAccount();
      _navigationService.clearStackAndShow('/auth');
    }
  }

  void openSubscription() {
    // Navigate to subscription page
  }

  Future<void> signOut() async {
    await _authService.signOut();
    _navigationService.clearStackAndShow('/auth');
  }

  void openTerms() {
    // Open terms URL
  }

  void openPrivacyPolicy() {
    // Open privacy policy URL
  }
}
