import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/mood_entry_model.dart';
import 'api_service.dart';

enum MoodLevel {
  great,
  good,
  okay,
  low,
  bad,
}

class MoodService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();

  List<MoodEntry> _entries = [];
  List<MoodEntry> get entries => _entries;

  MoodEntry? _todayMood;
  MoodEntry? get todayMood => _todayMood;

  MoodService() {
    listenToReactiveValues([_entries, _todayMood]);
  }

  Future<void> fetchMoodHistory({int days = 30}) async {
    try {
      final response = await _apiService.get('/mood', queryParameters: {
        'days': days,
      });
      if (response.statusCode == 200) {
        _entries = (response.data as List)
            .map((json) => MoodEntry.fromJson(json))
            .toList();

        // Check if there's an entry for today
        final today = DateTime.now();
        _todayMood = _entries.firstWhere(
          (e) => e.date.year == today.year &&
                 e.date.month == today.month &&
                 e.date.day == today.day,
          orElse: () => MoodEntry(id: '', mood: MoodLevel.okay, date: today),
        );

        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  Future<bool> recordMood(MoodLevel mood, {String? note}) async {
    try {
      final response = await _apiService.post('/mood', data: {
        'mood': mood.name,
        'note': note,
      });
      if (response.statusCode == 201) {
        final entry = MoodEntry.fromJson(response.data);
        _todayMood = entry;

        // Update or add to entries list
        final index = _entries.indexWhere((e) =>
          e.date.year == entry.date.year &&
          e.date.month == entry.date.month &&
          e.date.day == entry.date.day
        );
        if (index >= 0) {
          _entries[index] = entry;
        } else {
          _entries.insert(0, entry);
        }

        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Map<MoodLevel, int> getMoodDistribution() {
    final distribution = <MoodLevel, int>{};
    for (final mood in MoodLevel.values) {
      distribution[mood] = _entries.where((e) => e.mood == mood).length;
    }
    return distribution;
  }

  double getAverageMood({int days = 7}) {
    if (_entries.isEmpty) return 2.0; // Default to "okay"

    final cutoff = DateTime.now().subtract(Duration(days: days));
    final recentEntries = _entries.where((e) => e.date.isAfter(cutoff)).toList();

    if (recentEntries.isEmpty) return 2.0;

    final sum = recentEntries.fold<int>(0, (sum, e) => sum + e.mood.index);
    return sum / recentEntries.length;
  }
}
