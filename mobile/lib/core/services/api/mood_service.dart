import '../../../core/models/mood_model.dart';
import 'api_service.dart';
import '../local/encryption_service.dart';

class MoodService {
  final ApiService _apiService;
  final EncryptionService _encryptionService;

  MoodService(this._apiService, this._encryptionService);

  Future<MoodModel> saveMood({
    required MoodType mood,
    required int energyLevel,
    String? note,
  }) async {
    String? encryptedNote;
    if (note != null && note.isNotEmpty) {
      encryptedNote = _encryptionService.encrypt(note);
    }

    final response = await _apiService.post('/moods', data: {
      'mood': mood.name,
      'energyLevel': energyLevel,
      'note': encryptedNote,
    });

    return MoodModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<List<MoodModel>> getMoodHistory({int days = 7}) async {
    final response = await _apiService.get('/moods/history', queryParameters: {
      'days': days,
    });

    return (response.data as List<dynamic>)
        .map((e) => MoodModel.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<MoodModel?> getTodayMood() async {
    try {
      final response = await _apiService.get('/moods/today');
      return MoodModel.fromJson(response.data as Map<String, dynamic>);
    } catch (e) {
      return null;
    }
  }

  Future<Map<String, dynamic>> getMoodTrends({int days = 30}) async {
    final response = await _apiService.get('/moods/trends', queryParameters: {
      'days': days,
    });
    return response.data as Map<String, dynamic>;
  }

  String? decryptNote(String? encryptedNote) {
    if (encryptedNote == null) return null;
    return _encryptionService.decrypt(encryptedNote);
  }
}
