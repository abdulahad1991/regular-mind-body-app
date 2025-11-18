import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'mood_viewmodel.dart';
import '../../../ui/themes/app_theme.dart';
import '../../../core/models/mood_model.dart';

class MoodView extends StackedView<MoodViewModel> {
  const MoodView({super.key});

  @override
  Widget builder(BuildContext context, MoodViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('How are you feeling?'),
      ),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text(
                'Mood',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 16),
              _buildMoodSelector(context, viewModel),
              const SizedBox(height: 32),
              const Text(
                'Energy Level',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 16),
              _buildEnergySlider(context, viewModel),
              const SizedBox(height: 32),
              const Text(
                'Note (optional)',
                style: TextStyle(
                  fontSize: 18,
                  fontWeight: FontWeight.w600,
                ),
              ),
              const SizedBox(height: 16),
              TextField(
                controller: viewModel.noteController,
                maxLines: 3,
                decoration: const InputDecoration(
                  hintText: 'How are you feeling today?',
                ),
              ),
              const Spacer(),
              SizedBox(
                width: double.infinity,
                child: ElevatedButton(
                  onPressed: viewModel.isBusy ? null : viewModel.saveMood,
                  child: viewModel.isBusy
                      ? const CircularProgressIndicator(color: Colors.white)
                      : const Text('Save'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildMoodSelector(BuildContext context, MoodViewModel viewModel) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceAround,
      children: MoodType.values.map((mood) {
        final isSelected = viewModel.selectedMood == mood;
        return GestureDetector(
          onTap: () => viewModel.selectMood(mood),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: isSelected ? AppTheme.primaryColor.withOpacity(0.2) : Colors.transparent,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(
                color: isSelected ? AppTheme.primaryColor : Colors.transparent,
                width: 2,
              ),
            ),
            child: Column(
              children: [
                Text(
                  mood.emoji,
                  style: const TextStyle(fontSize: 32),
                ),
                const SizedBox(height: 4),
                Text(
                  mood.displayName,
                  style: TextStyle(
                    fontSize: 10,
                    color: isSelected ? AppTheme.primaryColor : AppTheme.textMuted,
                  ),
                ),
              ],
            ),
          ),
        );
      }).toList(),
    );
  }

  Widget _buildEnergySlider(BuildContext context, MoodViewModel viewModel) {
    return Column(
      children: [
        Slider(
          value: viewModel.energyLevel.toDouble(),
          min: 1,
          max: 5,
          divisions: 4,
          activeColor: AppTheme.primaryColor,
          onChanged: (value) => viewModel.setEnergyLevel(value.toInt()),
        ),
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            const Text('Low', style: TextStyle(color: AppTheme.textMuted)),
            Text(
              '${viewModel.energyLevel}',
              style: const TextStyle(
                fontWeight: FontWeight.bold,
                color: AppTheme.primaryColor,
              ),
            ),
            const Text('High', style: TextStyle(color: AppTheme.textMuted)),
          ],
        ),
      ],
    );
  }

  @override
  MoodViewModel viewModelBuilder(BuildContext context) => MoodViewModel();
}
