import 'package:equatable/equatable.dart';

class MoodModel extends Equatable {
  final String id;
  final String odlerId;
  final DateTime date;
  final MoodType mood;
  final int energyLevel; // 1-5
  final String? note;
  final DateTime createdAt;

  const MoodModel({
    required this.id,
    required this.userId,
    required this.date,
    required this.mood,
    required this.energyLevel,
    this.note,
    required this.createdAt,
  });

  String get userId => odlerId;

  factory MoodModel.fromJson(Map<String, dynamic> json) {
    return MoodModel(
      id: json['id'] as String,
      userId: json['userId'] as String,
      date: DateTime.parse(json['date'] as String),
      mood: MoodType.values.firstWhere(
        (e) => e.name == json['mood'],
        orElse: () => MoodType.neutral,
      ),
      energyLevel: json['energyLevel'] as int? ?? 3,
      note: json['note'] as String?,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'userId': odlerId,
      'date': date.toIso8601String(),
      'mood': mood.name,
      'energyLevel': energyLevel,
      'note': note,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  @override
  List<Object?> get props => [id, odlerId, date, mood, energyLevel, note, createdAt];
}

enum MoodType {
  veryLow,
  low,
  neutral,
  good,
  great,
}

extension MoodTypeExtension on MoodType {
  String get emoji {
    switch (this) {
      case MoodType.veryLow:
        return '😢';
      case MoodType.low:
        return '😕';
      case MoodType.neutral:
        return '😐';
      case MoodType.good:
        return '🙂';
      case MoodType.great:
        return '😄';
    }
  }

  String get displayName {
    switch (this) {
      case MoodType.veryLow:
        return 'Very Low';
      case MoodType.low:
        return 'Low';
      case MoodType.neutral:
        return 'Neutral';
      case MoodType.good:
        return 'Good';
      case MoodType.great:
        return 'Great';
    }
  }

  int get value {
    switch (this) {
      case MoodType.veryLow:
        return 1;
      case MoodType.low:
        return 2;
      case MoodType.neutral:
        return 3;
      case MoodType.good:
        return 4;
      case MoodType.great:
        return 5;
    }
  }
}
