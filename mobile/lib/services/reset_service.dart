import 'dart:math';
import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/reset_activity_model.dart';
import 'api_service.dart';
import 'subscription_service.dart';

enum ResetType {
  breathing,
  stretch,
  calmingScene,
  oliveGuide,
}

class ResetService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();
  final _subscriptionService = locator<SubscriptionService>();

  List<ResetActivity> _activities = [];
  List<ResetActivity> get activities => _activities;

  ResetActivity? _todayActivity;
  ResetActivity? get todayActivity => _todayActivity;

  ResetService() {
    listenToReactiveValues([_activities, _todayActivity]);
  }

  Future<void> fetchActivities() async {
    try {
      final response = await _apiService.get('/activities');
      if (response.statusCode == 200) {
        _activities = (response.data as List)
            .map((json) => ResetActivity.fromJson(json))
            .toList();
        notifyListeners();
      }
    } catch (e) {
      // Handle error
    }
  }

  Future<ResetActivity?> getSurpriseReset() async {
    if (_activities.isEmpty) {
      await fetchActivities();
    }

    final isPremium = _subscriptionService.isPremium;

    // Filter activities based on subscription status
    List<ResetActivity> availableActivities;
    if (isPremium) {
      availableActivities = _activities;
    } else {
      // Free users only get breathing activities
      availableActivities = _activities
          .where((a) => a.type == ResetType.breathing)
          .toList();
    }

    if (availableActivities.isEmpty) {
      return null;
    }

    // Random selection
    final random = Random();
    _todayActivity = availableActivities[random.nextInt(availableActivities.length)];
    notifyListeners();

    return _todayActivity;
  }

  Future<ResetActivity?> getActivityByType(ResetType type) async {
    if (_activities.isEmpty) {
      await fetchActivities();
    }

    final activitiesOfType = _activities.where((a) => a.type == type).toList();
    if (activitiesOfType.isEmpty) return null;

    final random = Random();
    return activitiesOfType[random.nextInt(activitiesOfType.length)];
  }

  Future<void> markActivityCompleted(String activityId) async {
    try {
      await _apiService.post('/activities/$activityId/complete');
    } catch (e) {
      // Handle error
    }
  }
}
