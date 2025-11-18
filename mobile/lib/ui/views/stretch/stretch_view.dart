import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'stretch_viewmodel.dart';

class StretchView extends StackedView<StretchViewModel> {
  const StretchView({super.key});

  @override
  Widget builder(BuildContext context, StretchViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Stretch Exercises'),
      ),
      body: const Center(
        child: Text('Stretch View - Coming Soon'),
      ),
    );
  }

  @override
  StretchViewModel viewModelBuilder(BuildContext context) => StretchViewModel();
}
