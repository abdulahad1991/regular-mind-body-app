import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/models/mood_model.dart';
import '../../../core/services/api/mood_service.dart';

class MoodViewModel extends BaseViewModel {
  final _moodService = locator<MoodService>();
  final _navigationService = locator<NavigationService>();

  final noteController = TextEditingController();

  MoodType _selectedMood = MoodType.neutral;
  int _energyLevel = 3;

  MoodType get selectedMood => _selectedMood;
  int get energyLevel => _energyLevel;

  void selectMood(MoodType mood) {
    _selectedMood = mood;
    notifyListeners();
  }

  void setEnergyLevel(int level) {
    _energyLevel = level;
    notifyListeners();
  }

  Future<void> saveMood() async {
    setBusy(true);
    try {
      await _moodService.saveMood(
        mood: _selectedMood,
        energyLevel: _energyLevel,
        note: noteController.text.isEmpty ? null : noteController.text,
      );
      _navigationService.back();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  @override
  void dispose() {
    noteController.dispose();
    super.dispose();
  }
}
