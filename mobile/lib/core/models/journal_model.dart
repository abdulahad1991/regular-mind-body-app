import 'package:equatable/equatable.dart';

class JournalModel extends Equatable {
  final String id;
  final String odlerId;
  final DateTime date;
  final String prompt;
  final String encryptedContent;
  final DateTime createdAt;

  const JournalModel({
    required this.id,
    required this.userId,
    required this.date,
    required this.prompt,
    required this.encryptedContent,
    required this.createdAt,
  });

  String get userId => odlerId;

  factory JournalModel.fromJson(Map<String, dynamic> json) {
    return JournalModel(
      id: json['id'] as String,
      userId: json['userId'] as String,
      date: DateTime.parse(json['date'] as String),
      prompt: json['prompt'] as String,
      encryptedContent: json['encryptedContent'] as String,
      createdAt: DateTime.parse(json['createdAt'] as String),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'userId': odlerId,
      'date': date.toIso8601String(),
      'prompt': prompt,
      'encryptedContent': encryptedContent,
      'createdAt': createdAt.toIso8601String(),
    };
  }

  @override
  List<Object?> get props => [id, odlerId, date, prompt, encryptedContent, createdAt];
}

class JournalPrompt {
  static const List<String> prompts = [
    "What's one thing you're grateful for today?",
    "How are you feeling right now?",
    "What's something that made you smile today?",
    "What's on your mind?",
    "Describe your current mood in a few words.",
    "What's one small win you had today?",
    "What do you need right now?",
    "What's something you'd like to let go of?",
    "What's bringing you peace today?",
    "How did you take care of yourself today?",
  ];

  static String getRandomPrompt() {
    final random = DateTime.now().millisecondsSinceEpoch % prompts.length;
    return prompts[random];
  }
}
