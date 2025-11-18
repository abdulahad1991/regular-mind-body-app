import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import '../../shared/app_theme.dart';
import 'home_viewmodel.dart';

class HomeView extends StackedView<HomeViewModel> {
  const HomeView({super.key});

  @override
  Widget builder(BuildContext context, HomeViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Regular Mind & Body'),
        actions: [
          IconButton(
            icon: const Icon(Icons.settings),
            onPressed: viewModel.navigateToSettings,
          ),
        ],
      ),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              // Olive Widget Card
              _buildOliveCard(context, viewModel),
              const SizedBox(height: 16),

              // Surprise Me Button
              _buildSurpriseButton(context, viewModel),
              const SizedBox(height: 16),

              // Streak Card
              _buildStreakCard(context, viewModel),
              const SizedBox(height: 16),

              // Daily Task Card
              _buildDailyTaskCard(context, viewModel),
              const SizedBox(height: 16),

              // Quick Tools Grid
              _buildQuickToolsGrid(context, viewModel),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildOliveCard(BuildContext context, HomeViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            Container(
              width: 100,
              height: 100,
              decoration: BoxDecoration(
                color: AppColors.oliveGreen.withOpacity(0.2),
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.eco,
                size: 50,
                color: AppColors.oliveGreen,
              ),
            ),
            const SizedBox(height: 12),
            Text(
              viewModel.oliveAffirmation,
              style: Theme.of(context).textTheme.bodyMedium,
              textAlign: TextAlign.center,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSurpriseButton(BuildContext context, HomeViewModel viewModel) {
    return SizedBox(
      height: 60,
      child: ElevatedButton(
        onPressed: viewModel.startSurpriseReset,
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.primary,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(16),
          ),
        ),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.auto_awesome, size: 28),
            const SizedBox(width: 12),
            Text(
              'Surprise Me',
              style: Theme.of(context).textTheme.titleLarge?.copyWith(
                color: Colors.white,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStreakCard(BuildContext context, HomeViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            Container(
              width: 50,
              height: 50,
              decoration: BoxDecoration(
                color: AppColors.streakActive.withOpacity(0.2),
                shape: BoxShape.circle,
              ),
              child: const Icon(
                Icons.local_fire_department,
                color: AppColors.streakActive,
              ),
            ),
            const SizedBox(width: 16),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    '${viewModel.currentStreak} day streak',
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                  Text(
                    'Longest: ${viewModel.longestStreak} days',
                    style: Theme.of(context).textTheme.bodyMedium,
                  ),
                ],
              ),
            ),
            if (viewModel.completedToday)
              const Icon(Icons.check_circle, color: AppColors.moodGreat),
          ],
        ),
      ),
    );
  }

  Widget _buildDailyTaskCard(BuildContext context, HomeViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                const Icon(Icons.task_alt, color: AppColors.primary),
                const SizedBox(width: 8),
                Text(
                  'Daily Task',
                  style: Theme.of(context).textTheme.titleMedium,
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              viewModel.dailyTask,
              style: Theme.of(context).textTheme.bodyLarge,
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildQuickToolsGrid(BuildContext context, HomeViewModel viewModel) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Well-being Tools',
          style: Theme.of(context).textTheme.titleMedium,
        ),
        const SizedBox(height: 12),
        GridView.count(
          crossAxisCount: 3,
          shrinkWrap: true,
          physics: const NeverScrollableScrollPhysics(),
          mainAxisSpacing: 12,
          crossAxisSpacing: 12,
          children: [
            _buildToolItem(context, Icons.air, 'Breathe', viewModel.navigateToBreathing),
            _buildToolItem(context, Icons.self_improvement, 'Stretch', viewModel.navigateToStretch),
            _buildToolItem(context, Icons.games, 'Games', viewModel.navigateToMiniGames),
            _buildToolItem(context, Icons.book, 'Journal', viewModel.navigateToJournal),
            _buildToolItem(context, Icons.emoji_emotions, 'Mood', viewModel.navigateToMoodTracker),
            _buildToolItem(context, Icons.landscape, 'Scenes', viewModel.navigateToCalmingScene),
          ],
        ),
      ],
    );
  }

  Widget _buildToolItem(
    BuildContext context,
    IconData icon,
    String label,
    VoidCallback onTap,
  ) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        decoration: BoxDecoration(
          color: Theme.of(context).cardColor,
          borderRadius: BorderRadius.circular(12),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withOpacity(0.05),
              blurRadius: 4,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, color: AppColors.primary),
            const SizedBox(height: 4),
            Text(
              label,
              style: Theme.of(context).textTheme.bodyMedium,
            ),
          ],
        ),
      ),
    );
  }

  @override
  HomeViewModel viewModelBuilder(BuildContext context) => HomeViewModel();

  @override
  void onViewModelReady(HomeViewModel viewModel) => viewModel.initialize();
}
