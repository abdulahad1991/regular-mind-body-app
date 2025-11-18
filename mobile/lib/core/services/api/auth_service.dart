import '../../../core/models/user_model.dart';
import 'api_service.dart';
import '../local/storage_service.dart';

class AuthService {
  final ApiService _apiService;
  final StorageService _storageService;
  UserModel? _currentUser;

  AuthService(this._apiService, this._storageService);

  UserModel? get currentUser => _currentUser;
  bool get isAuthenticated => _currentUser != null;
  bool get isPremium => _currentUser?.isPremium ?? false;

  Future<UserModel> signInWithEmail(String email, String password) async {
    final response = await _apiService.post('/auth/login', data: {
      'email': email,
      'password': password,
    });

    final token = response.data['token'] as String;
    final userData = response.data['user'] as Map<String, dynamic>;

    await _storageService.saveToken(token);
    _apiService.setAuthToken(token);

    _currentUser = UserModel.fromJson(userData);
    await _storageService.saveUser(_currentUser!);

    return _currentUser!;
  }

  Future<UserModel> signUpWithEmail(String email, String password, String? name) async {
    final response = await _apiService.post('/auth/register', data: {
      'email': email,
      'password': password,
      'name': name,
    });

    final token = response.data['token'] as String;
    final userData = response.data['user'] as Map<String, dynamic>;

    await _storageService.saveToken(token);
    _apiService.setAuthToken(token);

    _currentUser = UserModel.fromJson(userData);
    await _storageService.saveUser(_currentUser!);

    return _currentUser!;
  }

  Future<UserModel> signInAnonymously() async {
    final response = await _apiService.post('/auth/anonymous');

    final token = response.data['token'] as String;
    final userData = response.data['user'] as Map<String, dynamic>;

    await _storageService.saveToken(token);
    _apiService.setAuthToken(token);

    _currentUser = UserModel.fromJson(userData);
    await _storageService.saveUser(_currentUser!);

    return _currentUser!;
  }

  Future<void> signOut() async {
    await _storageService.clearAll();
    _apiService.clearAuthToken();
    _currentUser = null;
  }

  Future<bool> tryAutoLogin() async {
    final token = await _storageService.getToken();
    if (token == null) return false;

    try {
      _apiService.setAuthToken(token);
      final response = await _apiService.get('/auth/me');
      _currentUser = UserModel.fromJson(response.data as Map<String, dynamic>);
      return true;
    } catch (e) {
      await signOut();
      return false;
    }
  }

  Future<void> deleteAccount() async {
    await _apiService.delete('/auth/account');
    await signOut();
  }

  Future<UserModel> updatePreferences(UserPreferences preferences) async {
    final response = await _apiService.put('/users/preferences', data: preferences.toJson());
    _currentUser = _currentUser?.copyWith(
      preferences: UserPreferences.fromJson(response.data as Map<String, dynamic>),
    );
    if (_currentUser != null) {
      await _storageService.saveUser(_currentUser!);
    }
    return _currentUser!;
  }
}
