import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'olive_viewmodel.dart';
import '../../../ui/themes/app_theme.dart';

class OliveView extends StackedView<OliveViewModel> {
  const OliveView({super.key});

  @override
  Widget builder(BuildContext context, OliveViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Olive'),
      ),
      body: SafeArea(
        child: viewModel.isBusy
            ? const Center(child: CircularProgressIndicator())
            : SingleChildScrollView(
                padding: const EdgeInsets.all(20),
                child: Column(
                  children: [
                    _buildOliveVisualization(context, viewModel),
                    const SizedBox(height: 24),
                    _buildStreakInfo(context, viewModel),
                    const SizedBox(height: 24),
                    _buildGrowthProgress(context, viewModel),
                    const SizedBox(height: 24),
                    _buildStats(context, viewModel),
                  ],
                ),
              ),
      ),
    );
  }

  Widget _buildOliveVisualization(BuildContext context, OliveViewModel viewModel) {
    return Container(
      height: 250,
      width: double.infinity,
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [
            AppTheme.backgroundColor,
            AppTheme.primaryColor.withOpacity(0.1),
          ],
        ),
        borderRadius: BorderRadius.circular(20),
      ),
      child: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Text(
              viewModel.oliveEmoji,
              style: const TextStyle(fontSize: 80),
            ),
            const SizedBox(height: 16),
            Text(
              viewModel.growthStageName,
              style: const TextStyle(
                fontSize: 20,
                fontWeight: FontWeight.bold,
                color: AppTheme.primaryColor,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStreakInfo(BuildContext context, OliveViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          mainAxisAlignment: MainAxisAlignment.spaceAround,
          children: [
            _buildStreakStat(
              'Current',
              '${viewModel.currentStreak}',
              'days',
            ),
            Container(
              height: 40,
              width: 1,
              color: AppTheme.textMuted.withOpacity(0.3),
            ),
            _buildStreakStat(
              'Longest',
              '${viewModel.longestStreak}',
              'days',
            ),
            Container(
              height: 40,
              width: 1,
              color: AppTheme.textMuted.withOpacity(0.3),
            ),
            _buildStreakStat(
              'Total',
              '${viewModel.totalCompletions}',
              'resets',
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStreakStat(String label, String value, String unit) {
    return Column(
      children: [
        Text(
          label,
          style: const TextStyle(
            fontSize: 12,
            color: AppTheme.textMuted,
          ),
        ),
        const SizedBox(height: 4),
        Text(
          value,
          style: const TextStyle(
            fontSize: 24,
            fontWeight: FontWeight.bold,
            color: AppTheme.primaryColor,
          ),
        ),
        Text(
          unit,
          style: const TextStyle(
            fontSize: 10,
            color: AppTheme.textMuted,
          ),
        ),
      ],
    );
  }

  Widget _buildGrowthProgress(BuildContext context, OliveViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'Growth Progress',
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 12),
            LinearProgressIndicator(
              value: viewModel.growthProgress,
              backgroundColor: AppTheme.secondaryColor.withOpacity(0.3),
              valueColor: const AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
              minHeight: 8,
              borderRadius: BorderRadius.circular(4),
            ),
            const SizedBox(height: 8),
            Text(
              viewModel.nextMilestoneText,
              style: const TextStyle(
                fontSize: 12,
                color: AppTheme.textMuted,
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildStats(BuildContext context, OliveViewModel viewModel) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const Text(
              'This Week',
              style: TextStyle(
                fontSize: 16,
                fontWeight: FontWeight.w600,
              ),
            ),
            const SizedBox(height: 12),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: List.generate(7, (index) {
                final isCompleted = viewModel.weekCompletions[index];
                return Column(
                  children: [
                    Container(
                      width: 32,
                      height: 32,
                      decoration: BoxDecoration(
                        shape: BoxShape.circle,
                        color: isCompleted
                            ? AppTheme.primaryColor
                            : AppTheme.textMuted.withOpacity(0.2),
                      ),
                      child: Center(
                        child: isCompleted
                            ? const Icon(Icons.check, color: Colors.white, size: 16)
                            : null,
                      ),
                    ),
                    const SizedBox(height: 4),
                    Text(
                      viewModel.weekDays[index],
                      style: const TextStyle(
                        fontSize: 10,
                        color: AppTheme.textMuted,
                      ),
                    ),
                  ],
                );
              }),
            ),
          ],
        ),
      ),
    );
  }

  @override
  OliveViewModel viewModelBuilder(BuildContext context) => OliveViewModel();

  @override
  void onViewModelReady(OliveViewModel viewModel) => viewModel.init();
}
