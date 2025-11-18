// GENERATED CODE - DO NOT MODIFY BY HAND

// **************************************************************************
// StackedLocatorGenerator
// **************************************************************************

import 'package:get_it/get_it.dart';
import 'package:stacked_services/stacked_services.dart';

import '../services/api_service.dart';
import '../services/auth_service.dart';
import '../services/local_storage_service.dart';
import '../services/notification_service.dart';
import '../services/subscription_service.dart';
import '../services/streak_service.dart';
import '../services/reset_service.dart';
import '../services/journal_service.dart';
import '../services/mood_service.dart';
import '../services/olive_service.dart';
import '../services/analytics_service.dart';
import '../services/share_service.dart';

final locator = GetIt.instance;

Future<void> setupLocator() async {
  // Register services
  locator.registerLazySingleton(() => NavigationService());
  locator.registerLazySingleton(() => DialogService());
  locator.registerLazySingleton(() => BottomSheetService());
  locator.registerLazySingleton(() => SnackbarService());

  // App Services
  locator.registerLazySingleton(() => ApiService());
  locator.registerLazySingleton(() => AuthService());
  locator.registerLazySingleton(() => LocalStorageService());
  locator.registerLazySingleton(() => NotificationService());
  locator.registerLazySingleton(() => SubscriptionService());
  locator.registerLazySingleton(() => StreakService());
  locator.registerLazySingleton(() => ResetService());
  locator.registerLazySingleton(() => JournalService());
  locator.registerLazySingleton(() => MoodService());
  locator.registerLazySingleton(() => OliveService());
  locator.registerLazySingleton(() => AnalyticsService());
  locator.registerLazySingleton(() => ShareService());
}
