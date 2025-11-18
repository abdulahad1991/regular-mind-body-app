import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'breathing_viewmodel.dart';
import '../../../ui/themes/app_theme.dart';

class BreathingView extends StackedView<BreathingViewModel> {
  const BreathingView({super.key});

  @override
  Widget builder(BuildContext context, BreathingViewModel viewModel, Widget? child) {
    return Scaffold(
      backgroundColor: AppTheme.backgroundColor,
      appBar: AppBar(
        title: const Text('Breathing'),
        leading: IconButton(
          onPressed: () => Navigator.pop(context),
          icon: const Icon(Icons.arrow_back),
        ),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Text(
                viewModel.instruction,
                style: const TextStyle(
                  fontSize: 24,
                  fontWeight: FontWeight.w600,
                  color: AppTheme.textPrimary,
                ),
              ),
              const SizedBox(height: 60),
              _buildBreathingCircle(context, viewModel),
              const SizedBox(height: 60),
              Text(
                viewModel.formattedTime,
                style: const TextStyle(
                  fontSize: 48,
                  fontWeight: FontWeight.bold,
                  color: AppTheme.primaryColor,
                ),
              ),
              const SizedBox(height: 40),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  ElevatedButton(
                    onPressed: viewModel.isRunning ? viewModel.pause : viewModel.start,
                    child: Text(viewModel.isRunning ? 'Pause' : 'Start'),
                  ),
                  const SizedBox(width: 16),
                  if (!viewModel.isRunning)
                    OutlinedButton(
                      onPressed: viewModel.reset,
                      child: const Text('Reset'),
                    ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildBreathingCircle(BuildContext context, BreathingViewModel viewModel) {
    return AnimatedContainer(
      duration: Duration(milliseconds: viewModel.phaseDuration),
      curve: Curves.easeInOut,
      width: viewModel.circleSize,
      height: viewModel.circleSize,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        color: AppTheme.primaryColor.withOpacity(0.3),
        border: Border.all(
          color: AppTheme.primaryColor,
          width: 4,
        ),
        boxShadow: [
          BoxShadow(
            color: AppTheme.primaryColor.withOpacity(0.2),
            blurRadius: 30,
            spreadRadius: 10,
          ),
        ],
      ),
      child: Center(
        child: Text(
          viewModel.phaseEmoji,
          style: const TextStyle(fontSize: 40),
        ),
      ),
    );
  }

  @override
  BreathingViewModel viewModelBuilder(BuildContext context) => BreathingViewModel();

  @override
  void onDispose(BreathingViewModel viewModel) => viewModel.dispose();
}
