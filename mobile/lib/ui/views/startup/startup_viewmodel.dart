import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';

import '../../../app/app.locator.dart';
import '../../../app/app.router.dart';
import '../../../services/auth_service.dart';
import '../../../services/local_storage_service.dart';

class StartupViewModel extends BaseViewModel {
  final _navigationService = locator<NavigationService>();
  final _authService = locator<AuthService>();
  final _localStorageService = locator<LocalStorageService>();

  Future<void> runStartupLogic() async {
    // Initialize services
    await _localStorageService.initialize();
    await _authService.initialize();

    // Add slight delay for branding
    await Future.delayed(const Duration(seconds: 2));

    // Navigate based on state
    if (!_localStorageService.hasSeenOnboarding) {
      await _navigationService.replaceWithOnboardingView();
    } else if (_authService.isLoggedIn) {
      await _navigationService.replaceWithHomeView();
    } else {
      await _navigationService.replaceWithOnboardingView();
    }
  }
}
