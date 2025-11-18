import '../services/mood_service.dart';

class MoodEntry {
  final String id;
  final MoodLevel mood;
  final String? note;
  final DateTime date;

  MoodEntry({
    required this.id,
    required this.mood,
    this.note,
    required this.date,
  });

  factory MoodEntry.fromJson(Map<String, dynamic> json) {
    return MoodEntry(
      id: json['id'],
      mood: _parseMoodLevel(json['mood']),
      note: json['note'],
      date: DateTime.parse(json['date']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'mood': mood.name,
      'note': note,
      'date': date.toIso8601String(),
    };
  }

  static MoodLevel _parseMoodLevel(String mood) {
    switch (mood) {
      case 'great':
        return MoodLevel.great;
      case 'good':
        return MoodLevel.good;
      case 'okay':
        return MoodLevel.okay;
      case 'low':
        return MoodLevel.low;
      case 'bad':
        return MoodLevel.bad;
      default:
        return MoodLevel.okay;
    }
  }
}
