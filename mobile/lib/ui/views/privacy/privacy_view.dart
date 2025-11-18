import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'privacy_viewmodel.dart';

class PrivacyView extends StackedView<PrivacyViewModel> {
  const PrivacyView({super.key});

  @override
  Widget builder(BuildContext context, PrivacyViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Privacy'),
      ),
      body: const Center(
        child: Text('Privacy View - Coming Soon'),
      ),
    );
  }

  @override
  PrivacyViewModel viewModelBuilder(BuildContext context) => PrivacyViewModel();
}
