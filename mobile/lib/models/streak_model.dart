class Streak {
  final String id;
  final int currentStreak;
  final int longestStreak;
  final bool completedToday;
  final DateTime? lastCompletedAt;

  Streak({
    required this.id,
    required this.currentStreak,
    required this.longestStreak,
    required this.completedToday,
    this.lastCompletedAt,
  });

  factory Streak.fromJson(Map<String, dynamic> json) {
    return Streak(
      id: json['id'],
      currentStreak: json['current_streak'] ?? 0,
      longestStreak: json['longest_streak'] ?? 0,
      completedToday: json['completed_today'] ?? false,
      lastCompletedAt: json['last_completed_at'] != null
          ? DateTime.parse(json['last_completed_at'])
          : null,
    );
  }

  Map<String, dynamic> toJson() {
    return {
      'id': id,
      'current_streak': currentStreak,
      'longest_streak': longestStreak,
      'completed_today': completedToday,
      'last_completed_at': lastCompletedAt?.toIso8601String(),
    };
  }
}
