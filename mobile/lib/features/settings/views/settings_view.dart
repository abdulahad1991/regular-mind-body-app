import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'settings_viewmodel.dart';
import '../../../ui/themes/app_theme.dart';

class SettingsView extends StackedView<SettingsViewModel> {
  const SettingsView({super.key});

  @override
  Widget builder(BuildContext context, SettingsViewModel viewModel, Widget? child) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Settings'),
      ),
      body: ListView(
        children: [
          _buildSection(
            'Notifications',
            [
              SwitchListTile(
                title: const Text('Daily Reminders'),
                subtitle: const Text('Get reminded to complete your daily reset'),
                value: viewModel.notificationsEnabled,
                onChanged: viewModel.setNotificationsEnabled,
              ),
              ListTile(
                title: const Text('Reminder Time'),
                subtitle: Text(viewModel.reminderTime),
                trailing: const Icon(Icons.chevron_right),
                onTap: () => viewModel.selectReminderTime(context),
              ),
            ],
          ),
          _buildSection(
            'Sound',
            [
              SwitchListTile(
                title: const Text('Sound Effects'),
                value: viewModel.soundEnabled,
                onChanged: viewModel.setSoundEnabled,
              ),
            ],
          ),
          _buildSection(
            'Privacy',
            [
              SwitchListTile(
                title: const Text('Local Storage Only'),
                subtitle: const Text('Keep all data on device'),
                value: viewModel.localStorageOnly,
                onChanged: viewModel.setLocalStorageOnly,
              ),
              ListTile(
                title: const Text('Privacy Dashboard'),
                trailing: const Icon(Icons.chevron_right),
                onTap: viewModel.openPrivacyDashboard,
              ),
              ListTile(
                title: const Text('Delete All Data'),
                textColor: AppTheme.errorColor,
                trailing: const Icon(Icons.chevron_right, color: AppTheme.errorColor),
                onTap: viewModel.confirmDeleteAllData,
              ),
            ],
          ),
          _buildSection(
            'Account',
            [
              ListTile(
                title: const Text('Subscription'),
                subtitle: Text(viewModel.isPremium ? 'Premium' : 'Free'),
                trailing: const Icon(Icons.chevron_right),
                onTap: viewModel.openSubscription,
              ),
              ListTile(
                title: const Text('Sign Out'),
                onTap: viewModel.signOut,
              ),
            ],
          ),
          _buildSection(
            'About',
            [
              ListTile(
                title: const Text('Version'),
                subtitle: const Text('1.0.0'),
              ),
              ListTile(
                title: const Text('Terms of Service'),
                trailing: const Icon(Icons.open_in_new),
                onTap: viewModel.openTerms,
              ),
              ListTile(
                title: const Text('Privacy Policy'),
                trailing: const Icon(Icons.open_in_new),
                onTap: viewModel.openPrivacyPolicy,
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _buildSection(String title, List<Widget> children) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(16, 24, 16, 8),
          child: Text(
            title,
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w600,
              color: AppTheme.textMuted,
            ),
          ),
        ),
        ...children,
      ],
    );
  }

  @override
  SettingsViewModel viewModelBuilder(BuildContext context) => SettingsViewModel();

  @override
  void onViewModelReady(SettingsViewModel viewModel) => viewModel.init();
}
