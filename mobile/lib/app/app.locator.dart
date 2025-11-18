import 'package:get_it/get_it.dart';
import 'package:stacked_services/stacked_services.dart';
import '../core/services/api/api_service.dart';
import '../core/services/api/auth_service.dart';
import '../core/services/api/streak_service.dart';
import '../core/services/api/reset_service.dart';
import '../core/services/api/mood_service.dart';
import '../core/services/api/journal_service.dart';
import '../core/services/api/subscription_service.dart';
import '../core/services/local/storage_service.dart';
import '../core/services/local/encryption_service.dart';
import '../core/services/local/notification_service.dart';
import '../core/services/local/audio_service.dart';

final locator = GetIt.instance;

Future<void> setupLocator() async {
  // Stacked Services
  locator.registerLazySingleton(() => NavigationService());
  locator.registerLazySingleton(() => DialogService());
  locator.registerLazySingleton(() => SnackbarService());
  locator.registerLazySingleton(() => BottomSheetService());

  // Local Services
  locator.registerLazySingleton(() => StorageService());
  locator.registerLazySingleton(() => EncryptionService());
  locator.registerLazySingleton(() => NotificationService());
  locator.registerLazySingleton(() => AudioService());

  // API Services
  locator.registerLazySingleton(() => ApiService());
  locator.registerLazySingleton(() => AuthService(locator<ApiService>(), locator<StorageService>()));
  locator.registerLazySingleton(() => StreakService(locator<ApiService>()));
  locator.registerLazySingleton(() => ResetService(locator<ApiService>()));
  locator.registerLazySingleton(() => MoodService(locator<ApiService>(), locator<EncryptionService>()));
  locator.registerLazySingleton(() => JournalService(locator<ApiService>(), locator<EncryptionService>()));
  locator.registerLazySingleton(() => SubscriptionService());

  // Initialize services that need async setup
  await locator<StorageService>().init();
  await locator<NotificationService>().init();
}
