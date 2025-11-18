import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'journal_viewmodel.dart';

class JournalView extends StackedView<JournalViewModel> {
  const JournalView({super.key});

  @override
  Widget builder(BuildContext context, JournalViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Journal'),
      ),
      body: const Center(
        child: Text('Journal View - Coming Soon'),
      ),
    );
  }

  @override
  JournalViewModel viewModelBuilder(BuildContext context) => JournalViewModel();
}
