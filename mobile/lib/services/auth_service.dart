import 'package:stacked/stacked.dart';
import '../app/app.locator.dart';
import '../models/user_model.dart';
import 'api_service.dart';
import 'local_storage_service.dart';

class AuthService with ListenableServiceMixin {
  final _apiService = locator<ApiService>();
  final _localStorageService = locator<LocalStorageService>();

  User? _currentUser;
  User? get currentUser => _currentUser;

  bool get isLoggedIn => _currentUser != null;
  bool get isPremium => _currentUser?.isPremium ?? false;

  AuthService() {
    listenToReactiveValues([_currentUser]);
  }

  Future<void> initialize() async {
    final token = await _localStorageService.getAuthToken();
    if (token != null) {
      _apiService.setAuthToken(token);
      await _fetchCurrentUser();
    }
  }

  Future<bool> login(String email, String password) async {
    try {
      final response = await _apiService.post('/auth/login', data: {
        'email': email,
        'password': password,
      });

      if (response.statusCode == 200) {
        final token = response.data['token'];
        await _localStorageService.saveAuthToken(token);
        _apiService.setAuthToken(token);
        _currentUser = User.fromJson(response.data['user']);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<bool> register(String email, String password, String name) async {
    try {
      final response = await _apiService.post('/auth/register', data: {
        'email': email,
        'password': password,
        'name': name,
      });

      if (response.statusCode == 201) {
        final token = response.data['token'];
        await _localStorageService.saveAuthToken(token);
        _apiService.setAuthToken(token);
        _currentUser = User.fromJson(response.data['user']);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<bool> loginAnonymously() async {
    try {
      final response = await _apiService.post('/auth/anonymous');

      if (response.statusCode == 200) {
        final token = response.data['token'];
        await _localStorageService.saveAuthToken(token);
        _apiService.setAuthToken(token);
        _currentUser = User.fromJson(response.data['user']);
        notifyListeners();
        return true;
      }
      return false;
    } catch (e) {
      return false;
    }
  }

  Future<void> logout() async {
    await _localStorageService.clearAuthToken();
    _apiService.clearAuthToken();
    _currentUser = null;
    notifyListeners();
  }

  Future<void> _fetchCurrentUser() async {
    try {
      final response = await _apiService.get('/auth/me');
      if (response.statusCode == 200) {
        _currentUser = User.fromJson(response.data);
        notifyListeners();
      }
    } catch (e) {
      await logout();
    }
  }
}
