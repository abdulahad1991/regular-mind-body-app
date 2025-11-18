import 'dart:async';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/models/reset_model.dart';
import '../../../core/services/api/reset_service.dart';
import '../../../core/services/api/streak_service.dart';
import '../../../core/services/api/auth_service.dart';

class SurpriseResetViewModel extends BaseViewModel {
  final _resetService = locator<ResetService>();
  final _streakService = locator<StreakService>();
  final _authService = locator<AuthService>();
  final _navigationService = locator<NavigationService>();

  ResetModel? _reset;
  Timer? _timer;
  int _remainingSeconds = 120;
  bool _isRunning = false;
  bool _isCompleted = false;

  String get resetTitle => _reset?.title ?? 'Reset';
  String get resetDescription => _reset?.description ?? '';
  String get resetIcon => _reset?.type.icon ?? '🌿';
  bool get isRunning => _isRunning;
  bool get isCompleted => _isCompleted;

  double get progress {
    if (_reset == null) return 0;
    return 1 - (_remainingSeconds / _reset!.durationSeconds);
  }

  String get formattedTime {
    final minutes = _remainingSeconds ~/ 60;
    final seconds = _remainingSeconds % 60;
    return '${minutes.toString().padLeft(2, '0')}:${seconds.toString().padLeft(2, '0')}';
  }

  String get affirmationMessage {
    final messages = [
      'You took time for yourself today. That matters.',
      'Every moment of calm is a gift to yourself.',
      'You\'re building a stronger mind, one day at a time.',
      'Peace begins with a single breath.',
      'You showed up for yourself today. Be proud.',
    ];
    return messages[DateTime.now().millisecond % messages.length];
  }

  Future<void> init() async {
    setBusy(true);
    try {
      final isPremium = _authService.isPremium;
      _reset = await _resetService.getSurpriseReset(isPremium: isPremium);
      _remainingSeconds = _reset!.durationSeconds;
    } catch (e) {
      // Fallback to local reset
      final isPremium = _authService.isPremium;
      _reset = _resetService.getLocalSurpriseReset(isPremium: isPremium);
      _remainingSeconds = _reset!.durationSeconds;
    } finally {
      setBusy(false);
    }
  }

  void start() {
    _isRunning = true;
    notifyListeners();

    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_remainingSeconds > 0) {
        _remainingSeconds--;
        notifyListeners();
      } else {
        _complete();
      }
    });
  }

  void pause() {
    _isRunning = false;
    _timer?.cancel();
    notifyListeners();
  }

  Future<void> _complete() async {
    _timer?.cancel();
    _isRunning = false;
    _isCompleted = true;
    notifyListeners();

    try {
      if (_reset != null) {
        await _resetService.completeReset(_reset!.id);
        await _streakService.completeDaily();
      }
    } catch (e) {
      // Silently handle error, completion still shown
    }
  }

  void setFavorite() {
    // TODO: Save as favorite activity
    _navigationService.back();
  }

  void goHome() {
    _navigationService.clearStackAndShow('/home');
  }

  void close() {
    _timer?.cancel();
    _navigationService.back();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }
}
