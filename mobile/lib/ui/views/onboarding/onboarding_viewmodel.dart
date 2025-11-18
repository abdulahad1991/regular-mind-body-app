import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';

import '../../../app/app.locator.dart';
import '../../../app/app.router.dart';
import '../../../services/auth_service.dart';
import '../../../services/local_storage_service.dart';

class OnboardingViewModel extends BaseViewModel {
  final _navigationService = locator<NavigationService>();
  final _authService = locator<AuthService>();
  final _localStorageService = locator<LocalStorageService>();

  final PageController pageController = PageController();
  int _currentPage = 0;
  int get currentPage => _currentPage;

  void onPageChanged(int page) {
    _currentPage = page;
    notifyListeners();
  }

  Future<void> continueAnonymously() async {
    setBusy(true);

    await _localStorageService.setHasSeenOnboarding(true);
    final success = await _authService.loginAnonymously();

    setBusy(false);

    if (success) {
      await _navigationService.replaceWithHomeView();
    } else {
      // Still navigate to home, user can retry later
      await _navigationService.replaceWithHomeView();
    }
  }

  Future<void> navigateToLogin() async {
    // Navigate to login/register flow
    // For now, just mark onboarding as seen
    await _localStorageService.setHasSeenOnboarding(true);
    await _navigationService.replaceWithHomeView();
  }

  @override
  void dispose() {
    pageController.dispose();
    super.dispose();
  }
}
