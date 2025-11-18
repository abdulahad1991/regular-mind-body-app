import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/models/journal_model.dart';
import '../../../core/services/api/journal_service.dart';

class JournalViewModel extends BaseViewModel {
  final _journalService = locator<JournalService>();
  final _navigationService = locator<NavigationService>();

  final contentController = TextEditingController();
  final String prompt = JournalPrompt.getRandomPrompt();

  Future<void> saveJournal() async {
    if (contentController.text.isEmpty) return;

    setBusy(true);
    try {
      await _journalService.saveJournal(
        prompt: prompt,
        content: contentController.text,
      );
      _navigationService.back();
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  @override
  void dispose() {
    contentController.dispose();
    super.dispose();
  }
}
