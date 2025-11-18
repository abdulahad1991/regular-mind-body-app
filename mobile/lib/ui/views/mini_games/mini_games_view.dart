import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'mini_games_viewmodel.dart';

class MiniGamesView extends StackedView<MiniGamesViewModel> {
  const MiniGamesView({super.key});

  @override
  Widget builder(BuildContext context, MiniGamesViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Mini Games'),
      ),
      body: const Center(
        child: Text('Mini Games View - Coming Soon'),
      ),
    );
  }

  @override
  MiniGamesViewModel viewModelBuilder(BuildContext context) => MiniGamesViewModel();
}
