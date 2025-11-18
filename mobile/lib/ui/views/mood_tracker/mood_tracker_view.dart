import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'mood_tracker_viewmodel.dart';

class MoodTrackerView extends StackedView<MoodTrackerViewModel> {
  const MoodTrackerView({super.key});

  @override
  Widget builder(BuildContext context, MoodTrackerViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mood Tracker'),
      ),
      body: const Center(
        child: Text('Mood Tracker View - Coming Soon'),
      ),
    );
  }

  @override
  MoodTrackerViewModel viewModelBuilder(BuildContext context) => MoodTrackerViewModel();
}
