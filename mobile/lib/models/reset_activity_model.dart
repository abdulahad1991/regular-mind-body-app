import '../services/reset_service.dart';

class ResetActivity {
  final String id;
  final String title;
  final String description;
  final ResetType type;
  final int durationSeconds;
  final String? videoUrl;
  final String? audioUrl;
  final String? animationUrl;
  final bool isPremium;
  final Map<String, dynamic>? metadata;

  ResetActivity({
    required this.id,
    required this.title,
    required this.description,
    required this.type,
    required this.durationSeconds,
    this.videoUrl,
    this.audioUrl,
    this.animationUrl,
    this.isPremium = false,
    this.metadata,
  });

  factory ResetActivity.fromJson(Map<String, dynamic> json) {
    return ResetActivity(
      id: json['id'],
      title: json['title'],
      description: json['description'],
      type: _parseResetType(json['type']),
      durationSeconds: json['duration_seconds'] ?? 120,
      videoUrl: json['video_url'],
      audioUrl: json['audio_url'],
      animationUrl: json['animation_url'],
      isPremium: json['is_premium'] ?? false,
      metadata: json['metadata'],
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'type': type.name,
      'duration_seconds': durationSeconds,
      'video_url': videoUrl,
      'audio_url': audioUrl,
      'animation_url': animationUrl,
      'is_premium': isPremium,
      'metadata': metadata,
    };
  }

  static ResetType _parseResetType(String type) {
    switch (type) {
      case 'breathing':
        return ResetType.breathing;
      case 'stretch':
        return ResetType.stretch;
      case 'calming_scene':
        return ResetType.calmingScene;
      case 'olive_guide':
        return ResetType.oliveGuide;
      default:
        return ResetType.breathing;
    }
  }
}
