import 'package:equatable/equatable.dart';

class ResetModel extends Equatable {
  final String id;
  final ResetType type;
  final String title;
  final String description;
  final int durationSeconds;
  final String? videoUrl;
  final String? animationUrl;
  final String? audioUrl;
  final bool isPremium;

  const ResetModel({
    required this.id,
    required this.type,
    required this.title,
    required this.description,
    required this.durationSeconds,
    this.videoUrl,
    this.animationUrl,
    this.audioUrl,
    this.isPremium = false,
  });

  factory ResetModel.fromJson(Map<String, dynamic> json) {
    return ResetModel(
      id: json['id'] as String,
      type: ResetType.values.firstWhere(
        (e) => e.name == json['type'],
        orElse: () => ResetType.breathing,
      ),
      title: json['title'] as String,
      description: json['description'] as String,
      durationSeconds: json['durationSeconds'] as int? ?? 120,
      videoUrl: json['videoUrl'] as String?,
      animationUrl: json['animationUrl'] as String?,
      audioUrl: json['audioUrl'] as String?,
      isPremium: json['isPremium'] as bool? ?? false,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'type': type.name,
      'title': title,
      'description': description,
      'durationSeconds': durationSeconds,
      'videoUrl': videoUrl,
      'animationUrl': animationUrl,
      'audioUrl': audioUrl,
      'isPremium': isPremium,
    };
  }

  @override
  List<Object?> get props => [id, type, title, description, durationSeconds, isPremium];
}

enum ResetType {
  oliveGuide,
  breathing,
  stretch,
  visualCalm,
}

extension ResetTypeExtension on ResetType {
  String get displayName {
    switch (this) {
      case ResetType.oliveGuide:
        return "Olive's Guide";
      case ResetType.breathing:
        return 'Breathing';
      case ResetType.stretch:
        return 'Light Stretch';
      case ResetType.visualCalm:
        return 'Visual Calm';
    }
  }

  String get icon {
    switch (this) {
      case ResetType.oliveGuide:
        return '🌿';
      case ResetType.breathing:
        return '🌬️';
      case ResetType.stretch:
        return '🧘';
      case ResetType.visualCalm:
        return '🌊';
    }
  }
}

class DailyTask extends Equatable {
  final String id;
  final String title;
  final String description;
  final int durationSeconds;
  final bool isCompleted;

  const DailyTask({
    required this.id,
    required this.title,
    required this.description,
    required this.durationSeconds,
    this.isCompleted = false,
  });

  factory DailyTask.fromJson(Map<String, dynamic> json) {
    return DailyTask(
      id: json['id'] as String,
      title: json['title'] as String,
      description: json['description'] as String,
      durationSeconds: json['durationSeconds'] as int? ?? 60,
      isCompleted: json['isCompleted'] as bool? ?? false,
    );
  }

  @override
  List<Object?> get props => [id, title, description, durationSeconds, isCompleted];
}
