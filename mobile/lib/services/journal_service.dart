import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/journal_entry_model.dart';
import 'api_service.dart';

class JournalService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();

  List<JournalEntry> _entries = [];
  List<JournalEntry> get entries => _entries;

  JournalService() {
    listenToReactiveValues([_entries]);
  }

  Future<void> fetchEntries({int limit = 30}) async {
    try {
      final response = await _apiService.get('/journal', queryParameters: {
        'limit': limit,
      });
      if (response.statusCode == 200) {
        _entries = (response.data as List)
            .map((json) => JournalEntry.fromJson(json))
            .toList();
        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  Future<bool> createEntry({
    required String content,
    String? prompt,
  }) async {
    try {
      final response = await _apiService.post('/journal', data: {
        'content': content,
        'prompt': prompt,
      });
      if (response.statusCode == 201) {
        final entry = JournalEntry.fromJson(response.data);
        _entries.insert(0, entry);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<bool> deleteEntry(String id) async {
    try {
      final response = await _apiService.delete('/journal/$id');
      if (response.statusCode == 200) {
        _entries.removeWhere((e) => e.id == id);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  String getRandomPrompt() {
    final prompts = [
      'What made you smile today?',
      'What are you grateful for right now?',
      'How are you feeling in this moment?',
      'What\'s one thing you\'re looking forward to?',
      'What\'s something kind you did today?',
      'What do you need right now?',
      'What thought would you like to let go of?',
      'What brings you peace?',
    ];
    return prompts[DateTime.now().millisecond % prompts.length];
  }
}
