import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'breathing_viewmodel.dart';

class BreathingView extends StackedView<BreathingViewModel> {
  const BreathingView({super.key});

  @override
  Widget builder(BuildContext context, BreathingViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Breathing Exercises'),
      ),
      body: const Center(
        child: Text('Breathing View - Coming Soon'),
      ),
    );
  }

  @override
  BreathingViewModel viewModelBuilder(BuildContext context) => BreathingViewModel();
}
