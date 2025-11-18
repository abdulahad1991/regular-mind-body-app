import 'package:stacked/stacked_annotations.dart';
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

import '../ui/views/startup/startup_view.dart';
import '../ui/views/onboarding/onboarding_view.dart';
import '../ui/views/home/home_view.dart';
import '../ui/views/surprise_reset/surprise_reset_view.dart';
import '../ui/views/breathing/breathing_view.dart';
import '../ui/views/stretch/stretch_view.dart';
import '../ui/views/calming_scene/calming_scene_view.dart';
import '../ui/views/olive_guide/olive_guide_view.dart';
import '../ui/views/journal/journal_view.dart';
import '../ui/views/mood_tracker/mood_tracker_view.dart';
import '../ui/views/mini_games/mini_games_view.dart';
import '../ui/views/settings/settings_view.dart';
import '../ui/views/subscription/subscription_view.dart';
import '../ui/views/profile/profile_view.dart';
import '../ui/views/privacy/privacy_view.dart';

@StackedApp(
  routes: [
    MaterialRoute(page: StartupView, initial: true),
    MaterialRoute(page: OnboardingView),
    MaterialRoute(page: HomeView),
    MaterialRoute(page: SurpriseResetView),
    MaterialRoute(page: BreathingView),
    MaterialRoute(page: StretchView),
    MaterialRoute(page: CalmingSceneView),
    MaterialRoute(page: OliveGuideView),
    MaterialRoute(page: JournalView),
    MaterialRoute(page: MoodTrackerView),
    MaterialRoute(page: MiniGamesView),
    MaterialRoute(page: SettingsView),
    MaterialRoute(page: SubscriptionView),
    MaterialRoute(page: ProfileView),
    MaterialRoute(page: PrivacyView),
  ],
  dependencies: [
    LazySingleton(classType: NavigationService),
    LazySingleton(classType: DialogService),
    LazySingleton(classType: BottomSheetService),
    LazySingleton(classType: SnackbarService),
    LazySingleton(classType: ApiService),
    LazySingleton(classType: AuthService),
    LazySingleton(classType: LocalStorageService),
    LazySingleton(classType: NotificationService),
    LazySingleton(classType: SubscriptionService),
    LazySingleton(classType: StreakService),
    LazySingleton(classType: ResetService),
    LazySingleton(classType: JournalService),
    LazySingleton(classType: MoodService),
    LazySingleton(classType: OliveService),
    LazySingleton(classType: AnalyticsService),
    LazySingleton(classType: ShareService),
  ],
  bottomsheets: [
    StackedBottomsheet(classType: NoticeSheet),
  ],
  dialogs: [
    StackedDialog(classType: InfoAlertDialog),
  ],
)
class App {}
