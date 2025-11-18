import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';

import 'calming_scene_viewmodel.dart';

class CalmingSceneView extends StackedView<CalmingSceneViewModel> {
  const CalmingSceneView({super.key});

  @override
  Widget builder(BuildContext context, CalmingSceneViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Calming Scenes'),
      ),
      body: const Center(
        child: Text('Calming Scene View - Coming Soon'),
      ),
    );
  }

  @override
  CalmingSceneViewModel viewModelBuilder(BuildContext context) => CalmingSceneViewModel();
}
