import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/olive_state_model.dart';
import 'api_service.dart';

class OliveService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();

  OliveState? _oliveState;
  OliveState? get oliveState => _oliveState;

  int get growthLevel => _oliveState?.growthLevel ?? 0;
  String get currentStage => _oliveState?.currentStage ?? 'seed';
  bool get isTired => _oliveState?.isTired ?? false;

  OliveService() {
    listenToReactiveValues([_oliveState]);
  }

  Future<void> fetchOliveState() async {
    try {
      final response = await _apiService.get('/olive/state');
      if (response.statusCode == 200) {
        _oliveState = OliveState.fromJson(response.data);
        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  Future<void> recordGrowth() async {
    try {
      final response = await _apiService.post('/olive/grow');
      if (response.statusCode == 200) {
        _oliveState = OliveState.fromJson(response.data);
        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  String getAffirmation() {
    final affirmations = [
      'You\'re doing great!',
      'One breath at a time.',
      'I\'m proud of you.',
      'You showed up today.',
      'Small steps matter.',
      'You\'re growing stronger.',
      'This moment is enough.',
      'You deserve this peace.',
      'Keep nurturing yourself.',
      'You\'re on the right path.',
    ];
    return affirmations[DateTime.now().millisecond % affirmations.length];
  }

  String getDailyTask() {
    final tasks = [
      'Take 5 deep breaths',
      'Notice 3 things you\'re grateful for',
      'Stretch your shoulders',
      'Drink a glass of water',
      'Close your eyes for 30 seconds',
      'Name one emotion you feel',
      'Send a kind thought to yourself',
      'Notice the sounds around you',
    ];
    // Use day of year to get consistent daily task
    final dayOfYear = DateTime.now().difference(DateTime(DateTime.now().year, 1, 1)).inDays;
    return tasks[dayOfYear % tasks.length];
  }

  String getGrowthAnimation() {
    switch (currentStage) {
      case 'seed':
        return 'assets/animations/olive_seed.json';
      case 'sprout':
        return 'assets/animations/olive_sprout.json';
      case 'sapling':
        return 'assets/animations/olive_sapling.json';
      case 'young_tree':
        return 'assets/animations/olive_young.json';
      case 'mature_tree':
        return 'assets/animations/olive_mature.json';
      case 'flowering':
        return 'assets/animations/olive_flowering.json';
      default:
        return 'assets/animations/olive_seed.json';
    }
  }
}
