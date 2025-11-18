import 'dart:async';
import 'package:stacked/stacked.dart';

enum BreathingPhase { inhale, hold, exhale, rest }

class BreathingViewModel extends BaseViewModel {
  Timer? _timer;
  Timer? _phaseTimer;
  int _totalSeconds = 120;
  int _remainingSeconds = 120;
  bool _isRunning = false;
  BreathingPhase _currentPhase = BreathingPhase.inhale;

  // 4-7-8 breathing pattern (in seconds)
  static const int inhaleDuration = 4000;
  static const int holdDuration = 7000;
  static const int exhaleDuration = 8000;

  bool get isRunning => _isRunning;
  BreathingPhase get currentPhase => _currentPhase;

  String get instruction {
    switch (_currentPhase) {
      case BreathingPhase.inhale:
        return 'Breathe In';
      case BreathingPhase.hold:
        return 'Hold';
      case BreathingPhase.exhale:
        return 'Breathe Out';
      case BreathingPhase.rest:
        return 'Rest';
    }
  }

  String get phaseEmoji {
    switch (_currentPhase) {
      case BreathingPhase.inhale:
        return '🌬️';
      case BreathingPhase.hold:
        return '✨';
      case BreathingPhase.exhale:
        return '💨';
      case BreathingPhase.rest:
        return '🌙';
    }
  }

  int get phaseDuration {
    switch (_currentPhase) {
      case BreathingPhase.inhale:
        return inhaleDuration;
      case BreathingPhase.hold:
        return holdDuration;
      case BreathingPhase.exhale:
        return exhaleDuration;
      case BreathingPhase.rest:
        return 1000;
    }
  }

  double get circleSize {
    switch (_currentPhase) {
      case BreathingPhase.inhale:
        return 200;
      case BreathingPhase.hold:
        return 200;
      case BreathingPhase.exhale:
        return 100;
      case BreathingPhase.rest:
        return 100;
    }
  }

  String get formattedTime {
    final minutes = _remainingSeconds ~/ 60;
    final seconds = _remainingSeconds % 60;
    return '${minutes.toString().padLeft(2, '0')}:${seconds.toString().padLeft(2, '0')}';
  }

  void start() {
    _isRunning = true;
    notifyListeners();

    _timer = Timer.periodic(const Duration(seconds: 1), (timer) {
      if (_remainingSeconds > 0) {
        _remainingSeconds--;
        notifyListeners();
      } else {
        stop();
      }
    });

    _startBreathingCycle();
  }

  void _startBreathingCycle() {
    _nextPhase();
  }

  void _nextPhase() {
    if (!_isRunning) return;

    _phaseTimer?.cancel();

    _phaseTimer = Timer(Duration(milliseconds: phaseDuration), () {
      switch (_currentPhase) {
        case BreathingPhase.inhale:
          _currentPhase = BreathingPhase.hold;
          break;
        case BreathingPhase.hold:
          _currentPhase = BreathingPhase.exhale;
          break;
        case BreathingPhase.exhale:
          _currentPhase = BreathingPhase.rest;
          break;
        case BreathingPhase.rest:
          _currentPhase = BreathingPhase.inhale;
          break;
      }
      notifyListeners();
      _nextPhase();
    });
  }

  void pause() {
    _isRunning = false;
    _timer?.cancel();
    _phaseTimer?.cancel();
    notifyListeners();
  }

  void stop() {
    pause();
    _remainingSeconds = 0;
  }

  void reset() {
    pause();
    _remainingSeconds = _totalSeconds;
    _currentPhase = BreathingPhase.inhale;
    notifyListeners();
  }

  @override
  void dispose() {
    _timer?.cancel();
    _phaseTimer?.cancel();
    super.dispose();
  }
}
