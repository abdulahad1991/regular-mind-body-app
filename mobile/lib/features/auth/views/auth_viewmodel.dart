import 'package:flutter/material.dart';
import 'package:stacked/stacked.dart';
import 'package:stacked_services/stacked_services.dart';
import '../../../app/app.locator.dart';
import '../../../core/services/api/auth_service.dart';

class AuthViewModel extends BaseViewModel {
  final _authService = locator<AuthService>();
  final _navigationService = locator<NavigationService>();

  final emailController = TextEditingController();
  final passwordController = TextEditingController();
  final nameController = TextEditingController();

  bool _isLogin = false;
  bool _showEmailAuth = false;

  bool get isLogin => _isLogin;
  bool get showEmailAuthForm => _showEmailAuth;

  void toggleAuthMode() {
    _isLogin = !_isLogin;
    notifyListeners();
  }

  void showEmailAuth() {
    _showEmailAuth = true;
    _isLogin = true;
    notifyListeners();
  }

  Future<void> authenticate() async {
    if (emailController.text.isEmpty || passwordController.text.isEmpty) {
      return;
    }

    setBusy(true);
    try {
      if (_isLogin) {
        await _authService.signInWithEmail(
          emailController.text,
          passwordController.text,
        );
      } else {
        await _authService.signUpWithEmail(
          emailController.text,
          passwordController.text,
          nameController.text.isEmpty ? null : nameController.text,
        );
      }
      _navigationService.clearStackAndShow('/home');
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  Future<void> continueAnonymously() async {
    setBusy(true);
    try {
      await _authService.signInAnonymously();
      _navigationService.clearStackAndShow('/home');
    } catch (e) {
      setError(e);
    } finally {
      setBusy(false);
    }
  }

  @override
  void dispose() {
    emailController.dispose();
    passwordController.dispose();
    nameController.dispose();
    super.dispose();
  }
}
