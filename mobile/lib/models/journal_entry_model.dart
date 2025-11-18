class JournalEntry {
  final String id;
  final String content;
  final String? prompt;
  final DateTime createdAt;

  JournalEntry({
    required this.id,
    required this.content,
    this.prompt,
    required this.createdAt,
  });

  factory JournalEntry.fromJson(Map<String, dynamic> json) {
    return JournalEntry(
      id: json['id'],
      content: json['content'],
      prompt: json['prompt'],
      createdAt: DateTime.parse(json['created_at']),
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'content': content,
      'prompt': prompt,
      'created_at': createdAt.toIso8601String(),
    };
  }
}
