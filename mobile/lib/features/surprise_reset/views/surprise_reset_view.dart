import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'surprise_reset_viewmodel.dart';
import '../../../ui/themes/app_theme.dart';

class SurpriseResetView extends StackedView<SurpriseResetViewModel> {
  const SurpriseResetView({super.key});

  @override
  Widget builder(BuildContext context, SurpriseResetViewModel viewModel, Widget? child) {
    return Scaffold(
      backgroundColor: AppTheme.backgroundColor,
      body: SafeArea(
        child: viewModel.isBusy
            ? _buildLoading(context)
            : viewModel.isCompleted
                ? _buildCompleted(context, viewModel)
                : _buildReset(context, viewModel),
      ),
    );
  }

  Widget _buildLoading(BuildContext context) {
    return const Center(
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          CircularProgressIndicator(color: AppTheme.primaryColor),
          SizedBox(height: 24),
          Text(
            'Preparing your reset...',
            style: TextStyle(
              fontSize: 18,
              color: AppTheme.textSecondary,
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildReset(BuildContext context, SurpriseResetViewModel viewModel) {
    return Column(
      children: [
        Padding(
          padding: const EdgeInsets.all(20),
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              IconButton(
                onPressed: viewModel.close,
                icon: const Icon(Icons.close),
              ),
              Text(
                viewModel.formattedTime,
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.textPrimary,
                ),
              ),
              const SizedBox(width: 48),
            ],
          ),
        ),
        Expanded(
          child: Padding(
            padding: const EdgeInsets.symmetric(horizontal: 40),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Text(
                  viewModel.resetIcon,
                  style: const TextStyle(fontSize: 80),
                ),
                const SizedBox(height: 32),
                Text(
                  viewModel.resetTitle,
                  style: const TextStyle(
                    fontSize: 28,
                    fontWeight: FontWeight.bold,
                    color: AppTheme.textPrimary,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 16),
                Text(
                  viewModel.resetDescription,
                  style: const TextStyle(
                    fontSize: 16,
                    color: AppTheme.textSecondary,
                  ),
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 48),
                _buildProgressIndicator(context, viewModel),
              ],
            ),
          ),
        ),
        Padding(
          padding: const EdgeInsets.all(20),
          child: Row(
            children: [
              Expanded(
                child: ElevatedButton(
                  onPressed: viewModel.isRunning ? viewModel.pause : viewModel.start,
                  child: Text(viewModel.isRunning ? 'Pause' : 'Start'),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildProgressIndicator(BuildContext context, SurpriseResetViewModel viewModel) {
    return SizedBox(
      width: 200,
      height: 200,
      child: Stack(
        fit: StackFit.expand,
        children: [
          CircularProgressIndicator(
            value: viewModel.progress,
            strokeWidth: 8,
            backgroundColor: AppTheme.secondaryColor.withOpacity(0.3),
            valueColor: const AlwaysStoppedAnimation<Color>(AppTheme.primaryColor),
          ),
          Center(
            child: Text(
              '${(viewModel.progress * 100).toInt()}%',
              style: const TextStyle(
                fontSize: 32,
                fontWeight: FontWeight.bold,
                color: AppTheme.primaryColor,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildCompleted(BuildContext context, SurpriseResetViewModel viewModel) {
    return Padding(
      padding: const EdgeInsets.all(40),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: [
          const Text(
            '🌟',
            style: TextStyle(fontSize: 80),
          ),
          const SizedBox(height: 32),
          const Text(
            'Well Done!',
            style: TextStyle(
              fontSize: 32,
              fontWeight: FontWeight.bold,
              color: AppTheme.textPrimary,
            ),
          ),
          const SizedBox(height: 16),
          Text(
            viewModel.affirmationMessage,
            style: const TextStyle(
              fontSize: 16,
              color: AppTheme.textSecondary,
            ),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 48),
          SizedBox(
            width: double.infinity,
            child: ElevatedButton(
              onPressed: viewModel.goHome,
              child: const Text('Continue'),
            ),
          ),
          const SizedBox(height: 16),
          TextButton(
            onPressed: viewModel.setFavorite,
            child: const Text('Set as Favorite'),
          ),
        ],
      ),
    );
  }

  @override
  SurpriseResetViewModel viewModelBuilder(BuildContext context) => SurpriseResetViewModel();

  @override
  void onViewModelReady(SurpriseResetViewModel viewModel) => viewModel.init();

  @override
  void onDispose(SurpriseResetViewModel viewModel) => viewModel.dispose();
}
