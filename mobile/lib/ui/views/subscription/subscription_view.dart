import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'subscription_viewmodel.dart';

class SubscriptionView extends StackedView<SubscriptionViewModel> {
  const SubscriptionView({super.key});

  @override
  Widget builder(BuildContext context, SubscriptionViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Subscription'),
      ),
      body: const Center(
        child: Text('Subscription View - Coming Soon'),
      ),
    );
  }

  @override
  SubscriptionViewModel viewModelBuilder(BuildContext context) => SubscriptionViewModel();
}
