import 'package:stacked/stacked.dart';
import '../../../app/app.locator.dart';
import '../../../core/models/streak_model.dart';
import '../../../core/services/api/streak_service.dart';

class OliveViewModel extends BaseViewModel {
  final _streakService = locator<StreakService>();

  StreakModel? _streak;

  int get currentStreak => _streak?.currentStreak ?? 0;
  int get longestStreak => _streak?.longestStreak ?? 0;
  int get totalCompletions => _streak?.totalCompletions ?? 0;
  OliveGrowthStage get growthStage => _streak?.growthStage ?? OliveGrowthStage.seed;

  String get growthStageName => growthStage.displayName;

  String get oliveEmoji {
    switch (growthStage) {
      case OliveGrowthStage.seed:
        return '🌱';
      case OliveGrowthStage.sprout:
        return '🌿';
      case OliveGrowthStage.seedling:
        return '🪴';
      case OliveGrowthStage.sapling:
        return '🌳';
      case OliveGrowthStage.youngTree:
        return '🌲';
      case OliveGrowthStage.tree:
        return '🌴';
      case OliveGrowthStage.floweringTree:
        return '🌸';
    }
  }

  double get growthProgress {
    final currentStageMin = growthStage.minDays;
    final nextStage = OliveGrowthStage.values.indexOf(growthStage) + 1;

    if (nextStage >= OliveGrowthStage.values.length) return 1.0;

    final nextStageMin = OliveGrowthStage.values[nextStage].minDays;
    final range = nextStageMin - currentStageMin;
    final progress = currentStreak - currentStageMin;

    return (progress / range).clamp(0.0, 1.0);
  }

  String get nextMilestoneText {
    final nextStage = OliveGrowthStage.values.indexOf(growthStage) + 1;

    if (nextStage >= OliveGrowthStage.values.length) {
      return 'Maximum growth achieved!';
    }

    final daysToNext = OliveGrowthStage.values[nextStage].minDays - currentStreak;
    return '$daysToNext days until ${OliveGrowthStage.values[nextStage].displayName}';
  }

  List<bool> get weekCompletions {
    final completedDates = _streak?.completedDates ?? [];
    final today = DateTime.now();

    return List.generate(7, (index) {
      final date = today.subtract(Duration(days: 6 - index));
      final dateString = '${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';
      return completedDates.contains(dateString);
    });
  }

  List<String> get weekDays {
    final today = DateTime.now();
    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    return List.generate(7, (index) {
      final date = today.subtract(Duration(days: 6 - index));
      return days[date.weekday % 7];
    });
  }

  Future<void> init() async {
    setBusy(true);
    try {
      _streak = await _streakService.getStreak();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }
}
