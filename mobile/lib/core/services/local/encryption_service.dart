import 'dart:convert';
import 'dart:math';
import 'package:encrypt/encrypt.dart';

class EncryptionService {
  late Key _key;
  late IV _iv;
  late Encrypter _encrypter;
  bool _isInitialized = false;

  Future<void> init(String? storedKey) async {
    if (storedKey != null) {
      _key = Key.fromBase64(storedKey);
    } else {
      _key = Key.fromSecureRandom(32);
    }
    _iv = IV.fromLength(16);
    _encrypter = Encrypter(AES(_key));
    _isInitialized = true;
  }

  String get keyBase64 => _key.base64;

  String encrypt(String plainText) {
    if (!_isInitialized) {
      throw Exception('EncryptionService not initialized');
    }
    final encrypted = _encrypter.encrypt(plainText, iv: _iv);
    return encrypted.base64;
  }

  String decrypt(String encryptedText) {
    if (!_isInitialized) {
      throw Exception('EncryptionService not initialized');
    }
    final encrypted = Encrypted.fromBase64(encryptedText);
    return _encrypter.decrypt(encrypted, iv: _iv);
  }

  // Generate a random device ID for anonymous users
  String generateDeviceId() {
    final random = Random.secure();
    final values = List<int>.generate(32, (i) => random.nextInt(256));
    return base64Url.encode(values);
  }
}
