import '../../../core/models/journal_model.dart';
import 'api_service.dart';
import '../local/encryption_service.dart';

class JournalService {
  final ApiService _apiService;
  final EncryptionService _encryptionService;

  JournalService(this._apiService, this._encryptionService);

  Future<JournalModel> saveJournal({
    required String prompt,
    required String content,
  }) async {
    final encryptedContent = _encryptionService.encrypt(content);

    final response = await _apiService.post('/journals', data: {
      'prompt': prompt,
      'encryptedContent': encryptedContent,
    });

    return JournalModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<List<JournalModel>> getJournalHistory({int days = 30}) async {
    final response = await _apiService.get('/journals/history', queryParameters: {
      'days': days,
    });

    return (response.data as List<dynamic>)
        .map((e) => JournalModel.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<JournalModel?> getTodayJournal() async {
    try {
      final response = await _apiService.get('/journals/today');
      return JournalModel.fromJson(response.data as Map<String, dynamic>);
    } catch (e) {
      return null;
    }
  }

  String decryptContent(String encryptedContent) {
    return _encryptionService.decrypt(encryptedContent);
  }

  Future<void> deleteJournal(String id) async {
    await _apiService.delete('/journals/$id');
  }

  Future<void> deleteAllJournals() async {
    await _apiService.delete('/journals/all');
  }
}
