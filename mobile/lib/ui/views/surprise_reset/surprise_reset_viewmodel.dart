import 'dart:async';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';

import '../../../app/app.locator.dart';
import '../../../models/reset_activity_model.dart';
import '../../../services/reset_service.dart';
import '../../../services/streak_service.dart';
import '../../../services/olive_service.dart';

class SurpriseResetViewModel extends BaseViewModel {
  final _navigationService = locator<NavigationService>();
  final _resetService = locator<ResetService>();
  final _streakService = locator<StreakService>();
  final _oliveService = locator<OliveService>();

  ResetActivity? _activity;
  ResetActivity? get activity => _activity;

  Timer? _timer;
  int _secondsRemaining = 0;
  int _totalSeconds = 0;
  bool _isPlaying = false;
  bool _isPaused = false;
  bool _isCompleted = false;

  bool get isPlaying => _isPlaying;
  bool get isPaused => _isPaused;
  bool get isCompleted => _isCompleted;

  double get progress {
    if (_totalSeconds == 0) return 0;
    return 1 - (_secondsRemaining / _totalSeconds);
  }

  String get formattedTimeRemaining {
    final minutes = _secondsRemaining ~/ 60;
    final seconds = _secondsRemaining % 60;
    return '${minutes.toString().padLeft(2, '0')}:${seconds.toString().padLeft(2, '0')}';
  }

  Future<void> loadActivity() async {
    setBusy(true);
    _activity = await _resetService.getSurpriseReset();
    if (_activity != null) {
      _totalSeconds = _activity!.durationSeconds;
      _secondsRemaining = _totalSeconds;
    }
    setBusy(false);
  }

  void startActivity() {
    _isPlaying = true;
    _isPaused = false;
    _startTimer();
    notifyListeners();
  }

  void pauseActivity() {
    if (_isPaused) {
      _isPaused = false;
      _startTimer();
    } else {
      _isPaused = true;
      _timer?.cancel();
    }
    notifyListeners();
  }

  void _startTimer() {
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_secondsRemaining > 0) {
        _secondsRemaining--;
        notifyListeners();
      } else {
        _completeActivity();
      }
    });
  }

  Future<void> _completeActivity() async {
    _timer?.cancel();
    _isPlaying = false;
    _isCompleted = true;
    notifyListeners();

    // Record completion
    if (_activity != null) {
      await _resetService.markActivityCompleted(_activity!.id);
      await _streakService.recordCompletion();
      await _oliveService.recordGrowth();
    }
  }

  void goBack() {
    _timer?.cancel();
    _navigationService.back();
  }

  void finishAndGoHome() {
    _timer?.cancel();
    _navigationService.back();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }
}
