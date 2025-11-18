import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'olive_guide_viewmodel.dart';

class OliveGuideView extends StackedView<OliveGuideViewModel> {
  const OliveGuideView({super.key});

  @override
  Widget builder(BuildContext context, OliveGuideViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Olive Guide'),
      ),
      body: const Center(
        child: Text('Olive Guide View - Coming Soon'),
      ),
    );
  }

  @override
  OliveGuideViewModel viewModelBuilder(BuildContext context) => OliveGuideViewModel();
}
