import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/services/local/storage_service.dart';

class OnboardingViewModel extends BaseViewModel {
  final _navigationService = locator<NavigationService>();
  final _storageService = locator<StorageService>();

  final pageController = PageController();
  int _currentPage = 0;

  int get currentPage => _currentPage;
  bool get isLastPage => _currentPage == pages.length - 1;

  final List<Map<String, String>> pages = [
    {
      'emoji': '🌿',
      'title': 'Meet Olive',
      'description': 'Your gentle companion for daily nervous system regulation.',
    },
    {
      'emoji': '✨',
      'title': 'Daily Surprise Reset',
      'description': 'Just 2 minutes a day. Tap "Surprise Me" for a randomized calming experience.',
    },
    {
      'emoji': '🌱',
      'title': 'Watch Olive Grow',
      'description': 'Complete daily tasks to grow your plant and build healthy streaks.',
    },
    {
      'emoji': '🔒',
      'title': 'Your Privacy Matters',
      'description': 'Your journals and mood logs are encrypted. We never share your data.',
    },
  ];

  void onPageChanged(int page) {
    _currentPage = page;
    notifyListeners();
  }

  void nextPage() {
    pageController.nextPage(
      duration: const Duration(milliseconds: 300),
      curve: Curves.easeInOut,
    );
  }

  void skip() {
    getStarted();
  }

  Future<void> getStarted() async {
    await _storageService.setCompletedOnboarding(true);
    _navigationService.clearStackAndShow('/auth');
  }

  @override
  void dispose() {
    pageController.dispose();
    super.dispose();
  }
}
