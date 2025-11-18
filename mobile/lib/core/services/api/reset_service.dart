import 'dart:math';
import '../../../core/models/reset_model.dart';
import 'api_service.dart';

class ResetService {
  final ApiService _apiService;

  ResetService(this._apiService);

  Future<ResetModel> getSurpriseReset({bool isPremium = false}) async {
    final response = await _apiService.get('/resets/surprise', queryParameters: {
      'isPremium': isPremium,
    });
    return ResetModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<ResetModel> getResetByType(ResetType type) async {
    final response = await _apiService.get('/resets/type/${type.name}');
    return ResetModel.fromJson(response.data as Map<String, dynamic>);
  }

  Future<List<ResetModel>> getAllResets() async {
    final response = await _apiService.get('/resets');
    return (response.data as List<dynamic>)
        .map((e) => ResetModel.fromJson(e as Map<String, dynamic>))
        .toList();
  }

  Future<DailyTask> getDailyTask() async {
    final response = await _apiService.get('/tasks/daily');
    return DailyTask.fromJson(response.data as Map<String, dynamic>);
  }

  Future<void> completeReset(String resetId) async {
    await _apiService.post('/resets/$resetId/complete');
  }

  // Offline fallback for generating local reset
  ResetModel getLocalSurpriseReset({bool isPremium = false}) {
    final types = isPremium
        ? ResetType.values
        : [ResetType.breathing];

    final random = Random();
    final selectedType = types[random.nextInt(types.length)];

    return ResetModel(
      id: 'local_${DateTime.now().millisecondsSinceEpoch}',
      type: selectedType,
      title: selectedType.displayName,
      description: _getDescriptionForType(selectedType),
      durationSeconds: 120,
      isPremium: selectedType != ResetType.breathing,
    );
  }

  String _getDescriptionForType(ResetType type) {
    switch (type) {
      case ResetType.oliveGuide:
        return 'Let Olive guide you through a calming moment';
      case ResetType.breathing:
        return 'Follow the visual breathing pacer';
      case ResetType.stretch:
        return 'Gentle stretches to release tension';
      case ResetType.visualCalm:
        return 'Immerse yourself in calming visuals';
    }
  }
}
