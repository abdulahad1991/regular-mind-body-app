import 'package:just_audio/just_audio.dart';

class AudioService {
  final AudioPlayer _player = AudioPlayer();
  bool _isMuted = false;

  bool get isMuted => _isMuted;

  Future<void> playAsset(String assetPath) async {
    if (_isMuted) return;
    try {
      await _player.setAsset(assetPath);
      await _player.play();
    } catch (e) {
      // Handle error silently
    }
  }

  Future<void> playUrl(String url) async {
    if (_isMuted) return;
    try {
      await _player.setUrl(url);
      await _player.play();
    } catch (e) {
      // Handle error silently
    }
  }

  Future<void> pause() async {
    await _player.pause();
  }

  Future<void> resume() async {
    if (_isMuted) return;
    await _player.play();
  }

  Future<void> stop() async {
    await _player.stop();
  }

  void setMuted(bool muted) {
    _isMuted = muted;
    if (muted) {
      _player.pause();
    }
  }

  Future<void> setVolume(double volume) async {
    await _player.setVolume(volume);
  }

  Future<void> setLoopMode(bool loop) async {
    await _player.setLoopMode(loop ? LoopMode.one : LoopMode.off);
  }

  void dispose() {
    _player.dispose();
  }
}
