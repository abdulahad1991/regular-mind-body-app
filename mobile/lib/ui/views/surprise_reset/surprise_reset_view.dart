import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import '../../shared/app_theme.dart';
import 'surprise_reset_viewmodel.dart';

class SurpriseResetView extends StackedView<SurpriseResetViewModel> {
  const SurpriseResetView({super.key});

  @override
  Widget builder(BuildContext context, SurpriseResetViewModel viewModel, Widget? child) {
    return Scaffold(
      body: SafeArea(
        child: viewModel.isBusy
            ? _buildLoadingState(context)
            : viewModel.activity == null
                ? _buildErrorState(context, viewModel)
                : _buildActivityState(context, viewModel),
      ),
    );
  }

  Widget _buildLoadingState(BuildContext context) {
    return Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const CircularProgressIndicator(),
          const SizedBox(height: 24),
          Text(
            'Preparing your surprise...',
            style: Theme.of(context).textTheme.titleMedium,
          ),
        ],
      ),
    );
  }

  Widget _buildErrorState(BuildContext context, SurpriseResetViewModel viewModel) {
    return Center(
      child: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(
              Icons.error_outline,
              size: 64,
              color: AppColors.moodLow,
            ),
            const SizedBox(height: 16),
            Text(
              'Something went wrong',
              style: Theme.of(context).textTheme.titleLarge,
            ),
            const SizedBox(height: 8),
            Text(
              'We couldn\'t load your activity. Please try again.',
              style: Theme.of(context).textTheme.bodyMedium,
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 24),
            ElevatedButton(
              onPressed: viewModel.loadActivity,
              child: const Text('Try Again'),
            ),
            TextButton(
              onPressed: viewModel.goBack,
              child: const Text('Go Back'),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildActivityState(BuildContext context, SurpriseResetViewModel viewModel) {
    return Column(
      children: [
        // Header
        Padding(
          padding: const EdgeInsets.all(16),
          child: Row(
            children: [
              IconButton(
                icon: const Icon(Icons.close),
                onPressed: viewModel.goBack,
              ),
              Expanded(
                child: Text(
                  viewModel.activity!.title,
                  style: Theme.of(context).textTheme.titleLarge,
                  textAlign: TextAlign.center,
                ),
              ),
              const SizedBox(width: 48), // Balance the close button
            ],
          ),
        ),

        // Activity Content
        Expanded(
          child: Center(
            child: Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  // Activity visualization
                  Container(
                    width: 200,
                    height: 200,
                    decoration: BoxDecoration(
                      color: AppColors.primary.withOpacity(0.1),
                      shape: BoxShape.circle,
                    ),
                    child: Center(
                      child: viewModel.isPlaying
                          ? _buildPlayingIndicator(context, viewModel)
                          : Icon(
                              _getActivityIcon(viewModel.activity!.type.name),
                              size: 80,
                              color: AppColors.primary,
                            ),
                    ),
                  ),
                  const SizedBox(height: 32),
                  Text(
                    viewModel.activity!.description,
                    style: Theme.of(context).textTheme.bodyLarge,
                    textAlign: TextAlign.center,
                  ),
                  const SizedBox(height: 16),
                  if (viewModel.isPlaying)
                    Text(
                      viewModel.formattedTimeRemaining,
                      style: Theme.of(context).textTheme.displayMedium,
                    ),
                ],
              ),
            ),
          ),
        ),

        // Bottom Controls
        Padding(
          padding: const EdgeInsets.all(24),
          child: Column(
            children: [
              if (!viewModel.isPlaying && !viewModel.isCompleted)
                SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: ElevatedButton(
                    onPressed: viewModel.startActivity,
                    child: const Text('Start'),
                  ),
                ),
              if (viewModel.isPlaying)
                SizedBox(
                  width: double.infinity,
                  height: 56,
                  child: OutlinedButton(
                    onPressed: viewModel.pauseActivity,
                    child: Text(viewModel.isPaused ? 'Resume' : 'Pause'),
                  ),
                ),
              if (viewModel.isCompleted)
                Column(
                  children: [
                    const Icon(
                      Icons.check_circle,
                      size: 64,
                      color: AppColors.moodGreat,
                    ),
                    const SizedBox(height: 16),
                    Text(
                      'Great job!',
                      style: Theme.of(context).textTheme.titleLarge,
                    ),
                    const SizedBox(height: 24),
                    SizedBox(
                      width: double.infinity,
                      height: 56,
                      child: ElevatedButton(
                        onPressed: viewModel.finishAndGoHome,
                        child: const Text('Done'),
                      ),
                    ),
                  ],
                ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildPlayingIndicator(BuildContext context, SurpriseResetViewModel viewModel) {
    return Stack(
      alignment: Alignment.center,
      children: [
        SizedBox(
          width: 180,
          height: 180,
          child: CircularProgressIndicator(
            value: viewModel.progress,
            strokeWidth: 8,
            backgroundColor: AppColors.primary.withOpacity(0.2),
            valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primary),
          ),
        ),
        Icon(
          _getActivityIcon(viewModel.activity!.type.name),
          size: 60,
          color: AppColors.primary,
        ),
      ],
    );
  }

  IconData _getActivityIcon(String type) {
    switch (type) {
      case 'breathing':
        return Icons.air;
      case 'stretch':
        return Icons.self_improvement;
      case 'calmingScene':
        return Icons.landscape;
      case 'oliveGuide':
        return Icons.eco;
      default:
        return Icons.spa;
    }
  }

  @override
  SurpriseResetViewModel viewModelBuilder(BuildContext context) => SurpriseResetViewModel();

  @override
  void onViewModelReady(SurpriseResetViewModel viewModel) => viewModel.loadActivity();
}
